"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  BookMarked,
  Clock,
  ExternalLink,
  GitFork,
  RefreshCw,
  Star,
} from "lucide-react";
import type { GitHubProfileData } from "@/app/api/github/route";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon } from "./Icons";
import { SpotlightCard } from "./MotionPrimitives";

interface ApiResponse {
  ok: boolean;
  data?: GitHubProfileData;
  username?: string;
  profileUrl?: string;
  error?: string;
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Java: "#b07219",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SQL: "#e38c00",
  C: "#555555",
  "C++": "#f34b7d",
};

function formatRelativeDate(iso: string): string {
  const ts = new Date(iso).getTime();
  if (!Number.isFinite(ts)) return "Recently";
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return "Just now";
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const days = Math.floor(hr / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function GitHubShowcase({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [data, setData] = useState<GitHubProfileData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedLang, setSelectedLang] = useState<string>("All");

  const refresh = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      const res = await fetch("/api/github", { cache: "no-store" });
      const json = (await res.json()) as ApiResponse;
      if (!res.ok || !json.ok || !json.data) {
        setData(null);
        setError(json.error || "Unable to load GitHub repositories.");
        return;
      }
      setData(json.data);
    } catch {
      setData(null);
      setError("Network error while reaching the GitHub API route.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchInitial() {
      try {
        const res = await fetch("/api/github", { cache: "no-store" });
        const json = (await res.json()) as ApiResponse;
        if (cancelled) return;
        if (!res.ok || !json.ok || !json.data) {
          setData(null);
          setError(json.error || "Unable to load GitHub repositories.");
          return;
        }
        setData(json.data);
      } catch {
        if (!cancelled) {
          setData(null);
          setError("Network error while reaching the GitHub API route.");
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

  const filterOptions = useMemo(() => {
    if (!data) return ["All"];
    return ["All", ...data.languages.map((l) => l.name)];
  }, [data]);

  const filteredRepos = useMemo(() => {
    const repos = data?.repos ?? [];
    if (selectedLang === "All") return repos;
    return repos.filter((r) => r.language === selectedLang);
  }, [data, selectedLang]);

  return (
    <div className={standalone ? "space-y-6" : "mt-12 space-y-5"}>
      {/* Sub-header row */}
      <div
        className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
          standalone ? "" : "border-t border-border pt-10"
        }`}
      >
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3 pl-1 font-mono text-[11px] tracking-wider text-muted uppercase">
            <span className="inline-flex h-5 min-w-6 items-center justify-center rounded-full border border-border-strong bg-surface-elevated px-1.5 text-[10px] font-medium text-foreground tabular-nums">
              02
            </span>
            <GitHubIcon className="h-3 w-3 text-foreground" />
            <span>GitHub · Live</span>
          </div>
          <h2 className="font-display text-display-gradient text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Open-source &amp; repositories
          </h2>
          <p className="mt-2 text-sm text-muted sm:text-[15px]">
            {data?.bio ??
              "Public repositories synced directly from GitHub, sorted by latest activity."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void refresh()}
            disabled={loading || refreshing}
            aria-label="Refresh GitHub repositories"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-mono text-[11px] text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-60"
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
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground px-3.5 font-display text-[11px] font-semibold tracking-wide text-background transition-opacity hover:opacity-90"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>@{data?.username ?? "sattwik742"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-4" aria-busy="true">
          <div className="h-20 animate-pulse rounded-xl border border-border bg-surface" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-2xl border border-border bg-surface"
              />
            ))}
          </div>
        </div>
      )}

      {/* Honest error fallback */}
      {!loading && error && (
        <SpotlightCard className="p-7 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm font-medium text-foreground">
            Could not load live GitHub repositories
          </p>
          <p className="mt-1 text-xs text-muted">{error}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => void refresh()}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-foreground px-3.5 text-xs font-medium text-background transition-opacity hover:opacity-90"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-elevated"
            >
              <span>Open GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </SpotlightCard>
      )}

      {/* Live GitHub Stats + Filter + Repos Grid */}
      {!loading && !error && data && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5"
        >
          {/* Compact 4-stat telemetry strip */}
          <div className="card-rim overflow-hidden rounded-xl border border-border bg-border">
            <div className="grid grid-cols-2 gap-px sm:grid-cols-4">
              {[
                { label: "Public Repos", value: data.publicRepos },
                { label: "Total Stars", value: data.totalStars },
                { label: "Followers", value: data.followers },
                { label: "Following", value: data.following },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-surface px-5 py-4 transition-colors hover:bg-surface-elevated"
                >
                  <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground tabular-nums">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Language filter pills */}
          {filterOptions.length > 1 && (
            <div
              role="tablist"
              aria-label="Filter GitHub repositories by language"
              className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-border bg-surface p-1"
            >
              {filterOptions.map((lang) => {
                const isActive = selectedLang === lang;
                const count =
                  lang === "All"
                    ? data.repos.length
                    : data.repos.filter((r) => r.language === lang).length;

                return (
                  <button
                    key={lang}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedLang(lang)}
                    className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="github-lang-filter"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="inset-highlight absolute inset-0 rounded-full border border-border-strong bg-surface-elevated"
                      />
                    )}
                    {lang !== "All" && (
                      <span
                        aria-hidden="true"
                        style={{
                          backgroundColor: LANG_COLORS[lang] ?? "#71717a",
                        }}
                        className="relative z-10 h-2 w-2 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{lang}</span>
                    <span className="relative z-10 font-mono text-[10px] text-subtle tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Repository card grid */}
          <motion.div
            layout
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredRepos.map((repo) => (
                <motion.div
                  key={repo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                >
                  <SpotlightCard className="flex h-full flex-col p-5">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <BookMarked
                              className="h-4 w-4 shrink-0 text-subtle"
                              aria-hidden="true"
                            />
                            <a
                              href={repo.htmlUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="truncate font-display text-[15px] font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
                            >
                              {repo.name}
                            </a>
                          </div>
                          {repo.homepage && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-success/35 bg-success/10 px-2 py-0.5 font-mono text-[10px] font-medium text-success">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-success"
                                aria-hidden="true"
                              />
                              Live
                            </span>
                          )}
                        </div>

                        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted">
                          {repo.description ||
                            "Public GitHub repository showcasing ongoing coursework, code practice, or tooling setup."}
                        </p>

                        {repo.topics.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-1.5">
                            {repo.topics.map((topic) => (
                              <li
                                key={topic}
                                className="rounded border border-border bg-panel px-1.5 py-0.5 font-mono text-[10px] text-subtle"
                              >
                                {topic}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="mt-5 space-y-3 border-t border-border pt-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-subtle">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                aria-hidden="true"
                                style={{
                                  backgroundColor:
                                    (repo.language &&
                                      LANG_COLORS[repo.language]) ||
                                    "#71717a",
                                }}
                                className="h-2 w-2 rounded-full"
                              />
                              <span>{repo.language ?? "Mixed"}</span>
                            </span>
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Star
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              {repo.stars}
                            </span>
                            {repo.forks > 0 && (
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <GitFork
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                {repo.forks}
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 text-[10px]">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {formatRelativeDate(repo.pushedAt)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={repo.htmlUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-panel px-2.5 py-1.5 font-mono text-[11px] text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated"
                          >
                            <GitHubIcon className="h-3 w-3" />
                            <span>View Code</span>
                          </a>
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1 rounded-lg bg-foreground px-2.5 py-1.5 font-mono text-[11px] font-medium text-background transition-opacity hover:opacity-90"
                            >
                              <span>Demo</span>
                              <ExternalLink
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
