"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("about");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  useEffect(() => {
    if (!isHome) return;

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }

    if (mobileOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        {/* Floating glassmorphic navigation capsule */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundColor: "var(--nav-bg)",
            boxShadow: "var(--nav-shadow)",
          }}
          className="pointer-events-auto relative overflow-hidden rounded-full border border-border/90 backdrop-blur-2xl backdrop-saturate-150 transition-[border-color,background-color] duration-300 hover:border-border-strong/90"
        >
          <div className="flex h-14 items-center justify-between gap-3 px-3 sm:px-4">
            {/* Upgraded uppercase brand mark: emblem + SATTWIK. */}
            <a
              href={resolveHref("#about")}
              onClick={() => isHome && setActiveId("about")}
              aria-label={`${PROFILE.name} — back to top`}
              className="group flex shrink-0 items-center gap-2.5 rounded-full pr-1 focus-visible:outline-none"
            >
              <motion.span
                whileHover={{ rotate: -6, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 450, damping: 24 }}
                className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-foreground font-display text-[11px] font-bold tracking-[0.04em] text-background shadow-sm"
              >
                <span className="relative z-10">{PROFILE.initials}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-white/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </motion.span>
              <span className="font-display text-[15px] font-bold tracking-[0.14em] text-foreground uppercase transition-all duration-300 group-hover:tracking-[0.18em]">
                SATTWIK
                <span className="inline-block text-accent transition-transform duration-300 group-hover:scale-125">
                  .
                </span>
              </span>
            </a>

            {/* Desktop navigation with sliding hover + active pills */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:block"
              onMouseLeave={() => setHoveredId(null)}
            >
              <ul className="flex items-center gap-0.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = isHome && activeId === item.id;
                  const isHovered = hoveredId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={resolveHref(item.href)}
                        onClick={() => isHome && setActiveId(item.id)}
                        onMouseEnter={() => setHoveredId(item.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`relative inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                          isActive || isHovered
                            ? "text-foreground"
                            : "text-muted"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-nav-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="inset-highlight absolute inset-0 rounded-full border border-border-strong bg-surface-elevated"
                          />
                        )}

                        {isHovered && !isActive && (
                          <motion.span
                            layoutId="hover-nav-pill"
                            transition={{
                              type: "spring",
                              stiffness: 460,
                              damping: 34,
                            }}
                            className="absolute inset-0 rounded-full bg-surface-elevated/75"
                          />
                        )}

                        <span className="relative z-10 transition-transform duration-200 hover:-translate-y-px">
                          {item.label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Theme toggle, social icons, Download Resume & mobile trigger */}
            <div className="flex shrink-0 items-center gap-1.5">
              <div className="transition-transform duration-200 hover:-translate-y-0.5 active:scale-95">
                <ThemeToggle />
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/80 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-elevated hover:text-foreground active:scale-95"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/80 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-elevated hover:text-foreground active:scale-95"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="Sattwik_Sinha_Mahapatra_Resume.pdf"
                className="btn-sheen hidden h-8 shrink-0 items-center gap-1.5 rounded-full bg-foreground px-3.5 font-display text-[11px] font-semibold tracking-[0.04em] whitespace-nowrap text-background transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 active:scale-95 lg:inline-flex"
              >
                <Download className="h-3 w-3" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={
                  mobileOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/80 text-foreground transition-all duration-200 hover:border-border-strong active:scale-95 md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Floating mobile navigation drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: "var(--nav-bg)",
                boxShadow: "var(--nav-shadow)",
              }}
              className="pointer-events-auto mt-2 overflow-hidden rounded-2xl border border-border/90 backdrop-blur-2xl backdrop-saturate-150 md:hidden"
            >
              <nav aria-label="Mobile navigation" className="p-3">
                <div className="mb-2.5 flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-surface/75 p-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground font-display text-[11px] font-bold tracking-[0.04em] text-background">
                      {PROFILE.initials}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold tracking-[0.08em] text-foreground uppercase">
                        SATTWIK<span className="text-accent">.</span>
                      </p>
                      <p className="font-mono text-[11px] text-subtle">
                        MCA · KIIT · Kolkata
                      </p>
                    </div>
                  </div>
                </div>
                <ul className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = isHome && activeId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={resolveHref(item.href)}
                          onClick={() => {
                            if (isHome) setActiveId(item.id);
                            setMobileOpen(false);
                          }}
                          aria-current={isActive ? "true" : undefined}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                            isActive
                              ? "border-border-strong bg-surface-elevated text-foreground"
                              : "border-transparent text-muted hover:translate-x-0.5 hover:bg-surface-elevated/60 hover:text-foreground"
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="font-mono text-[11px] text-subtle">
                            #{item.id}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <a
                  href={PROFILE.resumeUrl}
                  download="Sattwik_Sinha_Mahapatra_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2.5 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-foreground font-display text-xs font-semibold tracking-[0.04em] text-background transition-opacity hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
