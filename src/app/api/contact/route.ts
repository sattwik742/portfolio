import { NextResponse } from "next/server";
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

  // Light housekeeping so the in-memory map stays bounded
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

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "contact",
    mode: process.env.FORMSPREE_ENDPOINT ? "formspree" : "fallback",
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

  // Silently accept honeypot submissions without forwarding
  if (website.length > 0) {
    return NextResponse.json({
      ok: true,
      mode: "accepted",
      message: "Message received. Thank you for reaching out!",
    });
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();

  if (formspreeEndpoint) {
    try {
      const endpointUrl = new URL(formspreeEndpoint);
      if (endpointUrl.protocol !== "https:") {
        throw new Error("FORMSPREE_ENDPOINT must use HTTPS.");
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const upstream = await fetch(endpointUrl.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
        signal: controller.signal,
      }).finally(() => clearTimeout(timeout));

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Message delivery service returned an error. Please email sattwik211@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "formspree",
        message: "Your message has been delivered. I will get back to you soon!",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to reach the email relay right now. Please email sattwik211@gmail.com directly.",
        },
        { status: 502 }
      );
    }
  }

  // Graceful fallback when FORMSPREE_ENDPOINT is not configured
  console.info("[contact-fallback] Validated contact submission received", {
    subjectLength: subject.length,
    messageLength: message.length,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    mode: "fallback",
    message:
      "Message validated and logged in preview mode. Configure FORMSPREE_ENDPOINT for live email delivery, or reach out directly at sattwik211@gmail.com.",
  });
}
