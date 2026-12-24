"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calendar,
  ChevronRight,
  Info,
  ShieldCheck,
  X,
} from "lucide-react";
import { CERTIFICATES, type CertificateItem } from "@/data/portfolio";
import {
  BlueprintCrosshair,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "./MotionPrimitives";

type FilterValue = "All" | "2026" | "2024";

const FILTERS: FilterValue[] = ["All", "2026", "2024"];

const ISSUER_BADGE: Record<string, { code: string; accent: string }> = {
  "oracle-ai-db": {
    code: "OR",
    accent: "text-red-500 dark:text-red-400 border-red-500/30 bg-red-500/10",
  },
  "google-prompting-essentials": {
    code: "G",
    accent: "text-sky-600 dark:text-sky-400 border-sky-500/30 bg-sky-500/10",
  },
  "sql-basic": {
    code: "SQL",
    accent:
      "text-emerald-600 dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
  "crash-course-python": {
    code: "PY",
    accent:
      "text-amber-600 dark:text-amber-300 border-amber-500/30 bg-amber-500/10",
  },
};

export function Certificates() {
  const [filter, setFilter] = useState<FilterValue>("All");
  const [hoveredCertId, setHoveredCertId] = useState<string | null>(null);
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  const filteredCertificates =
    filter === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.year === filter);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelected(null);
      }
    }

    if (selected) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section
      id="certificates"
      className="relative border-b border-border bg-background-alt py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="04"
            eyebrow="Certificates"
            title="Verified learning & credentials"
            description="Industry-recognized foundations across AI databases, prompting, SQL querying, and Python programming."
          />

          {/* Filter pills with smooth layoutId indicator */}
          <div
            role="tablist"
            aria-label="Filter certificates by year"
            className="inset-highlight mb-12 inline-flex w-fit items-center gap-1 rounded-full border border-border bg-surface p-1"
          >
            {FILTERS.map((year) => {
              const isActive = filter === year;
              const count =
                year === "All"
                  ? CERTIFICATES.length
                  : CERTIFICATES.filter((c) => c.year === year).length;

              return (
                <button
                  key={year}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(year)}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cert-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full border border-border-strong bg-surface-elevated"
                    />
                  )}
                  <span className="relative z-10">{year}</span>
                  <span className="relative z-10 font-mono text-[10px] text-subtle tabular-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate cards grid with Aceternity sliding hover effect */}
        <motion.div
          layout
          onMouseLeave={() => setHoveredCertId(null)}
          className="grid gap-4 sm:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert) => {
              const badge = ISSUER_BADGE[cert.id] ?? {
                code: "CR",
                accent: "text-foreground border-border bg-panel",
              };

              return (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHoveredCertId(cert.id)}
                  className="relative p-1.5"
                >
                  <AnimatePresence>
                    {hoveredCertId === cert.id && (
                      <motion.span
                        layoutId="aceternity-cert-hover"
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: 1,
                          transition: { duration: 0.16 },
                        }}
                        exit={{
                          opacity: 0,
                          transition: { duration: 0.16, delay: 0.08 },
                        }}
                        className="pointer-events-none absolute inset-0 rounded-[1.35rem] bg-accent/10 ring-1 ring-accent/25"
                      />
                    )}
                  </AnimatePresence>
                  <SpotlightCard className="relative z-10 h-full p-6 sm:p-7">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div
                            className={`flex h-10 min-w-10 items-center justify-center rounded-xl border px-2 font-mono text-xs font-semibold tracking-tight ${badge.accent}`}
                          >
                            {badge.code}
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-panel px-2.5 py-1 font-mono text-[11px] text-muted tabular-nums">
                            <Calendar
                              className="h-3 w-3 text-subtle"
                              aria-hidden="true"
                            />
                            {cert.date}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-[1.18rem]">
                          {cert.title}
                        </h3>
                        <p className="mt-1.5 font-mono text-xs text-subtle">
                          {cert.issuer} · {cert.category}
                        </p>

                        <p className="mt-3.5 text-sm leading-relaxed text-muted">
                          {cert.credentialNote}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle">
                          <ShieldCheck
                            className="h-3.5 w-3.5 text-accent-soft"
                            aria-hidden="true"
                          />
                          {cert.year} Credential
                        </span>

                        <button
                          type="button"
                          onClick={() => setSelected(cert)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border bg-panel px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated"
                        >
                          <span>Details</span>
                          <ChevronRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.08} className="mt-6">
          <p className="flex items-center gap-2 font-mono text-xs text-subtle">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Open any credential&apos;s Details drawer to view skills covered
              and verification notes.
            </span>
          </p>
        </Reveal>
      </div>

      {/* Slide-over Credential Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-drawer-title"
          >
            <motion.button
              type="button"
              aria-label="Close credential details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelected(null)}
              style={{ backgroundColor: "var(--overlay-bg)" }}
              className="fixed inset-0 cursor-pointer backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border-strong/70 bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <div className="flex items-center gap-2 font-mono text-xs text-muted uppercase">
                  <Award className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                  <span>Credential Details</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="hidden rounded border border-border bg-panel px-1.5 py-0.5 font-mono text-[10px] text-subtle sm:inline">
                    ESC
                  </kbd>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close drawer"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <span className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-muted tabular-nums">
                  Issued {selected.date}
                </span>

                <h3
                  id="certificate-drawer-title"
                  className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-subtle">
                  {selected.issuer} · {selected.category}
                </p>

                <div className="mt-6 rounded-xl border border-border bg-panel p-4">
                  <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                    Overview
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {selected.credentialNote}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-[10px] tracking-wider text-subtle uppercase">
                    Core Areas Covered
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {selected.skillsCovered.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                    <ShieldCheck
                      className="h-4 w-4 text-accent-soft"
                      aria-hidden="true"
                    />
                    <span>Verification Note</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {selected.verificationHint}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border px-6 py-4">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="cursor-pointer rounded-lg border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong"
                >
                  Close
                </button>
                {selected.verificationUrl ? (
                  <a
                    href={selected.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-subtle">
                    Resume Verified · {selected.year}
                  </span>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-0">
          <BlueprintCrosshair className="absolute -bottom-[5.5px] left-0" />
          <BlueprintCrosshair className="absolute right-0 -bottom-[5.5px]" />
        </div>
      </div>
    </section>
  );
}
