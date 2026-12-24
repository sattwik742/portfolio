"use client";

interface MeteorSpec {
  left: string;
  top: string;
  delay: string;
  duration: string;
  width: string;
}

// Deterministic specs so SSR / Cache Components prerender cleanly
const METEOR_SPECS: MeteorSpec[] = [
  { left: "18%", top: "-6%", delay: "0s", duration: "5.2s", width: "68px" },
  { left: "42%", top: "-8%", delay: "1.4s", duration: "6.1s", width: "54px" },
  { left: "66%", top: "-5%", delay: "2.6s", duration: "4.8s", width: "76px" },
  { left: "84%", top: "-10%", delay: "0.7s", duration: "6.6s", width: "60px" },
  { left: "54%", top: "-4%", delay: "3.5s", duration: "5.6s", width: "48px" },
  { left: "92%", top: "18%", delay: "2.1s", duration: "5.9s", width: "56px" },
  { left: "28%", top: "-7%", delay: "4.2s", duration: "6.4s", width: "64px" },
];

/** Aceternity-inspired subtle falling meteor streaks */
export function Meteors({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {METEOR_SPECS.map((m, idx) => (
        <span
          key={idx}
          style={{
            left: m.left,
            top: m.top,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
          className="animate-meteor absolute h-[2px] w-[2px] rotate-[215deg] rounded-full opacity-0"
        >
          <span
            style={{
              width: m.width,
              background:
                "linear-gradient(90deg, var(--meteor-color), transparent)",
            }}
            className="absolute top-1/2 left-0 h-px -translate-y-1/2"
          />
        </span>
      ))}
    </div>
  );
}
