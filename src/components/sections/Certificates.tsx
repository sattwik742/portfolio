"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calendar,
  ChevronRight,
  ExternalLink,
  Eye,
  Info,
  Loader2,
  ShieldCheck,
  X,
} from "lucide-react";
import { CERTIFICATES, PROFILE, type CertificateItem } from "@/data/portfolio";
import { CopyButton } from "@/components/ui/CopyButton";
import {
  BlueprintCrosshair,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";

type FilterValue = "All" | "2026" | "2024";

const FILTERS: FilterValue[] = ["All", "2026", "2024"];

const ISSUER_BADGE: Record<string, { code: string; accent: string }> = {
  "java-basic": {
    code: "JV",
    accent:
      "text-orange-600 dark:text-orange-400 border-orange-500/30 bg-orange-500/10",
  },
  "python-basic": {
    code: "PY",
    accent:
      "text-amber-600 dark:text-amber-300 border-amber-500/30 bg-amber-500/10",
  },
  "css-basic": {
    code: "CSS",
    accent:
      "text-violet-600 dark:text-violet-400 border-violet-500/30 bg-violet-500/10",
  },
  "sql-basic": {
    code: "SQL",
    accent:
      "text-emerald-600 dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
  "crash-course-python": {
    code: "G",
    accent: "text-sky-600 dark:text-sky-400 border-sky-500/30 bg-sky-500/10",
  },
};

export function Certificates() {
  const [filter, setFilter] = useState<FilterValue>("All");
  const [hoveredCertId, setHoveredCertId] = useState<string | null>(null);
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [liveCert, setLiveCert] = useState<CertificateItem | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const certs2026 = CERTIFICATES.filter((c) => c.year === "2026");
  const certs2024 = CERTIFICATES.filter((c) => c.year === "2024");

  function openLivePreview(cert: CertificateItem) {
    setSelected(null);
    setIframeLoaded(false);
    setLiveCert(cert);
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLiveCert(null);
        setSelected(null);
      }
    }

    if (selected || liveCert) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected, liveCert]);

  const groups: {
    year: "2026" | "2024";
    items: CertificateItem[];
    cols: string;
  }[] =
    filter === "All"
      ? [
          { year: "2026", items: certs2026, cols: "sm:grid-cols-2" },
          {
            year: "2024",
            items: certs2024,
            cols: "sm:grid-cols-2 lg:grid-cols-3",
          },
        ]
      : filter === "2026"
        ? [{ year: "2026", items: certs2026, cols: "sm:grid-cols-2" }]
        : [
            {
              year: "2024",
              items: certs2024,
              cols: "sm:grid-cols-2 lg:grid-cols-3",
            },
          ];

  return (
    <section
      id="certificates"
      className="relative border-b border-border bg-background-alt py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="05"
            eyebrow="Certificates"
            title="Verified learning & credentials"
            description="Official HackerRank and Google / Coursera certifications with instant live preview and direct verification links."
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

        {/* Structured Year-Grouped Certificate Grids */}
        <div onMouseLeave={() => setHoveredCertId(null)} className="space-y-8">
          <AnimatePresence mode="popLayout">
            {groups.map((group) => (
              <motion.div
                key={group.year}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold tracking-wider text-foreground tabular-nums">
                    {group.year}
                  </span>
                  <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-subtle tabular-nums">
                    {String(group.items.length).padStart(2, "0")}{" "}
                    {group.items.length === 1 ? "credential" : "credentials"}
                  </span>
                </div>

                <div className={`grid gap-4 ${group.cols}`}>
                  {group.items.map((cert) => {
                    const badge = ISSUER_BADGE[cert.id] ?? {
                      code: "CR",
                      accent: "text-foreground border-border bg-panel",
                    };

                    return (
                      <div
                        key={cert.id}
                        onMouseEnter={() => setHoveredCertId(cert.id)}
                        className="relative p-1"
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
                              className="pointer-events-none absolute inset-0 rounded-[1.3rem] bg-accent/10 ring-1 ring-accent/25"
                            />
                          )}
                        </AnimatePresence>
                        <SpotlightCard className="relative z-10 h-full p-5 sm:p-6">
                          <div className="flex h-full flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div
                                  className={`flex h-9 min-w-9 items-center justify-center rounded-lg border px-2 font-mono text-[11px] font-semibold tracking-tight ${badge.accent}`}
                                >
                                  {badge.code}
                                </div>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-panel px-2.5 py-0.5 font-mono text-[10px] text-muted tabular-nums">
                                  <Calendar
                                    className="h-3 w-3 text-subtle"
                                    aria-hidden="true"
                                  />
                                  {cert.date}
                                </span>
                              </div>

                              <h3 className="mt-4 font-display text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                                {cert.title}
                              </h3>
                              <p className="mt-1 font-mono text-[11px] text-subtle">
                                {cert.issuer} · {cert.category}
                              </p>

                              <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                                {cert.credentialNote}
                              </p>
                            </div>

                            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5">
                              <button
                                type="button"
                                onClick={() => openLivePreview(cert)}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-opacity hover:opacity-90"
                              >
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>
                                  {cert.embedUrl ? "Show Live" : "Verify Live"}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setSelected(cert)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border bg-panel px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated"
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
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <Reveal delay={0.08} className="mt-6">
          <p className="flex items-center gap-2 font-mono text-xs text-subtle">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Click <strong className="text-foreground">Show Live</strong> on
              HackerRank cards for an embedded certificate viewer, or open the
              official Coursera verification link.
            </span>
          </p>
        </Reveal>
      </div>

      {/* Live Certificate Preview Modal */}
      <AnimatePresence>
        {liveCert && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="live-cert-title"
          >
            <motion.button
              type="button"
              aria-label="Close live certificate preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setLiveCert(null)}
              style={{ backgroundColor: "var(--overlay-bg)" }}
              className="fixed inset-0 cursor-pointer backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl"
            >
              {/* Modal header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-subtle">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-success"
                      aria-hidden="true"
                    />
                    <span>{liveCert.issuer}</span>
                    <span>·</span>
                    <span>{liveCert.date}</span>
                  </div>
                  <h3
                    id="live-cert-title"
                    className="mt-0.5 truncate font-display text-base font-semibold text-foreground sm:text-lg"
                  >
                    {liveCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {liveCert.credentialId && (
                    <CopyButton
                      value={liveCert.credentialId}
                      label={`ID: ${liveCert.credentialId}`}
                      copiedLabel="Copied ID"
                      className="hidden rounded-lg border border-border bg-panel px-2.5 py-1.5 font-mono text-[11px] text-muted hover:border-border-strong hover:text-foreground sm:inline-flex"
                    />
                  )}
                  {liveCert.verificationUrl && (
                    <a
                      href={liveCert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-medium text-background transition-opacity hover:opacity-90"
                    >
                      <span>Open Official</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <kbd className="hidden rounded border border-border bg-panel px-1.5 py-0.5 font-mono text-[10px] text-subtle sm:inline">
                    ESC
                  </kbd>
                  <button
                    type="button"
                    onClick={() => setLiveCert(null)}
                    aria-label="Close live preview"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-panel text-muted transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Modal body: Live iframe or verified Coursera card */}
              {liveCert.embedUrl ? (
                <div className="relative aspect-[16/10] w-full bg-panel">
                  {!iframeLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted">
                      <Loader2
                        className="h-5 w-5 animate-spin text-accent"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs">
                        Loading live HackerRank certificate...
                      </span>
                    </div>
                  )}
                  <iframe
                    src={liveCert.embedUrl}
                    title={`${liveCert.title} — Live Certificate`}
                    onLoad={() => setIframeLoaded(true)}
                    referrerPolicy="no-referrer-when-downgrade"
                    className={`h-full w-full border-0 transition-opacity duration-300 ${
                      iframeLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              ) : (
                <div className="bg-panel p-6 sm:p-10">
                  <div className="mx-auto max-w-xl rounded-2xl border border-border-strong/70 bg-surface p-6 text-center sm:p-8">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Award className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-mono text-[11px] tracking-wider text-subtle uppercase">
                      Official Coursera Credential
                    </p>
                    <h4 className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {liveCert.title}
                    </h4>
                    <p className="mt-2 text-sm text-muted">
                      Awarded to{" "}
                      <strong className="font-medium text-foreground">
                        {PROFILE.name}
                      </strong>{" "}
                      · {liveCert.date}
                    </p>

                    {liveCert.credentialId && (
                      <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-border bg-panel px-3 py-1.5 font-mono text-xs text-foreground">
                        <span className="text-subtle">Credential ID:</span>
                        <span>{liveCert.credentialId}</span>
                        <CopyButton
                          value={liveCert.credentialId}
                          label="Copy credential ID"
                          iconOnly
                          className="text-subtle hover:text-foreground"
                        />
                      </div>
                    )}

                    <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-subtle">
                      Coursera prevents third-party sites from embedding its
                      certificates inside an iframe. Click below to view and
                      verify the official certificate directly on Coursera.
                    </p>

                    {liveCert.verificationUrl && (
                      <a
                        href={liveCert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sheen mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 font-display text-sm font-semibold text-background transition-opacity hover:opacity-90"
                      >
                        <span>Open Official Coursera Certificate</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Subtle modal footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background-alt px-4 py-2.5 font-mono text-[11px] text-subtle sm:px-6">
                <span>
                  Issued to {PROFILE.name} · {liveCert.date}
                </span>
                {liveCert.verificationUrl && (
                  <a
                    href={liveCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                  >
                    <span>Not loading? Open directly</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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

                {selected.credentialId && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border bg-panel px-3 py-1.5 font-mono text-[11px] text-foreground">
                    <span className="text-subtle">ID:</span>
                    <span>{selected.credentialId}</span>
                    <CopyButton
                      value={selected.credentialId}
                      label="Copy credential ID"
                      iconOnly
                      className="text-subtle hover:text-foreground"
                    />
                  </div>
                )}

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

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-6 py-4">
                <button
                  type="button"
                  onClick={() => openLivePreview(selected)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-panel px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-surface-elevated"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{selected.embedUrl ? "Show Live" : "Verify"}</span>
                </button>
                {selected.verificationUrl && (
                  <a
                    href={selected.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90"
                  >
                    <span>Verify Official</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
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
