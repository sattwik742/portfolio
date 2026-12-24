import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  htmlUrl: string;
  homepage: string | null;
  topics: string[];
  pushedAt: string;
  isFork: boolean;
}

export interface GitHubProfileData {
  username: string;
  name: string;
  bio: string | null;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  totalForks: number;
  languages: { name: string; count: number }[];
  repos: GitHubRepoItem[];
  fetchedAt: string;
}

interface RawGitHubUser {
  login: string;
  name?: string | null;
  bio?: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description?: string | null;
  language?: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage?: string | null;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
  private: boolean;
}

function extractGitHubUsername(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/github\.com\/([^/?#]+)/i);
  return (match?.[1] ?? trimmed).replace(/^@/, "").trim();
}

export async function GET() {
  const username = extractGitHubUsername(
    process.env.GITHUB_USERNAME || PROFILE.githubUrl || "sattwik742"
  );

  if (!/^[a-zA-Z0-9-]{1,39}$/.test(username)) {
    return NextResponse.json(
      {
        ok: false,
        username,
        profileUrl: PROFILE.githubUrl,
        error: "Invalid GitHub username configured.",
      },
      { status: 400 }
    );
  }

  const profileUrl = `https://github.com/${username}`;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "SattwikPortfolio/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        signal: controller.signal,
        cache: "no-store",
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=pushed&per_page=18&type=owner`,
        {
          headers,
          signal: controller.signal,
          cache: "no-store",
        }
      ),
    ]).finally(() => clearTimeout(timeout));

    if (userRes.status === 404) {
      return NextResponse.json(
        {
          ok: false,
          username,
          profileUrl,
          error: `GitHub user "${username}" was not found.`,
        },
        { status: 404 }
      );
    }

    if (userRes.status === 403 || reposRes.status === 403) {
      return NextResponse.json(
        {
          ok: false,
          username,
          profileUrl,
          error:
            "GitHub API rate limit reached. Add GITHUB_TOKEN in env vars for higher limits or try again shortly.",
        },
        { status: 429 }
      );
    }

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          username,
          profileUrl,
          error: `GitHub API returned an error (HTTP ${userRes.ok ? reposRes.status : userRes.status}).`,
        },
        { status: 502 }
      );
    }

    const user = (await userRes.json()) as RawGitHubUser;
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    const repos: GitHubRepoItem[] = rawRepos
      .filter((r) => !r.private)
      .sort(
        (a, b) =>
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
      )
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description?.trim() || null,
        language: r.language || null,
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        htmlUrl: r.html_url,
        homepage:
          r.homepage && r.homepage.trim().startsWith("http")
            ? r.homepage.trim()
            : null,
        topics: Array.isArray(r.topics) ? r.topics.slice(0, 4) : [],
        pushedAt: r.pushed_at,
        isFork: Boolean(r.fork),
      }));

    const totalStars = repos.reduce((sum, r) => sum + r.stars, 0);
    const totalForks = repos.reduce((sum, r) => sum + r.forks, 0);

    const langCounts = new Map<string, number>();
    for (const r of repos) {
      if (r.language) {
        langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
      }
    }
    const languages = [...langCounts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    const payload: GitHubProfileData = {
      username: user.login,
      name: user.name || user.login,
      bio: user.bio?.trim() || null,
      profileUrl: user.html_url || profileUrl,
      publicRepos: user.public_repos ?? repos.length,
      followers: user.followers ?? 0,
      following: user.following ?? 0,
      totalStars,
      totalForks,
      languages,
      repos,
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
          ? "Request to GitHub timed out. Please retry."
          : "Unable to connect to GitHub right now.",
      },
      { status: 502 }
    );
  }
}
