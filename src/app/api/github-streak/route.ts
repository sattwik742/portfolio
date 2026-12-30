import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface StreakRange {
  days: number;
  start: string | null;
  end: string | null;
}

export interface GitHubStreakData {
  username: string;
  profileUrl: string;
  totalContributions: number;
  activeDays: number;
  currentStreak: StreakRange;
  longestStreak: StreakRange;
  bestDay: { date: string; count: number } | null;
  contributions: ContributionDay[];
  fetchedAt: string;
}

interface JogruberResponse {
  total?: Record<string, number>;
  contributions?: { date: string; count: number; level: number }[];
}

function extractUsername(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/github\.com\/([^/?#]+)/i);
  return (match?.[1] ?? trimmed).replace(/^@/, "").trim();
}

function computeStreaks(days: ContributionDay[]): {
  currentStreak: StreakRange;
  longestStreak: StreakRange;
  bestDay: { date: string; count: number } | null;
  activeDays: number;
} {
  let activeDays = 0;
  let bestDay: { date: string; count: number } | null = null;

  let longestDays = 0;
  let longestStart: string | null = null;
  let longestEnd: string | null = null;

  let runDays = 0;
  let runStart: string | null = null;

  for (const day of days) {
    if (day.count > 0) {
      activeDays += 1;
      if (!bestDay || day.count > bestDay.count) {
        bestDay = { date: day.date, count: day.count };
      }

      if (runDays === 0) {
        runStart = day.date;
      }
      runDays += 1;

      if (runDays > longestDays) {
        longestDays = runDays;
        longestStart = runStart;
        longestEnd = day.date;
      }
    } else {
      runDays = 0;
      runStart = null;
    }
  }

  // Current streak: allow today to have 0 contributions if yesterday is active
  let currentDays = 0;
  let currentEnd: string | null = null;
  let currentStart: string | null = null;

  let endIdx = days.length - 1;
  while (endIdx >= 0 && days[endIdx]?.count === 0) {
    // Allow skipping only today (last index) if today has no commits yet
    if (endIdx === days.length - 1) {
      endIdx -= 1;
      break;
    }
    break;
  }

  if (endIdx >= 0 && (days[endIdx]?.count ?? 0) > 0) {
    currentEnd = days[endIdx].date;
    let i = endIdx;
    while (i >= 0 && (days[i]?.count ?? 0) > 0) {
      currentDays += 1;
      currentStart = days[i].date;
      i -= 1;
    }
  }

  return {
    currentStreak: { days: currentDays, start: currentStart, end: currentEnd },
    longestStreak: { days: longestDays, start: longestStart, end: longestEnd },
    bestDay,
    activeDays,
  };
}

export async function GET() {
  const username = extractUsername(
    process.env.GITHUB_USERNAME || PROFILE.githubUrl || "sattwik742"
  );

  if (!/^[a-zA-Z0-9-]{1,39}$/.test(username)) {
    return NextResponse.json(
      { ok: false, error: "Invalid GitHub username configured." },
      { status: 400 }
    );
  }

  const profileUrl = `https://github.com/${username}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      {
        headers: { Accept: "application/json" },
        signal: controller.signal,
        cache: "no-store",
      }
    ).finally(() => clearTimeout(timeout));

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          username,
          profileUrl,
          error: `Contribution service returned HTTP ${res.status}.`,
        },
        { status: 502 }
      );
    }

    const json = (await res.json()) as JogruberResponse;
    const rawDays = Array.isArray(json.contributions) ? json.contributions : [];

    // Filter out future dates beyond today (UTC)
    const todayIso = new Date().toISOString().slice(0, 10);
    const contributions: ContributionDay[] = rawDays
      .filter((d) => d.date && d.date <= todayIso)
      .map((d) => ({
        date: d.date,
        count: Math.max(0, Number(d.count) || 0),
        level: Math.min(4, Math.max(0, Number(d.level) || 0)) as
          | 0
          | 1
          | 2
          | 3
          | 4,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const totalContributions =
      typeof json.total?.lastYear === "number"
        ? json.total.lastYear
        : contributions.reduce((sum, d) => sum + d.count, 0);

    const { currentStreak, longestStreak, bestDay, activeDays } =
      computeStreaks(contributions);

    const data: GitHubStreakData = {
      username,
      profileUrl,
      totalContributions,
      activeDays,
      currentStreak,
      longestStreak,
      bestDay,
      contributions,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(
      { ok: true, data },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        ok: false,
        username,
        profileUrl,
        error: isAbort
          ? "Request for GitHub streak timed out. Please retry."
          : "Unable to load GitHub contribution streak right now.",
      },
      { status: 502 }
    );
  }
}
