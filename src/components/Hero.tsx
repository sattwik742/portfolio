"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { CopyButton } from "./CopyButton";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { BlueprintCrosshair, SpotlightCard } from "./MotionPrimitives";

export function Hero() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-border"
    >
      {/* Subtle Next.js-inspired ambient spotlight beam + hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hairline-grid grid-mask-radial"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[32rem] bg-[radial-gradient(ellipse_60%_50%_at_50%_10%,rgba(255,255,255,0.11),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[8%] hidden h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.11),transparent_68%)] blur-2xl lg:block"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Identity, narrative, CTAs, and metrics */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border-strong/70 bg-surface/90 py-1 pr-3.5 pl-2.5 font-mono text-[11px] text-muted shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="live-dot-ring absolute inline-flex h-full w-full rounded-full bg-success opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              <span>{PROFILE.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-display-gradient text-[2.65rem] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-6xl lg:text-[4rem]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-muted sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5 text-foreground">
                <Sparkles
                  className="h-3.5 w-3.5 text-accent-soft"
                  aria-hidden="true"
                />
                {PROFILE.role}
              </span>
              <span aria-hidden="true" className="text-border-strong">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-2xl text-[15px] leading-[1.72] text-muted sm:text-base"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Primary CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contact"
                className="btn-sheen inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-all hover:bg-white"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#projects"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-surface/90 px-5 text-sm font-medium text-foreground shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset] transition-colors hover:bg-surface-elevated"
              >
                View Projects
              </a>
              <div className="flex items-center gap-2">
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
              </div>
            </motion.div>

            {/* Quick contact bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.27,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/90 px-3 py-2 font-mono text-xs text-foreground">
                <Mail className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="transition-colors hover:text-white"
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
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/90 px-3 py-2 font-mono text-xs text-foreground tabular-nums transition-colors hover:border-border-strong"
              >
                <Phone className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
            </motion.div>

            {/* Unified 4-metric hairline strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-10 overflow-hidden rounded-xl border border-border bg-border"
            >
              <div className="grid grid-cols-2 gap-px sm:grid-cols-4">
                {PROFILE.quickMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-surface/95 px-4 py-3.5 transition-colors hover:bg-surface-elevated"
                  >
                    <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-foreground tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column: Editorial Portrait Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              {/* Architectural blueprint corner ticks */}
              <BlueprintCrosshair className="absolute -top-[6px] -left-[6px] z-30" />
              <BlueprintCrosshair className="absolute -top-[6px] -right-[6px] z-30" />
              <BlueprintCrosshair className="absolute -bottom-[6px] -left-[6px] z-30" />
              <BlueprintCrosshair className="absolute -right-[6px] -bottom-[6px] z-30" />

              {/* Outer double-bezel obsidian shell */}
              <div className="card-rim rounded-[1.35rem] border border-border-strong/70 bg-gradient-to-b from-white/[0.06] via-surface/80 to-black p-2 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)]">
                <SpotlightCard
                  rim={false}
                  className="overflow-hidden rounded-[1rem] border-border/90 bg-black"
                >
                  {/* Portrait image container */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0a0a]">
                    <Image
                      src={PROFILE.profileImageUrl}
                      alt={`Portrait of ${PROFILE.name}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 400px, 440px"
                      className="object-cover object-top brightness-[0.94] contrast-[1.05] saturate-[0.86] transition-all duration-700 ease-out group-hover:scale-[1.025] group-hover:brightness-[0.98] group-hover:saturate-[0.96]"
                    />

                    {/* Moody top-left subtle vignette & deep bottom obsidian fade */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_45%,rgba(0,0,0,0.52)_100%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black via-black/70 to-transparent"
                    />

                    {/* Subtle inner hairline border ring */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-t-[1rem] ring-1 ring-inset ring-white/10"
                    />

                    {/* Top status pill inside frame */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] tracking-wide text-foreground backdrop-blur-md">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-success"
                          aria-hidden="true"
                        />
                        PORTRAIT · 2026
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-muted backdrop-blur-md">
                        KIIT · MCA
                      </span>
                    </div>

                    {/* Floating bottom identity caption */}
                    <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold tracking-tight text-white">
                          Sattwik Sinha Mahapatra
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-zinc-300">
                          Kolkata, West Bengal, IN
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md border border-white/15 bg-black/60 px-2 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-md tabular-nums">
                        CGPA 8.19
                      </span>
                    </div>
                  </div>

                  {/* Sleek museum-plate spec bar attached underneath */}
                  <div className="flex items-center justify-between gap-3 border-t border-border bg-[#070707] px-4 py-3 font-mono text-[11px]">
                    <span className="text-subtle">
                      focus:{" "}
                      <span className="text-foreground">AI · Data · DB</span>
                    </span>
                    <span className="text-subtle">
                      <span className="text-foreground">Java</span> /{" "}
                      <span className="text-foreground">Python</span> /{" "}
                      <span className="text-foreground">SQL</span>
                    </span>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </motion.div>
        </div>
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
