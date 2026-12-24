"use client";

import type { ReactNode } from "react";

interface HoverBorderGradientProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

/** Aceternity-inspired spinning luminous gradient border shell */
export function MovingBorderShell({
  children,
  className = "",
  containerClassName = "",
}: HoverBorderGradientProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.4rem] p-[1.5px] ${containerClassName}`}
    >
      {/* Spinning conic border beam */}
      <div
        aria-hidden="true"
        className="animate-border-spin pointer-events-none absolute -inset-[65%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,var(--accent-soft)_325deg,var(--fg)_350deg,transparent_360deg)] opacity-65"
      />
      {/* Static subtle hairline backing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[1.4rem] border border-border-strong/50"
      />
      <div className={`relative z-10 rounded-[1.3rem] ${className}`}>
        {children}
      </div>
    </div>
  );
}
