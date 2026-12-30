"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  Code2,
  Flame,
  RefreshCw,
  Trophy,
} from "lucide-react";
import type { LeetCodeContributionsData } from "@/app/api/leetcode/route";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SpotlightCard } from "@/components/ui/MotionPrimitives";
import { PROFILE } from "@/data/portfolio";
import { buildCalendarWeeks, type HeatmapDay } from "@/lib/analytics";

interface ApiResponse {
  ok: boolean;
  data?: LeetCodeContributionsData;
  error?: string;
}

const DIFFICULTY_STYLES = {
  Easy: {
    color: "#22c55e",
    text: "text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-500",
  },
  Medium: {
    color: "#f59e0b",
    text: "text-amber-600 dark:text-amber-400",
    bar: "bg-amber-500",
  },
  Hard: {
    color: "#f43f5e",
    text: "text-rose-600 dark:text-rose-400",
    bar: "bg-rose-500",
  },
} as const;

function getHeatClass(count: number): string {
  if (count < 0) return "bg-transparent";
  if (count === 0) return "bg-surface-elevated border border-border/60";
  if (count === 1) return "bg-amber-500/30 border border-amber-500/40";
  if (count <= 3) return "bg-amber-500/55 border border-amber-500/60";
  if (count <= 5) return "bg-amber-500/80 border border-amber-400/70";
  return "bg-amber-500 border border-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.45)]";
}

