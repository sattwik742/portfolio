"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Code2,
  Flame,
  RefreshCw,
  Trophy,
} from "lucide-react";
import type { LeetCodeDashboardData } from "@/app/api/leetcode/route";
import { PROFILE } from "@/data/portfolio";
import {
  BlueprintCrosshair,
  SectionHeader,
  SpotlightCard,
} from "./MotionPrimitives";

interface ApiResponse {
  ok: boolean;
  data?: LeetCodeDashboardData;
  username?: string;
  profileUrl?: string;
  error?: string;
}

const DIFFICULTY_STYLES = {
  Easy: {
    color: "#22c55e",
    text: "text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-500",
    dot: "bg-emerald-500",
  },
  Medium: {
    color: "#f59e0b",
    text: "text-amber-600 dark:text-amber-400",
    bar: "bg-amber-500",
    dot: "bg-amber-500",
  },
  Hard: {
    color: "#f43f5e",
    text: "text-rose-600 dark:text-rose-400",
    bar: "bg-rose-500",
    dot: "bg-rose-500",
  },
} as const;

interface HeatmapDay {
  key: string;
  label: string;
  count: number;
}

function buildHeatmapWeeks(
  calendar: Record<string, number>,
  weeksCount = 20
): HeatmapDay[][] {
  // Normalize LeetCode unix-second timestamps to YYYY-MM-DD UTC keys
  const dayCounts = new Map<string, number>();
  for (const [ts, count] of Object.entries(calendar)) {
    const ms = Number(ts) * 1000;
    if (!Number.isFinite(ms)) continue;
    const d = new Date(ms);
    const key = d.toISOString().slice(0, 10);
    dayCounts.set(key, (dayCounts.get(key) ?? 0) + count);
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  const totalDays = weeksCount * 7;
  const endDayOffset = 6 - today.getUTCDay(); // align week ending Saturday
  const start = new Date(today);
  start.setUTCDate(today.getUTCDate() - (totalDays - 1) + endDayOffset);

  const weeks: HeatmapDay[][] = [];
  for (let w = 0; w < weeksCount; w++) {
    const week: HeatmapDay[] = [];
    for (let d = 0; d < 7; d++) {
      const current = new Date(start);
      current.setUTCDate(start.getUTCDate() + w * 7 + d);
      const key = current.toISOString().slice(0, 10);
      const isFuture = current.getTime() > today.getTime();
      const count = isFuture ? -1 : (dayCounts.get(key) ?? 0);
      const label = current.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });
      week.push({ key, label, count });
    }
    weeks.push(week);
  }
  return weeks;
}

function getHeatCellClass(count: number): string {
  if (count < 0) return "bg-transparent";
  if (count === 0) return "bg-surface-elevated border border-border/60";
  if (count === 1) return "bg-emerald-500/30 border border-emerald-500/40";
  if (count <= 3) return "bg-emerald-500/55 border border-emerald-500/60";
  if (count <= 5) return "bg-emerald-500/80 border border-emerald-400/70";
  return "bg-emerald-500 border border-emerald-300";
}

