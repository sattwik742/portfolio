"use client";

import {
  CERTIFICATES,
  PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Code2,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { BackgroundBeams } from "@/components/aceternity/BackgroundBeams";
import { MovingBorderShell } from "@/components/aceternity/MovingBorderShell";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { TextGenerateEffect } from "@/components/aceternity/TextGenerateEffect";
import { CopyButton } from "@/components/ui/CopyButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import {
  BlueprintCrosshair,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";

type WorkbenchTab = "overview" | "stack" | "credentials";

const TABS: {
  id: WorkbenchTab;
  label: string;
  icon: typeof Terminal;
}[] = [
    { id: "overview", label: "Overview", icon: Terminal },
    { id: "stack", label: "Stack", icon: Code2 },
    { id: "credentials", label: "Credentials", icon: Award },
  ];

const COMPACT_STACK_GROUPS = SKILL_CATEGORIES.filter(
  (c) => c.id !== "core"
).slice(0, 4);

export function Hero() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("overview");

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-border"
    >
      {/* Aceternity Spotlight + BackgroundBeams + hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hairline-grid grid-mask-radial"
      />
      <Spotlight className="-top-40 left-0 md:-top-24 md:left-48" />
      <BackgroundBeams className="opacity-70" />
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 62% 50% at 50% 8%, var(--hero-beam), transparent 72%)",
        }}
        className="pointer-events-none absolute inset-x-0 -top-44 h-[34rem]"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse, var(--hero-accent-glow), transparent 68%)",
        }}
        className="pointer-events-none absolute top-12 left-1/2 h-64 w-[44rem] -translate-x-1/2 rounded-full blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-24 lg:px-8 lg:pt-36 lg:pb-24">
        {/* Centered monumental typographic header */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inset-highlight mb-7 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-border-strong/70 bg-surface/90 py-1.5 pr-4 pl-3 font-mono text-[11px] text-muted"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="live-dot-ring absolute inline-flex h-full w-full rounded-full bg-success opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span>{PROFILE.availability}</span>
            <span aria-hidden="true" className="hidden text-border-strong sm:inline">
              |
            </span>
            <span className="hidden items-center gap-1 text-foreground sm:inline-flex">
              <MapPin className="h-3 w-3 text-subtle" aria-hidden="true" />
              Kolkata, India
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-display text-display-gradient text-[2.75rem] font-semibold leading-[1.03] tracking-[-0.04em] sm:text-6xl lg:text-[4.65rem]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 font-mono text-xs tracking-wide text-muted sm:text-sm"
          >
            <span className="text-foreground">{PROFILE.role}</span>
            <span aria-hidden="true" className="mx-2.5 text-border-strong">
              /
            </span>
            <span>MCA · KIIT (2025 – Ongoing)</span>
          </motion.p>

          <TextGenerateEffect
            words={PROFILE.summary}
            className="mx-auto mt-6 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-[17px]"
          />

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#contact"
              className="btn-sheen inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#projects"
              className="inset-highlight inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-surface/90 px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated"
            >
              View Projects
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface/80 px-3.5 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface/80 px-3.5 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </motion.div>

          {/* Compact centered contact bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.27,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
          >
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/85 px-3 py-1.5 font-mono text-xs text-foreground">
              <Mail className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition-colors hover:text-accent-soft"
              >
                {PROFILE.email}
              </a>
              <span className="h-3.5 w-px bg-border" aria-hidden="true" />
              <CopyButton
                value={PROFILE.email}
                label="Copy email"
                iconOnly
                className="text-subtle hover:text-foreground"
              />
            </div>

            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/85 px-3 py-1.5 font-mono text-xs text-foreground tabular-nums transition-colors hover:border-border-strong"
            >
              <Phone className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
              <span>{PROFILE.phone}</span>
            </a>
          </motion.div>
        </div>

        {/* Full-width Architectural Interactive Workbench */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.58,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto mt-14 max-w-5xl"
        >
          {/* Blueprint corner crosshairs */}
          <BlueprintCrosshair className="absolute -top-[6px] -left-[6px] z-30" />
          <BlueprintCrosshair className="absolute -top-[6px] -right-[6px] z-30" />
          <BlueprintCrosshair className="absolute -bottom-[6px] -left-[6px] z-30" />
          <BlueprintCrosshair className="absolute -right-[6px] -bottom-[6px] z-30" />

          {/* Outer Aceternity MovingBorder luminous double-bezel shell */}
          <MovingBorderShell className="bezel-shell p-2">
            <SpotlightCard
              rim={false}
              className="overflow-hidden rounded-[1rem] border-border bg-panel"
            >
              {/* Workbench Header / Tab Bar */}
              <div className="flex flex-col gap-3 border-b border-border bg-surface/95 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span
                      style={{ backgroundColor: "var(--chrome-dot)" }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                    <span
                      style={{ backgroundColor: "var(--chrome-dot)" }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                    <span
                      style={{ backgroundColor: "var(--chrome-dot)" }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                  </div>
                  <span className="h-3.5 w-px bg-border" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-subtle">
                    sattwik.dev / profile-snapshot
                  </span>
                </div>

                {/* Animated interactive tab bar */}
                <div
                  role="tablist"
                  aria-label="Hero profile snapshot tabs"
                  className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-background p-1"
                >
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${isActive
                            ? "text-foreground"
                            : "text-muted hover:text-foreground"
                          }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-workbench-tab"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 34,
                            }}
                            className="absolute inset-0 rounded-full border border-border-strong bg-surface-elevated"
                          />
                        )}
                        <Icon
                          className="relative z-10 h-3 w-3"
                          aria-hidden="true"
                        />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Workbench Body */}
              <div className="min-h-[252px]">
                <AnimatePresence mode="wait">
                  {activeTab === "overview" && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="grid lg:grid-cols-12"
                    >
                      {/* Code spec pane */}
                      <div className="border-b border-border bg-panel p-5 font-mono text-xs leading-[1.9] sm:p-7 lg:col-span-6 lg:border-r lg:border-b-0">
                        <div className="mb-3 flex items-center justify-between text-[10px] tracking-wider text-subtle uppercase">
                          <span>src/data/profile.ts</span>
                          <span>TypeScript · strict</span>
                        </div>
                        <p className="text-subtle">
                          <span className="text-accent-soft">export const</span>{" "}
                          <span className="text-foreground">profile</span> ={" "}
                          {"{"}
                        </p>
                        <p className="pl-4 text-muted">
                          name:{" "}
                          <span className="text-foreground">
                            &quot;Sattwik Sinha Mahapatra&quot;
                          </span>
                          ,
                        </p>
                        <p className="pl-4 text-muted">
                          education:{" "}
                          <span className="text-foreground">
                            &quot;MCA · KIIT (2025 – Ongoing)&quot;
                          </span>
                          ,
                        </p>
                        <p className="pl-4 text-muted">
                          languages: [
                          <span className="text-foreground">
                            &quot;Java&quot;
                          </span>
                          ,{" "}
                          <span className="text-foreground">
                            &quot;Python&quot;
                          </span>
                          ],
                        </p>
                        <p className="pl-4 text-muted">
                          web: [
                          <span className="text-foreground">
                            &quot;HTML&quot;
                          </span>
                          ,{" "}
                          <span className="text-foreground">
                            &quot;CSS&quot;
                          </span>
                          ,{" "}
                          <span className="text-foreground">
                            &quot;JavaScript&quot;
                          </span>
                          ],
                        </p>
                        <p className="pl-4 text-muted">
                          databases: [
                          <span className="text-foreground">
                            &quot;PostgreSQL&quot;
                          </span>
                          ,{" "}
                          <span className="text-foreground">
                            &quot;MySQL&quot;
                          </span>
                          ,{" "}
                          <span className="text-foreground">
                            &quot;Oracle&quot;
                          </span>
                          ],
                        </p>
                        <p className="pl-4 text-muted">
                          tools: [
                          <span className="text-foreground">
                            &quot;Git&quot;
                          </span>
                          ,{" "}
                          <span className="text-foreground">
                            &quot;Docker&quot;
                          </span>
                          ,{" "}
                          <span className="text-foreground">
                            &quot;Vercel&quot;
                          </span>
                          ],
                        </p>
                        <p className="text-subtle">{"} as const;"}</p>
                      </div>

                      {/* 2x2 KPI grid */}
                      <div className="grid grid-cols-2 gap-px bg-border lg:col-span-6">
                        {PROFILE.quickMetrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="flex flex-col justify-between bg-surface p-5 transition-colors hover:bg-surface-elevated sm:p-6"
                          >
                            <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                              {metric.label}
                            </p>
                            <div className="mt-4">
                              <p className="font-display text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-4xl">
                                {metric.value}
                              </p>
                              <p className="mt-1 text-xs text-muted">
                                {metric.detail}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "stack" && (
                    <motion.div
                      key="stack"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4"
                    >
                      {COMPACT_STACK_GROUPS.map((group, idx) => (
                        <div
                          key={group.id}
                          className="flex flex-col justify-between bg-surface p-5 sm:p-6"
                        >
                          <div>
                            <p className="font-mono text-[10px] text-subtle tabular-nums">
                              0{idx + 1} · {group.title.toUpperCase()}
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-muted">
                              {group.description}
                            </p>
                          </div>
                          <ul className="mt-5 flex flex-wrap gap-1.5">
                            {group.skills.map((skill) => (
                              <li
                                key={skill}
                                className="rounded-md border border-border bg-panel px-2.5 py-1 font-mono text-[11px] text-foreground"
                              >
                                {skill}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "credentials" && (
                    <motion.div
                      key="credentials"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="divide-y divide-border bg-surface"
                    >
                      {CERTIFICATES.map((cert) => (
                        <a
                          key={cert.id}
                          href="#certificates"
                          className="group flex flex-col justify-between gap-2 px-5 py-3.5 transition-colors hover:bg-surface-elevated sm:flex-row sm:items-center sm:px-6"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-display text-sm font-semibold tracking-tight text-foreground">
                              {cert.title}
                            </p>
                            <p className="font-mono text-[11px] text-muted">
                              {cert.issuer} · {cert.category}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-subtle tabular-nums">
                            <span>{cert.date}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-colors group-hover:text-foreground"
                              aria-hidden="true"
                            />
                          </div>
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Subtle status footer bar inside workbench */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background px-4 py-2.5 font-mono text-[11px] text-subtle sm:px-5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-success"
                    aria-hidden="true"
                  />
                  <span>Ready for software &amp; data opportunities</span>
                </div>
                <a
                  href="#education"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                >
                  <span>Scroll to explore</span>
                  <ArrowRight className="h-3 w-3 rotate-90" aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          </MovingBorderShell>
        </motion.div>
      </div>

      {/* Section bottom intersection crosshairs */}
      <div className="pointer-events-none mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-0">
          <BlueprintCrosshair className="absolute -bottom-[5.5px] left-0" />
          <BlueprintCrosshair className="absolute right-0 -bottom-[5.5px]" />
        </div>
      </div>
    </section>
  );
}