export function LeetCodeContributions() {
  const [data, setData] = useState<LeetCodeContributionsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<HeatmapDay | null>(null);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      const res = await fetch("/api/leetcode", { cache: "no-store" });
      const json = (await res.json()) as ApiResponse;
      if (!res.ok || !json.ok || !json.data) {
        setData(null);
        setError(json.error || "Unable to load LeetCode contribution stats.");
        return;
      }
      setData(json.data);
    } catch {
      setData(null);
      setError("Network error while reaching the LeetCode API.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function fetchInitial() {
      try {
        const res = await fetch("/api/leetcode", { cache: "no-store" });
        const json = (await res.json()) as ApiResponse;
        if (cancelled) return;
        if (!res.ok || !json.ok || !json.data) {
          setData(null);
          setError(json.error || "Unable to load LeetCode contribution stats.");
          return;
        }
        setData(json.data);
      } catch {
        if (!cancelled) {
          setData(null);
          setError("Network error while reaching the LeetCode API.");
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

  const heatmapWeeks = useMemo(
    () => (data ? buildCalendarWeeks(data.submissionCalendar, 26) : []),
    [data]
  );

  const totalSubmissionsInCalendar = useMemo(() => {
    if (!data) return 0;
    return Object.values(data.submissionCalendar).reduce((sum, n) => sum + n, 0);
  }, [data]);

  const difficultyItems = data
    ? data.breakdown.filter(
        (b): b is typeof b & { difficulty: "Easy" | "Medium" | "Hard" } =>
          b.difficulty !== "All"
      )
    : [];

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const totalSolved = data?.solvedTotal ?? 0;
  const denom = Math.max(data?.questionsTotal ?? 1, 1);

  const segments = difficultyItems.reduce<
    {
      difficulty: "Easy" | "Medium" | "Hard";
      len: number;
      offset: number;
      color: string;
    }[]
  >((acc, item) => {
    const used = acc.reduce((s, x) => s + x.len, 0);
    const len = Math.max(0, (item.solved / denom) * circumference);
    acc.push({
      difficulty: item.difficulty,
      len,
      offset: -used,
      color: DIFFICULTY_STYLES[item.difficulty].color,
    });
    return acc;
  }, []);

  const profileUrl = `https://leetcode.com/u/${data?.username ?? PROFILE.leetcodeUsername}/`;

  return (
    <div className="space-y-5">
      {/* Sub-header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3.5 pl-1.5 font-mono text-[11px] tracking-wider text-muted uppercase">
            <span className="inline-flex h-5 items-center justify-center rounded-full bg-amber-500/15 px-2 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
              <Code2 className="mr-1 h-3 w-3" aria-hidden="true" />
              LeetCode
            </span>
            <span>Contribution Analytics</span>
          </div>
          <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
            LeetCode Streaks &amp; Activity
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void refresh()}
            disabled={loading || refreshing}
            aria-label="Refresh LeetCode contribution analytics"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-mono text-[11px] text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:bg-surface-elevated"
          >
            <span>@{data?.username ?? PROFILE.leetcodeUsername}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-4" aria-busy="true">
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="h-40 animate-pulse rounded-2xl border border-border bg-surface lg:col-span-5" />
            <div className="h-40 animate-pulse rounded-2xl border border-border bg-surface lg:col-span-7" />
          </div>
          <div className="h-40 animate-pulse rounded-2xl border border-border bg-surface" />
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <SpotlightCard className="p-7 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-base font-semibold text-foreground">
            Unable to load LeetCode contribution stats
          </p>
          <p className="mt-1 text-xs text-muted">{error}</p>
          <button
            type="button"
            onClick={() => void refresh()}
            className="mt-4 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-90"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </SpotlightCard>
      )}

      {/* Live LeetCode Analytics */}
      {!loading && !error && data && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Solved Ring + Mix */}
            <SpotlightCard className="relative overflow-hidden p-6 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.14),transparent_70%)] blur-2xl"
              />
              <div className="relative flex flex-col items-center gap-5 sm:flex-row">
                <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                  <svg
                    viewBox="0 0 120 120"
                    className="h-full w-full -rotate-90"
                    role="img"
                    aria-label={`${totalSolved} LeetCode problems solved`}
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth="8"
                    />
                    {segments.map((seg) => (
                      <motion.circle
                        key={seg.difficulty}
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth="8"
                        strokeLinecap="round"
                        initial={{ strokeDasharray: `0 ${circumference}` }}
                        animate={{
                          strokeDasharray: `${seg.len} ${circumference}`,
                        }}
                        strokeDashoffset={seg.offset}
                        transition={{
                          duration: 0.95,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    ))}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <AnimatedCounter
                      value={totalSolved}
                      className="font-display text-3xl font-bold leading-none tracking-tight text-foreground tabular-nums"
                    />
                    <span className="mt-1 font-mono text-[9px] font-medium tracking-wider text-subtle uppercase">
                      Solved
                    </span>
                  </div>
                </div>

                <div className="w-full flex-1 space-y-2">
                  <p className="font-mono text-[10px] font-medium tracking-widest text-amber-600 uppercase dark:text-amber-400">
                    Difficulty Mix
                  </p>
                  {difficultyItems.map((item) => {
                    const style = DIFFICULTY_STYLES[item.difficulty];
                    const pct =
                      item.total > 0
                        ? Math.min(100, (item.solved / item.total) * 100)
                        : 0;
                    return (
                      <div key={item.difficulty} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className={`font-medium ${style.text}`}>
                            {item.difficulty}
                          </span>
                          <span className="font-mono text-muted tabular-nums">
                            <strong className="text-foreground">
                              {item.solved}
                            </strong>
                            /{item.total}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{
                              width: `${Math.max(item.solved > 0 ? 4 : 0, pct)}%`,
                            }}
                            transition={{
                              duration: 0.75,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`h-full rounded-full ${style.bar}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>

            {/* 3 Animated LeetCode Metric Cards */}
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              <SpotlightCard className="flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-medium tracking-wider text-subtle uppercase">
                    Streak
                  </span>
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Flame
                      className="h-4 w-4 text-orange-500"
                      aria-hidden="true"
                    />
                  </motion.div>
                </div>
                <div className="mt-4">
                  <div className="flex items-baseline gap-1.5">
                    <AnimatedCounter
                      value={data.streak}
                      className="font-display text-3xl font-bold tracking-tight text-foreground tabular-nums sm:text-4xl"
                    />
                    <span className="font-mono text-xs text-subtle">days</span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-muted">
                    {data.totalActiveDays} active days
                  </p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-medium tracking-wider text-subtle uppercase">
                    Submissions
                  </span>
                  <Activity
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <AnimatedCounter
                    value={totalSubmissionsInCalendar}
                    className="font-display text-3xl font-bold tracking-tight text-foreground tabular-nums sm:text-4xl"
                  />
                  <p className="mt-1 font-mono text-[10px] text-muted">
                    logged in calendar
                  </p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-medium tracking-wider text-subtle uppercase">
                    Global Rank
                  </span>
                  <Trophy
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-display text-2xl font-bold tracking-tight text-foreground tabular-nums sm:text-3xl">
                    {data.ranking
                      ? `#${data.ranking.toLocaleString("en-US")}`
                      : "—"}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-muted">
                    worldwide standing
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* Animated 26-week Submission Heatmap */}
          <SpotlightCard className="p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="font-display text-base font-semibold tracking-tight text-foreground">
                  LeetCode Submission Heatmap (Last 26 Weeks)
                </h4>
                <p
                  aria-live="polite"
                  className="mt-0.5 font-mono text-[11px] text-muted"
                >
                  {hoveredDay
                    ? `${hoveredDay.count} submission${hoveredDay.count === 1 ? "" : "s"} on ${hoveredDay.label}`
                    : "Hover any square to inspect daily submissions"}
                </p>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-subtle">
                <span>Less</span>
                <span className="h-2.5 w-2.5 rounded-[2px] border border-border/60 bg-surface-elevated" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-amber-500/30" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-amber-500/55" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-amber-500/80" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-amber-500" />
                <span>More</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-1">
              <div
                className="inline-flex gap-1.5"
                onMouseLeave={() => setHoveredDay(null)}
              >
                {heatmapWeeks.map((week, wIdx) => (
                  <motion.div
                    key={wIdx}
                    initial={{ opacity: 0, scaleY: 0.35 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min(wIdx * 0.016, 0.55),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex origin-bottom flex-col gap-1.5"
                  >
                    {week.map((day) =>
                      day.count < 0 ? (
                        <span
                          key={day.key}
                          aria-hidden="true"
                          className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                        />
                      ) : (
                        <button
                          key={day.key}
                          type="button"
                          onMouseEnter={() => setHoveredDay(day)}
                          onFocus={() => setHoveredDay(day)}
                          aria-label={`${day.count} submissions on ${day.label}`}
                          className={`h-3 w-3 cursor-pointer rounded-[3px] transition-transform duration-150 hover:z-10 hover:scale-135 focus-visible:scale-135 sm:h-3.5 sm:w-3.5 ${getHeatClass(day.count)}`}
                        />
                      )
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      )}
    </div>
  );
}
