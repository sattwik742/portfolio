"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Layers,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import {
  BlueprintCrosshair,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "./MotionPrimitives";
import { Meteors } from "./aceternity/Meteors";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Projects"
          title="Selected engineering work"
          description="Practical web and software projects focused on clean structure, accessibility, and measurable impact."
        />

        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <Reveal key={project.id}>
              <SpotlightCard className="card-shadow overflow-hidden">
                <div className="grid lg:grid-cols-12">
                  {/* Left: Project narrative */}
                  <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-success/35 bg-success/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-success">
                          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                            <span className="live-dot-ring absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                          </span>
                          {project.badge}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-muted">
                          <Globe className="h-3 w-3 text-subtle" aria-hidden="true" />
                          Deployed on {project.deployment}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-xs text-subtle">
                        {project.role}
                      </p>

                      <p className="mt-5 text-[15px] leading-[1.7] text-muted">
                        {project.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-subtle"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <p className="mb-2.5 font-mono text-[10px] tracking-wider text-subtle uppercase">
                          Tech Stack
                        </p>
                        <ul className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-lg border border-border bg-panel px-3 py-1 font-mono text-xs text-foreground"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href={project.liveUrl ?? PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sheen inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-90"
                      >
                        <span>
                          {project.liveUrl ? "Visit Live Site" : "View on GitHub"}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Right: Architectural browser preview wireframe */}
                  <div className="relative flex flex-col justify-between overflow-hidden border-t border-border bg-panel p-6 sm:p-9 lg:col-span-5 lg:border-t-0 lg:border-l">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-dot-grid opacity-55"
                    />
                    <Meteors className="opacity-70" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.12),transparent_70%)] blur-xl"
                    />

                    {/* Impact highlight pill */}
                    <div className="card-rim relative z-10 mb-6 flex items-center justify-between rounded-xl border border-border-strong/60 bg-surface/95 p-4 backdrop-blur-sm">
                      <div>
                        <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                          Measured Outcome
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          {project.impactLabel}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 font-display text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                        <TrendingUp
                          className="h-5 w-5 text-success"
                          aria-hidden="true"
                        />
                        {project.impactMetric}
                      </div>
                    </div>

                    {/* Stylized UI preview frame */}
                    <div className="card-shadow relative z-10 overflow-hidden rounded-xl border border-border-strong/70 bg-surface transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                      {/* Browser chrome */}
                      <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-3.5 py-2.5">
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
                        <span className="rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[10px] text-subtle">
                          kdevs-club.netlify.app
                        </span>
                        <Layers
                          className="h-3.5 w-3.5 text-subtle"
                          aria-hidden="true"
                        />
                      </div>

                      {/* Mock app body */}
                      <div className="space-y-4 p-4 sm:p-5">
                        <div className="flex items-center justify-between border-b border-border/70 pb-3">
                          <span className="font-mono text-xs font-semibold text-foreground">
                            K{"{devs}"}
                          </span>
                          <div className="flex gap-2.5 font-mono text-[10px] text-subtle">
                            <span>Resources</span>
                            <span>Events</span>
                            <span className="rounded bg-foreground px-1.5 py-0.5 text-[9px] font-medium text-background">
                              Join
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 py-1">
                          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[9px] text-muted">
                            <span className="h-1 w-1 rounded-full bg-success" />
                            Student Developer Community
                          </div>
                          <p className="text-[15px] font-semibold tracking-tight text-foreground">
                            Build. Collaborate. Ship together.
                          </p>
                          <p className="text-[11px] leading-relaxed text-subtle">
                            Centralized hub for workshops, curated learning
                            tracks, and seamless member onboarding.
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-2 pt-1">
                          {[
                            { label: "Resources", val: "Unified" },
                            { label: "Events", val: "Live Feed" },
                            { label: "Join Flow", val: "Streamlined" },
                          ].map((tile) => (
                            <div
                              key={tile.label}
                              className="rounded-lg border border-border bg-surface/90 p-2.5"
                            >
                              <p className="font-mono text-[9px] text-subtle">
                                {tile.label}
                              </p>
                              <p className="mt-0.5 font-mono text-[10px] font-medium text-foreground">
                                {tile.val}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Responsive note */}
                    <div className="relative z-10 mt-5 flex items-center gap-2 font-mono text-[11px] text-subtle">
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Responsive across desktop, tablet &amp; mobile</span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}

          {/* Subtle future-work hairline slot */}
          <Reveal delay={0.08}>
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-border-strong/60 bg-background-alt p-5 sm:flex-row sm:items-center sm:px-7">
              <div>
                <p className="font-mono text-xs text-foreground">
                  Additional builds in progress
                </p>
                <p className="mt-1 text-sm text-subtle">
                  Exploring relational database projects, Power BI analytics
                  dashboards, and AI-assisted utilities during MCA.
                </p>
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated"
              >
                <span>Follow on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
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
