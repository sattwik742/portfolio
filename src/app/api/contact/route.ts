import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";
import { contactSchema } from "@/lib/contact-schema";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

const ipBuckets = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipBuckets.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    ipBuckets.set(ip, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  ipBuckets.set(ip, recent);

  if (ipBuckets.size > 500) {
    for (const [key, timestamps] of ipBuckets.entries()) {
      const valid = timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) {
        ipBuckets.delete(key);
      } else {
        ipBuckets.set(key, valid);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "contact",
    provider: process.env.RESEND_API_KEY?.trim() ? "resend" : "preview",
  });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message, website } = parsed.data;

  // Silently accept honeypot submissions without sending email
  if (website.length > 0) {
    return NextResponse.json({
      ok: true,
      mode: "accepted",
      message: "Message received. Thank you for reaching out!",
    });
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  if (resendApiKey) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9000);

      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeSubject = escapeHtml(subject);
      const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `New portfolio message\n\nFrom: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #111; max-width: 600px;">
              <h2 style="margin: 0 0 16px; font-size: 18px;">New portfolio message</h2>
              <p style="margin: 0 0 8px;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
              <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
              <div style="padding: 16px; border: 1px solid #e4e4e7; border-radius: 8px; background: #fafafa;">
                ${safeMessage}
              </div>
            </div>
          `,
        }),
        signal: controller.signal,
      }).finally(() => clearTimeout(timeout));

      if (!resendRes.ok) {
        console.error("[contact-resend] Delivery failed", {
          status: resendRes.status,
        });
        return NextResponse.json(
          {
            ok: false,
            error: `Email delivery failed right now. Please email ${PROFILE.email} directly.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "resend",
        message: "Your message has been delivered! I'll get back to you soon.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: `Unable to reach the email service right now. Please email ${PROFILE.email} directly.`,
        },
        { status: 502 }
      );
    }
  }

  // Graceful preview mode when RESEND_API_KEY is not configured yet
  console.info("[contact-preview] Validated submission received", {
    subjectLength: subject.length,
    messageLength: message.length,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    mode: "preview",
    message: `Message validated in preview mode. Set RESEND_API_KEY to enable inbox delivery, or email ${PROFILE.email} directly.`,
  });
}