function formatRelativeTime(unixSeconds: number): string {
  if (!unixSeconds) return "Recent";
  const diffSeconds = Math.max(0, Math.floor(Date.now() / 1000 - unixSeconds));
  if (diffSeconds < 60) return "Just now";
  const minutes = Math.floor(diffSeconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

export function LeetCodeDashboard() {
  const [data, setData] = useState<LeetCodeDashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorUrl, setErrorUrl] = useState<string>(
    `https://leetcode.com/u/${PROFILE.leetcodeUsername}/`
  );
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = useCallback(async () => {
    setRefreshing(true);
    setError(null);

    try {
      const res = await fetch("/api/leetcode", {
        cache: "no-store",
      });
      const json = (await res.json()) as ApiResponse;

      if (!res.ok || !json.ok || !json.data) {
        setData(null);
        setError(
          json.error || "Unable to fetch live LeetCode progress right now."
        );
        if (json.profileUrl) setErrorUrl(json.profileUrl);
        return;
      }

      setData(json.data);
      setErrorUrl(json.data.profileUrl);
    } catch {
      setData(null);
      setError("Network error while reaching the LeetCode stats endpoint.");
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
          setError(
            json.error || "Unable to fetch live LeetCode progress right now."
          );
          if (json.profileUrl) setErrorUrl(json.profileUrl);
          return;
        }

        setData(json.data);
        setErrorUrl(json.data.profileUrl);
      } catch {
        if (!cancelled) {
          setData(null);
          setError("Network error while reaching the LeetCode stats endpoint.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  const heatmapWeeks = useMemo(
    () => (data ? buildHeatmapWeeks(data.submissionCalendar, 20) : []),
    [data]
  );

  // Circular segmented progress ring math
  const ringRadius = 62;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const difficultyItems = data
    ? data.breakdown.filter(
        (b): b is typeof b & { difficulty: "Easy" | "Medium" | "Hard" } =>
          b.difficulty !== "All"
      )
    : [];

  const totalSolved = data?.solvedTotal ?? 0;
  const totalQuestions = data?.questionsTotal ?? 1;
  const ringDenominator = Math.max(totalQuestions, 1);

  const ringSegments = difficultyItems.reduce<
    {
      difficulty: "Easy" | "Medium" | "Hard";
      length: number;
      offset: number;
      color: string;
    }[]
  >((acc, item) => {
    const prevUsed = acc.reduce((sum, s) => sum + s.length, 0);
    const ratio = item.solved / ringDenominator;
    const length = Math.max(0, ratio * ringCircumference);
    acc.push({
      difficulty: item.difficulty,
      length,
      offset: -prevUsed,
      color: DIFFICULTY_STYLES[item.difficulty].color,
    });
    return acc;
  }, []);

  return (
    <section
      id="leetcode"
      className="relative border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="03"
            eyebrow="LeetCode · Live"
            title="Problem-solving telemetry"
            description="Live coding progress fetched server-side from LeetCode's public GraphQL API — difficulty distribution, streaks, activity heatmap, and recent accepted submissions."
          />

          {/* Live status + Refresh + Profile link */}
          <div className="mb-12 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-muted">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    error ? "bg-amber-500" : "live-dot-ring bg-success"
                  }`}
                />
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    error ? "bg-amber-500" : "bg-success"
                  }`}
                />
              </span>
              <span>@{data?.username ?? PROFILE.leetcodeUsername}</span>
            </span>

            <button
              type="button"
              onClick={() => void loadStats()}
              disabled={loading || refreshing}
              aria-label="Refresh LeetCode stats"
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-mono text-[11px] text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>

            <a
              href={data?.profileUrl ?? errorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground px-3.5 font-display text-[11px] font-semibold tracking-wide text-background transition-opacity hover:opacity-90"
            >
              <span>LeetCode</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Loading skeleton state */}
        {loading && (
          <div className="grid gap-4 lg:grid-cols-12" aria-busy="true">
            <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface lg:col-span-5" />
            <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface lg:col-span-4" />
            <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface lg:col-span-3" />
            <div className="h-44 animate-pulse rounded-2xl border border-border bg-surface lg:col-span-12" />
          </div>
        )}

        {/* Graceful error / unconfigured handle state */}
        {!loading && error && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="p-8 text-center sm:p-10">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <AlertCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
                Live LeetCode sync unavailable
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
                {error}
              </p>
              <p className="mx-auto mt-3 inline-block rounded-lg border border-border bg-panel px-3 py-1.5 font-mono text-[11px] text-subtle">
                Set NEXT_PUBLIC_LEETCODE_USERNAME in .env.local or Vercel env vars
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => void loadStats()}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-90"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Retry Sync</span>
                </button>
                <a
                  href={errorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:bg-surface-elevated"
                >
                  <span>Open LeetCode Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Live Data Dashboard */}
        {!loading && !error && data && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-4">
              {/* Top row: Ring + Difficulty Bars + Key Metrics */}
              <div className="grid gap-4 lg:grid-cols-12">
                {/* Circular segmented progress ring */}
                <SpotlightCard className="flex flex-col items-center justify-center p-6 sm:flex-row sm:gap-8 sm:p-7 lg:col-span-5">
                  <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
                    <svg
                      viewBox="0 0 156 156"
                      className="h-full w-full -rotate-90"
                      role="img"
                      aria-label={`${totalSolved} of ${data.questionsTotal} LeetCode problems solved`}
                    >
                      <circle
                        cx="78"
                        cy="78"
                        r={ringRadius}
                        fill="none"
                        stroke="var(--border)"
                        strokeWidth="10"
                      />
                      {ringSegments.map((seg) => (
                        <motion.circle
                          key={seg.difficulty}
                          cx="78"
                          cy="78"
                          r={ringRadius}
                          fill="none"
                          stroke={seg.color}
                          strokeWidth="10"
                          strokeLinecap="round"
                          initial={{ strokeDasharray: `0 ${ringCircumference}` }}
                          animate={{
                            strokeDasharray: `${seg.length} ${ringCircumference}`,
                          }}
                          strokeDashoffset={seg.offset}
                          transition={{
                            duration: 0.9,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      ))}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-display text-3xl font-bold tracking-tight text-foreground tabular-nums">
                        {formatNumber(totalSolved)}
                      </span>
                      <span className="font-mono text-[10px] text-subtle tabular-nums">
                        / {formatNumber(data.questionsTotal)}
                      </span>
                      <span className="mt-0.5 font-mono text-[10px] font-medium text-muted uppercase">
                        Solved
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5 sm:mt-0">
                    <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                      Completion Mix
                    </p>
                    {difficultyItems.map((item) => {
                      const style = DIFFICULTY_STYLES[item.difficulty];
                      return (
                        <div
                          key={item.difficulty}
                          className="flex items-center justify-between gap-5 text-xs"
                        >
                          <span className="inline-flex items-center gap-2 text-muted">
                            <span
                              className={`h-2 w-2 rounded-full ${style.dot}`}
                              aria-hidden="true"
                            />
                            {item.difficulty}
                          </span>
                          <span className="font-mono font-medium text-foreground tabular-nums">
                            {item.solved}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </SpotlightCard>

                {/* Difficulty breakdown bars */}
                <SpotlightCard className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                      Difficulty Progress
                    </p>
                    <Code2 className="h-4 w-4 text-subtle" aria-hidden="true" />
                  </div>
                  <div className="space-y-4">
                    {difficultyItems.map((item, idx) => {
                      const style = DIFFICULTY_STYLES[item.difficulty];
                      const pct =
                        item.total > 0
                          ? Math.min(100, (item.solved / item.total) * 100)
                          : 0;
                      return (
                        <div key={item.difficulty}>
                          <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs">
                            <span className={`font-medium ${style.text}`}>
                              {item.difficulty}
                            </span>
                            <span className="font-mono text-[11px] text-muted tabular-nums">
                              <strong className="font-semibold text-foreground">
                                {item.solved}
                              </strong>{" "}
                              / {item.total} ({pct.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-elevated">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{
                                duration: 0.75,
                                delay: idx * 0.08,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={`h-full rounded-full ${style.bar}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </SpotlightCard>

                {/* Telemetry KPI column */}
                <div className="grid grid-cols-2 gap-4 lg:col-span-3 lg:grid-cols-1">
                  <SpotlightCard className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                        Global Rank
                      </span>
                      <Trophy
                        className="h-3.5 w-3.5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground tabular-nums">
                      {data.ranking ? `#${formatNumber(data.ranking)}` : "—"}
                    </p>
                  </SpotlightCard>

                  <SpotlightCard className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                        Streak / Active
                      </span>
                      <Flame
                        className="h-3.5 w-3.5 text-orange-500"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground tabular-nums">
                      {data.streak}d{" "}
                      <span className="font-mono text-xs font-normal text-subtle">
                        · {data.totalActiveDays} active
                      </span>
                    </p>
                  </SpotlightCard>
                </div>
              </div>

              {/* Activity heatmap */}
              <SpotlightCard className="p-6 sm:p-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Activity
                      className="h-4 w-4 text-emerald-500"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-sm font-semibold tracking-tight text-foreground">
                      Submission Activity (Last 20 Weeks)
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-subtle">
                    <span>Less</span>
                    <span className="h-2.5 w-2.5 rounded-[2px] border border-border/60 bg-surface-elevated" />
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-500/30" />
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-500/55" />
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-500/80" />
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-500" />
                    <span>More</span>
                  </div>
                </div>

                <div className="overflow-x-auto pb-1">
                  <div className="inline-flex gap-1.5">
                    {heatmapWeeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-1.5">
                        {week.map((day) => (
                          <div
                            key={day.key}
                            title={
                              day.count < 0
                                ? ""
                                : `${day.label}: ${day.count} submission${day.count === 1 ? "" : "s"}`
                            }
                            className={`h-3 w-3 rounded-[3px] transition-transform duration-150 hover:scale-125 sm:h-3.5 sm:w-3.5 ${getHeatCellClass(day.count)}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>

              {/* Recent Accepted Submissions */}
              <SpotlightCard className="overflow-hidden">
                <div className="flex items-center justify-between border-b border-border px-6 py-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-500"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-sm font-semibold tracking-tight text-foreground">
                      Recent Accepted Submissions
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    Live Feed
                  </span>
                </div>

                {data.recentSubmissions.length === 0 ? (
                  <p className="px-6 py-6 text-sm text-muted">
                    No recent public accepted submissions found yet.
                  </p>
                ) : (
                  <ul className="divide-y divide-border">
                    {data.recentSubmissions.map((sub) => (
                      <li key={sub.id}>
                        <a
                          href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col justify-between gap-2 px-6 py-3.5 transition-colors hover:bg-surface-elevated sm:flex-row sm:items-center"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-emerald-500"
                              aria-hidden="true"
                            />
                            <span className="truncate text-sm font-medium text-foreground">
                              {sub.title}
                            </span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 text-subtle"
                              aria-hidden="true"
                            />
                          </div>
                          <div className="flex shrink-0 items-center gap-2.5 font-mono text-[11px]">
                            <span className="rounded-md border border-border bg-panel px-2 py-0.5 text-foreground uppercase">
                              {sub.lang}
                            </span>
                            <span className="w-16 text-right text-subtle tabular-nums">
                              {formatRelativeTime(sub.timestamp)}
                            </span>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </SpotlightCard>
            </div>
          </motion.div>
        )}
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
