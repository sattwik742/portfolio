"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import {
  BlueprintCrosshair,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "./MotionPrimitives";

export function Education() {
  return (
    <section
      id="education"
      className="relative border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Education"
          title="Academic foundation"
          description="Structured progression across computer applications, core engineering fundamentals, and quantitative problem solving."
        />

        <div className="relative">
          {/* Vertical hairline timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[15px] hidden w-px bg-gradient-to-b from-border-strong via-border to-transparent sm:block"
          />

          <div className="space-y-4">
            {EDUCATION.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="relative sm:pl-12">
                  {/* Timeline node */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-6 left-[9px] hidden h-3.5 w-3.5 items-center justify-center rounded-full border sm:flex ${
                      item.status === "Ongoing"
                        ? "border-accent-soft bg-background shadow-[0_0_12px_rgba(96,165,250,0.45)]"
                        : "border-border-strong bg-surface-elevated"
                    }`}
                  >
                    {item.status === "Ongoing" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
                    )}
                  </div>

                  <SpotlightCard className="p-5 sm:p-7">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle tabular-nums">
                            <GraduationCap
                              className="h-3.5 w-3.5 text-muted"
                              aria-hidden="true"
                            />
                            {item.period}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide uppercase ${
                              item.status === "Ongoing"
                                ? "border-accent/40 bg-accent/10 text-accent-soft"
                                : "border-border bg-surface-elevated text-muted"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                          {item.institution}
                        </p>

                        {item.highlight && (
                          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-subtle">
                            {item.highlight}
                          </p>
                        )}
                      </div>

                      {/* Right-aligned tabular metric + animated progress bar */}
                      <div className="shrink-0 sm:w-44 sm:text-right">
                        <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                          {item.scoreLabel}
                        </p>
                        <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-foreground tabular-nums sm:text-3xl">
                          {item.scoreValue}
                        </p>
                        <div
                          className="mt-3 h-1 w-full overflow-hidden rounded-full bg-surface-elevated sm:ml-auto"
                          aria-hidden="true"
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.scorePercent}%` }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{
                              duration: 0.8,
                              delay: 0.1 + idx * 0.06,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`h-full rounded-full ${
                              item.status === "Ongoing"
                                ? "bg-gradient-to-r from-accent to-foreground"
                                : "bg-gradient-to-r from-subtle to-foreground"
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-0">
          <BlueprintCrosshair className="absolute -bottom-[5.5px] left-0" />
          <BlueprintCrosshair className="absolute right-0 -bottom-[5.5px]" />
        </div>
      </div>
    </section>
  );
}
