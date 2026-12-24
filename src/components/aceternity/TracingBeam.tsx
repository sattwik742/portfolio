"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Aceternity-inspired scroll-linked luminous tracing beam for timelines */
export function TracingBeam({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Static muted rail */}
      <div
        aria-hidden="true"
        className="absolute top-3 bottom-3 left-[15px] hidden w-px bg-border sm:block"
      />
      {/* Luminous scroll-tracing gradient rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: smoothScale }}
        className="absolute top-3 bottom-3 left-[15px] hidden w-[1.5px] origin-top rounded-full bg-gradient-to-b from-accent-soft via-accent to-foreground sm:block"
      />
      {children}
    </div>
  );
}
