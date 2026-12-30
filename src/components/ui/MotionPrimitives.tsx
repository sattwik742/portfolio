"use client";

import type { MouseEvent, ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 16,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  rim?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  rim = true,
}: SpotlightCardProps) {
  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--spot-x", `${x}px`);
    e.currentTarget.style.setProperty("--spot-y", `${y}px`);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${rim ? "card-rim" : ""} group relative rounded-2xl border border-border bg-surface/95 transition-all duration-300 hover:border-border-strong ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 py-1 pr-3 pl-1 font-mono text-[11px] tracking-wider text-muted uppercase">
        <span className="inline-flex h-5 min-w-6 items-center justify-center rounded-full border border-border-strong bg-surface-elevated px-1.5 text-[10px] font-medium text-foreground tabular-nums">
          {index}
        </span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-display-gradient text-3xl font-semibold tracking-[-0.03em] sm:text-4xl sm:leading-[1.12]">
        {title}
      </h2>
      <p className="mt-3.5 text-[15px] leading-relaxed text-muted sm:text-base">
        {description}
      </p>
    </Reveal>
  );
}

/** Subtle architectural blueprint crosshair ticks positioned on section borders */
export function BlueprintCrosshair({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 11 11"
      className={`pointer-events-none h-[11px] w-[11px] text-border-strong ${className}`}
      fill="none"
    >
      <path d="M5.5 0V11M0 5.5H11" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
