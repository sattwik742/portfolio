"use client";

import { useId } from "react";
import { motion } from "framer-motion";

const BEAM_PATHS = [
  "M-120 120C140 160 320 380 620 420C920 460 1120 260 1480 280",
  "M-80 240C200 220 380 490 710 470C1020 450 1190 170 1520 210",
  "M-160 360C180 310 420 560 780 510C1110 465 1260 280 1560 340",
  "M-100 40C240 120 460 310 820 320C1140 330 1290 110 1540 150",
];

/** Aceternity-inspired animated SVG background beams */
export function BackgroundBeams({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="none"
        className="h-full w-full opacity-90"
      >
        <defs>
          {BEAM_PATHS.map((_, idx) => (
            <motion.linearGradient
              key={`grad-${idx}`}
              id={`${uid}-beam-${idx}`}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: "-20%", x2: "0%", y1: "0%", y2: "0%" }}
              animate={{
                x1: ["-20%", "110%"],
                x2: ["5%", "135%"],
              }}
              transition={{
                duration: 7 + idx * 1.8,
                delay: idx * 1.2,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
            >
              <stop offset="0%" stopColor="var(--beam-stroke)" stopOpacity="0" />
              <stop
                offset="45%"
                stopColor="var(--accent-soft)"
                stopOpacity="0.45"
              />
              <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.18" />
              <stop
                offset="100%"
                stopColor="var(--beam-stroke)"
                stopOpacity="0"
              />
            </motion.linearGradient>
          ))}
        </defs>

        {/* Static hairline base curves */}
        {BEAM_PATHS.map((d, idx) => (
          <path
            key={`base-${idx}`}
            d={d}
            stroke="var(--grid-line)"
            strokeWidth="1"
          />
        ))}

        {/* Luminous traveling beams */}
        {BEAM_PATHS.map((d, idx) => (
          <path
            key={`beam-${idx}`}
            d={d}
            stroke={`url(#${uid}-beam-${idx})`}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}
