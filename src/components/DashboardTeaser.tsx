"use client";

import Link from "next/link";
import { Activity, ArrowRight, Code2 } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon } from "./Icons";
import { Reveal, SpotlightCard } from "./MotionPrimitives";
import { MovingBorderShell } from "./aceternity/MovingBorderShell";

export function DashboardTeaser() {
  return (
    <section
      aria-label="Live coding dashboard preview"
      className="relative border-b border-border bg-background py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <MovingBorderShell className="bezel-shell p-1.5">
            <SpotlightCard
              rim={false}
              className="rounded-[1.15rem] border-border bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-panel px-3 py-1 font-mono text-[11px] text-muted">
                    <Activity
                      className="h-3.5 w-3.5 text-success"
                      aria-hidden="true"
                    />
                    <span>Live Telemetry Page</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    LeetCode &amp; GitHub Dashboard
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                    Explore a dedicated live dashboard tracking my LeetCode
                    subjectwise &amp; topicwise progress, activity heatmap,
                    recent accepted submissions, and public GitHub repositories.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-panel px-3 py-1 text-foreground">
                      <Code2
                        className="h-3.5 w-3.5 text-amber-500"
                        aria-hidden="true"
                      />
                      LeetCode · @{PROFILE.leetcodeUsername}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-panel px-3 py-1 text-foreground">
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub · @sattwik742
                    </span>
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  className="btn-sheen inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-lg bg-foreground px-5 font-display text-sm font-semibold tracking-tight text-background transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
                >
                  <span>Open Dashboard</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>
          </MovingBorderShell>
        </Reveal>
      </div>
    </section>
  );
}
