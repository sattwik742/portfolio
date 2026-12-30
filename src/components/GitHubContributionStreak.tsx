"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  Flame,
  RefreshCw,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import type {
  ContributionDay,
  GitHubStreakData,
} from "@/app/api/github-streak/route";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon } from "./Icons";
import { SpotlightCard } from "./MotionPrimitives";

interface ApiResponse {
  ok: boolean;
  data?: GitHubStreakData;
  error?: string;
}

const LEVEL_STYLES: Record<ContributionDay["level"], string> = {
  0: "bg-surface-elevated border border-border/60",
  1: "bg-emerald-500/25 border border-emerald-500/35",
  2: "bg-emerald-500/50 border border-emerald-500/55",
  3: "bg-emerald-500/75 border border-emerald-400/70",
  4: "bg-emerald-500 border border-emerald-300 shadow-[0_0_8px_rgba(34,197,94,0.45)]",
};

function AnimatedCounter({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString("en-US")
  );

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [count, value]);

  return <motion.span className={className}>{rounded}</motion.span>;
}

function formatShortDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatRange(start: string | null, end: string | null): string {
  if (!start || !end) return "No active streak yet";
  if (start === end) return formatShortDate(start);
  const s = new Date(`${start}T00:00:00Z`);
  const e = new Date(`${end}T00:00:00Z`);
  const sLabel = s.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const eLabel = e.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${sLabel} – ${eLabel}`;
}

interface HeatmapColumn {
  monthLabel: string | null;
  days: (ContributionDay | null)[];
}

function buildYearGrid(contributions: ContributionDay[]): HeatmapColumn[] {
  if (contributions.length === 0) return [];

  const firstDate = new Date(`${contributions[0].date}T00:00:00Z`);
  const startPadding = firstDate.getUTCDay(); // 0 = Sunday

  const padded: (ContributionDay | null)[] = [
    ...Array.from({ length: startPadding }, () => null),
    ...contributions,
  ];

  const columns: HeatmapColumn[] = [];
  let lastMonth = -1;

  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);

    const firstReal = slice.find((d) => d !== null);
    let monthLabel: string | null = null;
    if (firstReal) {
      const m = new Date(`${firstReal.date}T00:00:00Z`).getUTCMonth();
      if (m !== lastMonth) {
        lastMonth = m;
        monthLabel = new Date(`${firstReal.date}T00:00:00Z`).toLocaleDateString(
          "en-US",
          { month: "short", timeZone: "UTC" }
        );
      }
    }

    columns.push({ monthLabel, days: slice });
  }

  return columns;
}

export function GitHubContributionStreak() {
  const [data, setData] = useState<GitHubStreakData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const loadStreak = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      const res = await fetch("/api/github-streak", { cache: "no-store" });
      const json = (await res.json()) as ApiResponse;
      if (!res.ok || !json.ok || !json.data) {
        setData(null);
        setError(json.error || "Could not load GitHub contribution streak.");
        return;
      }
      setData(json.data);
    } catch {
      setData(null);
      setError("Network error while reaching the streak API.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function fetchInitial() {
      try {
        const res = await fetch("/api/github-streak", { cache: "no-store" });
        const json = (await res.json()) as ApiResponse;
        if (cancelled) return;
        if (!res.ok || !json.ok || !json.data) {
          setData(null);
          setError(json.error || "Could not load GitHub contribution streak.");
          return;
        }
        setData(json.data);
      } catch {
        if (!cancelled) {
          setData(null);
          setError("Network error while reaching the streak API.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void fetchInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  const columns = useMemo(
    () => (data ? buildYearGrid(data.contributions) : []),
    [data]
  );

  // Flame ring circumference math
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const streakRatio = data
    ? Math.min(
        1,
        Math.max(
          0.08,
          data.currentStreak.days / Math.max(data.longestStreak.days, 7)
        )
      )
    : 0;

  return (
    <div className="mb-14 space-y-6">
      {/* Section Header styled with Bricolage Grotesque + JetBrains Mono */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3.5 pl-1.5 font-[family-name:var(--font-streak-mono)] text-[11px] tracking-wider text-muted uppercase">
            <span className="inline-flex h-5 items-center justify-center rounded-full bg-emerald-500/15 px-2 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              <Flame className="mr-1 h-3 w-3" aria-hidden="true" />
              Live Streak
            </span>
            <span>GitHub Contributions</span>
          </div>

          <h2 className="font-[family-name:var(--font-streak)] text-display-gradient text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            Contribution Streak &amp; Consistency
          </h2>
          <p className="mt-2 font-[family-name:var(--font-streak)] text-[15px] text-muted sm:text-base">
            Year-round commit rhythm, active streaks, and daily coding intensity
            for{" "}
            <span className="font-[family-name:var(--font-streak-mono)] text-sm font-medium text-foreground">
              @{data?.username ?? "sattwik742"}
            </span>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void loadStreak()}
            disabled={loading || refreshing}
            aria-label="Refresh GitHub contribution streak"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-[family-name:var(--font-streak-mono)] text-[11px] text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
          <a
            href={data?.profileUrl ?? PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3.5 font-[family-name:var(--font-streak-mono)] text-[11px] font-medium text-foreground transition-colors hover:bg-surface-elevated"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-4" aria-busy="true">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="h-44 animate-pulse rounded-2xl border border-border bg-surface md:col-span-4" />
            <div className="h-44 animate-pulse rounded-2xl border border-border bg-surface md:col-span-8" />
          </div>
          <div className="h-48 animate-pulse rounded-2xl border border-border bg-surface" />
        </div>
      )}

      {/* Error fallback */}
      {!loading && error && (
        <SpotlightCard className="p-7 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 font-[family-name:var(--font-streak)] text-base font-semibold text-foreground">
            Unable to load GitHub streak right now
          </p>
          <p className="mt-1 text-xs text-muted">{error}</p>
          <button
            type="button"
            onClick={() => void loadStreak()}
            className="mt-4 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-90"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </SpotlightCard>
      )}

      {/* Live Animated Streak Showcase */}
      {!loading && !error && data && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          {/* Top row: Flame Current Streak Ring + 3 Animated KPI Tiles */}
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Hero Current Streak Card */}
            <SpotlightCard className="relative overflow-hidden p-6 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.16),transparent_70%)] blur-2xl"
              />
              <div className="relative flex flex-col items-center gap-5 sm:flex-row">
                {/* Animated SVG Ring */}
                <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                  <svg
                    viewBox="0 0 120 120"
                    className="h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth="8"
                    />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="8"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: `0 ${circumference}` }}
                      animate={{
                        strokeDasharray: `${streakRatio * circumference} ${circumference}`,
                      }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.14, 1], y: [0, -1.5, 0] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Flame
                        className="h-4 w-4 text-emerald-500"
                        aria-hidden="true"
                      />
                    </motion.div>
                    <AnimatedCounter
                      value={data.currentStreak.days}
                      className="font-[family-name:var(--font-streak)] text-3xl font-bold leading-none tracking-tight text-foreground tabular-nums"
                    />
                    <span className="mt-0.5 font-[family-name:var(--font-streak-mono)] text-[9px] font-medium tracking-wider text-subtle uppercase">
                      {data.currentStreak.days === 1 ? "Day" : "Days"}
                    </span>
                  </div>
                </div>

                {/* Streak details */}
                <div className="text-center sm:text-left">
                  <p className="font-[family-name:var(--font-streak-mono)] text-[10px] font-medium tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
                    Current Streak
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-streak)] text-xl font-bold tracking-tight text-foreground">
                    {data.currentStreak.days > 0
                      ? `${data.currentStreak.days}-Day Momentum`
                      : "Ready to Ignite"}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-border bg-panel px-2.5 py-1 font-[family-name:var(--font-streak-mono)] text-[10px] text-muted">
                    <Calendar className="h-3 w-3 text-subtle" aria-hidden="true" />
                    <span>
                      {formatRange(
                        data.currentStreak.start,
                        data.currentStreak.end
                      )}
                    </span>
                  </p>
                </div>
              </div>
            </SpotlightCard>

            {/* 3 Animated Stat Cards */}
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-streak-mono)] text-[10px] font-medium tracking-wider text-subtle uppercase">
                      Total (1Y)
                    </span>
                    <Sparkles
                      className="h-4 w-4 text-emerald-500"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <AnimatedCounter
                      value={data.totalContributions}
                      className="font-[family-name:var(--font-streak)] text-3xl font-bold tracking-tight text-foreground tabular-nums sm:text-4xl"
                    />
                    <p className="mt-1 font-[family-name:var(--font-streak-mono)] text-[11px] text-muted">
                      contributions
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.16 }}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-streak-mono)] text-[10px] font-medium tracking-wider text-subtle uppercase">
                      Longest Streak
                    </span>
                    <Trophy
                      className="h-4 w-4 text-amber-500"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <div className="flex items-baseline gap-1.5">
                      <AnimatedCounter
                        value={data.longestStreak.days}
                        className="font-[family-name:var(--font-streak)] text-3xl font-bold tracking-tight text-foreground tabular-nums sm:text-4xl"
                      />
                      <span className="font-[family-name:var(--font-streak-mono)] text-xs text-subtle">
                        days
                      </span>
                    </div>
                    <p className="mt-1 font-[family-name:var(--font-streak-mono)] text-[10px] text-muted">
                      {formatRange(
                        data.longestStreak.start,
                        data.longestStreak.end
                      )}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.24 }}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-streak-mono)] text-[10px] font-medium tracking-wider text-subtle uppercase">
                      Best Day
                    </span>
                    <Zap className="h-4 w-4 text-sky-500" aria-hidden="true" />
                  </div>
                  <div className="mt-4">
                    <AnimatedCounter
                      value={data.bestDay?.count ?? 0}
                      className="font-[family-name:var(--font-streak)] text-3xl font-bold tracking-tight text-foreground tabular-nums sm:text-4xl"
                    />
                    <p className="mt-1 font-[family-name:var(--font-streak-mono)] text-[10px] text-muted">
                      {data.bestDay
                        ? `${formatShortDate(data.bestDay.date)} · ${data.activeDays} active days`
                        : "—"}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            </div>
          </div>

          {/* Animated 52-week Contribution Graph */}
          <SpotlightCard className="p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-[family-name:var(--font-streak)] text-base font-semibold tracking-tight text-foreground">
                  Annual Contribution Graph
                </h3>
                <p
                  aria-live="polite"
                  className="mt-0.5 font-[family-name:var(--font-streak-mono)] text-[11px] text-muted"
                >
                  {hoveredDay
                    ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? "" : "s"} on ${formatShortDate(hoveredDay.date)}`
                    : "Hover any square to inspect exact daily contributions"}
                </p>
              </div>

              <div className="flex items-center gap-1.5 font-[family-name:var(--font-streak-mono)] text-[10px] text-subtle">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className={`h-2.5 w-2.5 rounded-[2px] ${LEVEL_STYLES[lvl]}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="inline-flex flex-col gap-1.5">
                {/* Month header row */}
                <div className="flex gap-1">
                  {columns.map((col, idx) => (
                    <div
                      key={`m-${idx}`}
                      className="w-3 shrink-0 font-[family-name:var(--font-streak-mono)] text-[9px] text-subtle sm:w-3.5"
                    >
                      {col.monthLabel ?? ""}
                    </div>
                  ))}
                </div>

                {/* Staggered animated heatmap columns */}
                <div
                  className="flex gap-1"
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  {columns.map((col, wIdx) => (
                    <motion.div
                      key={`w-${wIdx}`}
                      initial={{ opacity: 0, scaleY: 0.35 }}
                      animate={{ opacity: 1, scaleY: 1 }}
                      transition={{
                        duration: 0.38,
                        delay: Math.min(wIdx * 0.012, 0.6),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex origin-bottom flex-col gap-1"
                    >
                      {col.days.map((day, dIdx) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHoveredDay(day)}
                            onFocus={() => setHoveredDay(day)}
                            aria-label={`${day.count} contributions on ${formatShortDate(day.date)}`}
                            className={`h-3 w-3 cursor-pointer rounded-[3px] transition-transform duration-150 hover:z-10 hover:scale-135 focus-visible:scale-135 sm:h-3.5 sm:w-3.5 ${LEVEL_STYLES[day.level]}`}
                          />
                        ) : (
                          <span
                            key={`empty-${wIdx}-${dIdx}`}
                            aria-hidden="true"
                            className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                          />
                        )
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      )}
    </div>
  );
}
