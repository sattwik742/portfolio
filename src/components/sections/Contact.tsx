"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { BackgroundBeams } from "@/components/aceternity/BackgroundBeams";
import { CopyButton } from "@/components/ui/CopyButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import {
  BlueprintCrosshair,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";

interface SubmitState {
  status: "idle" | "submitting" | "success" | "error";
  message: string;
  mode?: string;
}

const INITIAL_FORM: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function Contact() {
  const [form, setForm] = useState<ContactFormValues>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
    message: "",
  });

  function updateField(field: keyof ContactFormValues, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitState({ status: "idle", message: "" });

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setSubmitState({
        status: "error",
        message: "Please review the highlighted fields before sending.",
      });
      return;
    }

    setFieldErrors({});
    setSubmitState({ status: "submitting", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        mode?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitState({
          status: "error",
          message:
            data.error ||
            "Could not submit your message right now. Please try emailing directly.",
        });
        return;
      }

      setForm(INITIAL_FORM);
      setSubmitState({
        status: "success",
        mode: data.mode,
        message:
          data.message || "Thank you! Your message has been received.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. Please email sattwik211@gmail.com directly.",
      });
    }
  }

  const inputBase =
    "mt-1.5 w-full rounded-lg border bg-panel px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle transition-colors focus:border-accent-soft focus:outline-none";

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-border bg-background py-20 sm:py-24"
    >
      {/* Subtle Aceternity BackgroundBeams + ambient radial glow */}
      <BackgroundBeams className="opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] bottom-0 h-80 w-96 rounded-full bg-[radial-gradient(ellipse,rgba(59,130,246,0.08),transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Contact"
          title="Let's build or collaborate"
          description="Seeking entry-level software engineering roles and internships. Reach out directly or send a validated message below."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left column: Direct contact cards */}
          <Reveal className="flex flex-col gap-3.5 lg:col-span-5">
            <SpotlightCard className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-strong/60 bg-panel text-foreground">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block break-all text-sm font-medium text-foreground transition-colors hover:text-accent-soft"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <CopyButton
                  value={PROFILE.email}
                  label="Copy"
                  copiedLabel="Copied"
                  className="shrink-0 rounded-lg border border-border bg-panel px-2.5 py-1.5 font-mono text-[11px] text-muted hover:border-border-strong hover:text-foreground"
                />
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-5">
              <a
                href={PROFILE.phoneHref}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-strong/60 bg-panel text-foreground">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                      Phone
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-foreground tabular-nums">
                      {PROFILE.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-subtle transition-colors group-hover:text-foreground"
                  aria-hidden="true"
                />
              </a>
            </SpotlightCard>

            <SpotlightCard className="p-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-strong/60 bg-panel text-foreground">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <div className="grid grid-cols-2 gap-3.5">
              <SpotlightCard className="p-4">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <GitHubIcon className="h-4 w-4 text-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-subtle transition-colors group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </a>
              </SpotlightCard>

              <SpotlightCard className="p-4">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedInIcon className="h-4 w-4 text-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-subtle transition-colors group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </a>
              </SpotlightCard>
            </div>
          </Reveal>

          {/* Right column: Validated contact form */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <SpotlightCard className="card-shadow p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    Send a message
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Validated with Zod &amp; submitted via{" "}
                    <code className="rounded border border-border bg-panel px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                      /api/contact
                    </code>
                  </p>
                </div>
                <span className="hidden rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] text-subtle sm:inline-block">
                  Rate-limited
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website ?? ""}
                    onChange={(e) => updateField("website", e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] tracking-wider text-muted uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "contact-name-error" : undefined
                      }
                      className={`${inputBase} ${
                        fieldErrors.name
                          ? "border-red-500/70"
                          : "border-border hover:border-border-strong"
                      }`}
                    />
                    {fieldErrors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] tracking-wider text-muted uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "contact-email-error" : undefined
                      }
                      className={`${inputBase} ${
                        fieldErrors.email
                          ? "border-red-500/70"
                          : "border-border hover:border-border-strong"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[10px] tracking-wider text-muted uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Internship opportunity / Project collaboration"
                    value={form.subject}
                    onChange={(e) => updateField("subject", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={
                      fieldErrors.subject ? "contact-subject-error" : undefined
                    }
                    className={`${inputBase} ${
                      fieldErrors.subject
                        ? "border-red-500/70"
                        : "border-border hover:border-border-strong"
                    }`}
                  />
                  {fieldErrors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] tracking-wider text-muted uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Hi Sattwik, I'd love to connect about..."
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                    className={`${inputBase} resize-y ${
                      fieldErrors.message
                        ? "border-red-500/70"
                        : "border-border hover:border-border-strong"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {/* Status banner */}
                <div aria-live="polite">
                  {submitState.status === "success" && (
                    <div className="flex items-start gap-2.5 rounded-lg border border-success/35 bg-success/10 p-3.5 text-xs text-success">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">
                        {submitState.message}
                      </span>
                    </div>
                  )}

                  {submitState.status === "error" && (
                    <div
                      style={{ color: "var(--error-text)" }}
                      className="flex items-start gap-2.5 rounded-lg border border-red-500/35 bg-red-500/10 p-3.5 text-xs"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">
                        {submitState.message}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-subtle">
                    Direct email also available at{" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-muted transition-colors hover:text-foreground"
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </p>
                  <button
                    type="submit"
                    disabled={submitState.status === "submitting"}
                    className="btn-sheen inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitState.status === "submitting" ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>

      <div className="pointer-events-none mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-0">
          <BlueprintCrosshair className="absolute -bottom-[5.5px] left-0" />
          <BlueprintCrosshair className="absolute right-0 -bottom-[5.5px]" />
        </div>
      </div>
    </section>
  );
}
