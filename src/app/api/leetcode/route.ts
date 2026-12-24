import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

export interface LeetCodeDifficultyStat {
  difficulty: "All" | "Easy" | "Medium" | "Hard";
  solved: number;
  total: number;
}

export interface LeetCodeSubmission {
  id: string;
  title: string;
  titleSlug: string;
  timestamp: number;
  lang: string;
}

export interface LeetCodeTopicStat {
  tagName: string;
  tagSlug: string;
  problemsSolved: number;
  level: "Fundamental" | "Intermediate" | "Advanced";
}

export interface LeetCodeLanguageStat {
  languageName: string;
  problemsSolved: number;
}

export interface LeetCodeDashboardData {
  username: string;
  profileUrl: string;
  ranking: number | null;
  reputation: number;
  streak: number;
  totalActiveDays: number;
  solvedTotal: number;
  questionsTotal: number;
  breakdown: LeetCodeDifficultyStat[];
  languages: LeetCodeLanguageStat[];
  topics: LeetCodeTopicStat[];
  submissionCalendar: Record<string, number>;
  recentSubmissions: LeetCodeSubmission[];
  fetchedAt: string;
}

const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";

const LEETCODE_QUERY = `
  query getUserPortfolioStats($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        ranking
        reputation
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
      tagProblemCounts {
        fundamental {
          tagName
          tagSlug
          problemsSolved
        }
        intermediate {
          tagName
          tagSlug
          problemsSolved
        }
        advanced {
          tagName
          tagSlug
          problemsSolved
        }
      }
      languageProblemCount {
        languageName
        problemsSolved
      }
    }
    recentAcSubmissionList(username: $username, limit: 6) {
      id
      title
      titleSlug
      timestamp
      lang
    }
  }
`;

interface GraphQLResponse {
  data?: {
    allQuestionsCount?: { difficulty: string; count: number }[];
    matchedUser?: {
      username: string;
      profile?: {
        ranking?: number;
        reputation?: number;
      };
      submitStatsGlobal?: {
        acSubmissionNum?: { difficulty: string; count: number }[];
      };
      userCalendar?: {
        streak?: number;
        totalActiveDays?: number;
        submissionCalendar?: string;
      };
      tagProblemCounts?: {
        fundamental?: {
          tagName?: string;
          tagSlug?: string;
          problemsSolved?: number;
        }[];
        intermediate?: {
          tagName?: string;
          tagSlug?: string;
          problemsSolved?: number;
        }[];
        advanced?: {
          tagName?: string;
          tagSlug?: string;
          problemsSolved?: number;
        }[];
      };
      languageProblemCount?: {
        languageName?: string;
        problemsSolved?: number;
      }[];
    } | null;
    recentAcSubmissionList?: {
      id?: string;
      title?: string;
      titleSlug?: string;
      timestamp?: string;
      lang?: string;
    }[];
  };
  errors?: { message?: string }[];
}

