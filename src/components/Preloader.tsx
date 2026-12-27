"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const SESSION_KEY = "portfolio-preloader-seen";
const DURATION_MS = 1050;

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Skip quickly if already shown this session or user prefers reduced motion
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (alreadySeen || reducedMotion) {
      const raf = window.requestAnimationFrame(() => {
        setVisible(false);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const startTime = performance.now();
    let rafId = 0;
    let closeTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / DURATION_MS);
      // Smooth ease-out cubic curve
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        try {
          window.sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // ignore storage errors
        }
        closeTimer = setTimeout(() => {
          setVisible(false);
        }, 160);
      }
    };

    document.body.style.overflow = "hidden";
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (closeTimer) clearTimeout(closeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: "-100%",
            transition: {
              duration: 0.6,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-background text-foreground"
        >
          {/* Subtle radial glow behind monogram */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle, var(--hero-accent-glow), transparent 68%)",
            }}
            className="pointer-events-none h-72 w-72 rounded-full blur-3xl"
          />

          <div className="absolute flex flex-col items-center gap-6 px-6 text-center">
            {/* Emblem + uppercase SATTWIK. wordmark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3.5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground font-display text-sm font-bold tracking-[0.06em] text-background shadow-lg">
                {PROFILE.initials}
              </span>
              <span className="font-display text-2xl font-bold tracking-[0.18em] text-foreground uppercase sm:text-3xl">
                SATTWIK
                <span className="text-accent">.</span>
              </span>
            </motion.div>

            {/* Hairline loading progress bar + tabular percentage */}
            <div className="w-56 sm:w-64">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-border">
                <motion.div
                  style={{ width: `${progress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-border-strong via-foreground to-accent"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-wider text-subtle uppercase">
                <span>Initializing</span>
                <span className="text-foreground tabular-nums">
                  {String(progress).padStart(3, "0")}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
