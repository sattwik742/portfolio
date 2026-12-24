import Link from "next/link";
import { ArrowUp, FolderGit2 } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { CopyButton } from "./CopyButton";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-background-alt">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Status & path badges */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted">
                <FolderGit2 className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                <span>src/app</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-success"
                  aria-hidden="true"
                />
                <span>Vercel Ready</span>
              </span>
            </div>
            <p className="text-xs text-subtle">
              &copy; 2026 {PROFILE.name}. Built with Next.js App Router,
              TypeScript &amp; Tailwind CSS.
            </p>
          </div>

          {/* Quick section links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/${item.href}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/dashboard"
                  className="font-medium text-foreground transition-colors hover:text-accent"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </nav>

          {/* Copyable email, socials & back-to-top */}
          <div className="flex flex-wrap items-center gap-2">
            <CopyButton
              value={PROFILE.email}
              label={PROFILE.email}
              copiedLabel="Copied email"
              className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-muted hover:border-border-strong hover:text-foreground"
            />
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="#about"
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Monumental subtle architectural footer wordmark */}
        <div
          aria-hidden="true"
          className="mt-12 select-none border-t border-border/60 pt-8 text-center"
        >
          <p className="footer-wordmark font-display text-[clamp(2rem,7.5vw,5.75rem)] font-bold leading-none tracking-[-0.04em]">
            SATTWIK.DEV
          </p>
        </div>
      </div>
    </footer>
  );
}
