"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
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
  }, []);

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
    <header className="sticky top-0 z-50 border-b border-border/80 bg-black/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand avatar + wordmark */}
        <a
          href="#about"
          onClick={() => setActiveId("about")}
          className="group flex items-center gap-2.5 rounded-full focus-visible:outline-none"
          aria-label={`${PROFILE.name} — back to top`}
        >
          <span className="relative flex h-8 w-8 overflow-hidden rounded-full border border-border-strong bg-surface-elevated ring-1 ring-white/5 transition-transform duration-300 group-hover:scale-105">
            <Image
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              width={32}
              height={32}
              className="h-full w-full object-cover object-top"
              priority
            />
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-foreground sm:inline">
            Sattwik<span className="text-subtle">.dev</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-0.5 rounded-full border border-border bg-surface/90 p-1 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setActiveId(item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full border border-border-strong bg-surface-elevated shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Social actions + subtle CTA + mobile trigger */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-foreground"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-foreground"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href="#contact"
            className="hidden h-8 items-center rounded-full bg-foreground px-3.5 text-xs font-medium text-background transition-colors hover:bg-white lg:inline-flex"
          >
            Hire Me
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-border-strong md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Razor-thin scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none h-px origin-left bg-gradient-to-r from-border-strong via-foreground to-accent-soft opacity-75"
      />

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-black/95 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4">
              <div className="mb-3 flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
                <span className="relative h-10 w-10 overflow-hidden rounded-full border border-border-strong">
                  <Image
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    width={40}
                    height={40}
                    className="h-full w-full object-cover object-top"
                  />
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-[11px] text-subtle">
                    MCA · KIIT · Kolkata
                  </p>
                </div>
              </div>
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveId(item.id);
                          setMobileOpen(false);
                        }}
                        aria-current={isActive ? "true" : undefined}
                        className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "border-border-strong bg-surface-elevated text-foreground"
                            : "border-transparent text-muted hover:bg-surface hover:text-foreground"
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
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