function normalizeLeetCodeUsername(raw: string): string {
  const trimmed = raw.trim();
  const urlMatch = trimmed.match(/leetcode\.com\/(?:u\/)?([^/?#]+)/i);
  return (urlMatch?.[1] ?? trimmed).replace(/^@/, "").trim();
}

export async function GET() {
  const rawUsername =
    process.env.NEXT_PUBLIC_LEETCODE_USERNAME ||
    process.env.LEETCODE_USERNAME ||
    PROFILE.leetcodeUsername;
  const username = normalizeLeetCodeUsername(rawUsername);

  if (!/^[a-zA-Z0-9_-]{1,32}$/.test(username)) {
    return NextResponse.json(
      {
        ok: false,
        username,
        profileUrl: `https://leetcode.com/u/${encodeURIComponent(username)}/`,
        error: "Invalid LeetCode username format configured.",
      },
      { status: 400 }
    );
  }

  const profileUrl = `https://leetcode.com/u/${username}/`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    const response = await fetch(LEETCODE_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "Mozilla/5.0 (compatible; PortfolioDashboard/1.0)",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username },
      }),
      signal: controller.signal,
      cache: "no-store",
    }).finally(() => clearTimeout(timeout));

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          username,
          profileUrl,
          error: `LeetCode API returned HTTP ${response.status}. Try again shortly.`,
        },
        { status: 502 }
      );
    }

    const json = (await response.json()) as GraphQLResponse;
    const matchedUser = json.data?.matchedUser;

    if (!matchedUser) {
      return NextResponse.json(
        {
          ok: false,
          username,
          profileUrl,
          error: `LeetCode profile "${username}" was not found. Update NEXT_PUBLIC_LEETCODE_USERNAME to your exact handle.`,
        },
        { status: 404 }
      );
    }

    const totalMap = new Map<string, number>();
    for (const item of json.data?.allQuestionsCount ?? []) {
      totalMap.set(item.difficulty, item.count);
    }

    const solvedMap = new Map<string, number>();
    for (const item of matchedUser.submitStatsGlobal?.acSubmissionNum ?? []) {
      solvedMap.set(item.difficulty, item.count);
    }

    const difficulties: ("All" | "Easy" | "Medium" | "Hard")[] = [
      "All",
      "Easy",
      "Medium",
      "Hard",
    ];
    const breakdown: LeetCodeDifficultyStat[] = difficulties.map((diff) => ({
      difficulty: diff,
      solved: solvedMap.get(diff) ?? 0,
      total: totalMap.get(diff) ?? 0,
    }));

    let submissionCalendar: Record<string, number> = {};
    const rawCalendar = matchedUser.userCalendar?.submissionCalendar;
    if (rawCalendar) {
      try {
        const parsed = JSON.parse(rawCalendar) as Record<string, unknown>;
        submissionCalendar = Object.fromEntries(
          Object.entries(parsed).filter(
            (entry): entry is [string, number] =>
              typeof entry[1] === "number" && Number.isFinite(entry[1])
          )
        );
      } catch {
        submissionCalendar = {};
      }
    }

    const recentSubmissions: LeetCodeSubmission[] = (
      json.data?.recentAcSubmissionList ?? []
    )
      .filter((s): s is Required<typeof s> => Boolean(s.title && s.titleSlug))
      .map((s, idx) => ({
        id: s.id || `${s.titleSlug}-${idx}`,
        title: s.title,
        titleSlug: s.titleSlug,
        timestamp: Number(s.timestamp) || 0,
        lang: s.lang || "code",
      }));

    const languages: LeetCodeLanguageStat[] = (
      matchedUser.languageProblemCount ?? []
    )
      .filter(
        (l): l is { languageName: string; problemsSolved: number } =>
          Boolean(l.languageName) && typeof l.problemsSolved === "number"
      )
      .sort((a, b) => b.problemsSolved - a.problemsSolved);

    const mapTopics = (
      items:
        | {
            tagName?: string;
            tagSlug?: string;
            problemsSolved?: number;
          }[]
        | undefined,
      level: LeetCodeTopicStat["level"]
    ): LeetCodeTopicStat[] =>
      (items ?? [])
        .filter(
          (t): t is { tagName: string; tagSlug: string; problemsSolved: number } =>
            Boolean(t.tagName && t.tagSlug) &&
            typeof t.problemsSolved === "number" &&
            t.problemsSolved > 0
        )
        .map((t) => ({
          tagName: t.tagName,
          tagSlug: t.tagSlug,
          problemsSolved: t.problemsSolved,
          level,
        }));

    const topics: LeetCodeTopicStat[] = [
      ...mapTopics(matchedUser.tagProblemCounts?.fundamental, "Fundamental"),
      ...mapTopics(matchedUser.tagProblemCounts?.intermediate, "Intermediate"),
      ...mapTopics(matchedUser.tagProblemCounts?.advanced, "Advanced"),
    ].sort((a, b) => b.problemsSolved - a.problemsSolved);

    const rankingRaw = matchedUser.profile?.ranking;
    const payload: LeetCodeDashboardData = {
      username: matchedUser.username,
      profileUrl: `https://leetcode.com/u/${matchedUser.username}/`,
      ranking:
        typeof rankingRaw === "number" && rankingRaw > 0 ? rankingRaw : null,
      reputation: matchedUser.profile?.reputation ?? 0,
      streak: matchedUser.userCalendar?.streak ?? 0,
      totalActiveDays: matchedUser.userCalendar?.totalActiveDays ?? 0,
      solvedTotal: solvedMap.get("All") ?? 0,
      questionsTotal: totalMap.get("All") ?? 0,
      breakdown,
      languages,
      topics,
      submissionCalendar,
      recentSubmissions,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(
      { ok: true, data: payload },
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
          ? "Request to LeetCode timed out. Please retry."
          : "Unable to connect to LeetCode right now.",
      },
      { status: 502 }
    );
  }
}
