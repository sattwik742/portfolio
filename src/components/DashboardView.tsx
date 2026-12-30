"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Layers,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubContributionStreak } from "./GitHubContributionStreak";
import { GitHubShowcase } from "./GitHubShowcase";
import { GitHubIcon } from "./Icons";
import { LeetCodeDashboard } from "./LeetCodeDashboard";
import { BlueprintCrosshair } from "./MotionPrimitives";
import { Spotlight } from "./aceternity/Spotlight";

type DashboardTab = "all" | "leetcode" | "github";

const TABS: { id: DashboardTab; label: string; icon: typeof Layers }[] = [
  { id: "all", label: "All Activity", icon: Layers },
  { id: "leetcode", label: "LeetCode", icon: Code2 },
  { id: "github", label: "GitHub", icon: GitHubIcon as typeof Layers },
];

export function DashboardView() {
  const [tab, setTab] = useState<DashboardTab>("all");

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Editorial Dashboard Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hairline-grid grid-mask-radial"
        />
        <Spotlight className="-top-40 left-0 md:-top-24 md:left-40" />

        <div className="relative mx-auto max-w-6xl px-4 pt-28 pb-12 sm:px-6 sm:pt-32 sm:pb-14 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Link
                href="/"
                className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>Back to Portfolio</span>
              </Link>

              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-wider text-muted uppercase">
                <Activity
                  className="h-3.5 w-3.5 text-success"
                  aria-hidden="true"
                />
                <span>Live Coding Telemetry</span>
              </div>

              <h1 className="font-display text-display-gradient text-4xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl">
                LeetCode &amp; GitHub Dashboard
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
                Real-time engineering activity synced directly from LeetCode and
                GitHub — difficulty mix, CS subjectwise mastery, DSA topic
                counts, activity heatmap, and public repositories.
              </p>
            </div>

            {/* External profile links */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`https://leetcode.com/u/${PROFILE.leetcodeUsername}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 font-mono text-[11px] text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated"
              >
                <Code2 className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                <span>@{PROFILE.leetcodeUsername}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-3.5 font-display text-[11px] font-semibold tracking-wide text-background transition-opacity hover:opacity-90"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>@sattwik742</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Animated dashboard view switcher */}
          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Filter dashboard sections"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border bg-surface p-1"
            >
              {TABS.map((item) => {
                const Icon = item.icon;
                const isActive = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setTab(item.id)}
                    className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dashboard-view-tab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="inset-highlight absolute inset-0 rounded-full border border-border-strong bg-surface-elevated"
                      />
                    )}
                    <Icon
                      className="relative z-10 h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pointer-events-none mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative h-0">
            <BlueprintCrosshair className="absolute -bottom-[5.5px] left-0" />
            <BlueprintCrosshair className="absolute right-0 -bottom-[5.5px]" />
          </div>
        </div>
      </section>

      {/* Dashboard Panels */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {(tab === "all" || tab === "leetcode") && <LeetCodeDashboard />}

          {(tab === "all" || tab === "github") && (
            <section
              id="github"
              className="relative border-b border-border bg-background-alt py-16 sm:py-20"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <GitHubContributionStreak />
                <GitHubShowcase standalone />
              </div>
              <div className="pointer-events-none mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="relative h-0">
                  <BlueprintCrosshair className="absolute -bottom-[5.5px] left-0" />
                  <BlueprintCrosshair className="absolute right-0 -bottom-[5.5px]" />
                </div>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
