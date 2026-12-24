"use client";

import type { ComponentType, MouseEvent } from "react";
import {
  BarChart3,
  Code2,
  Cpu,
  Database,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import {
  BlueprintCrosshair,
  Reveal,
  SectionHeader,
} from "./MotionPrimitives";

const ICON_MAP: Record<
  SkillCategory["iconName"],
  ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  code: Code2,
  database: Database,
  barChart: BarChart3,
  wrench: Wrench,
  server: Server,
  cpu: Cpu,
};

function handleCellMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-b border-border bg-[#040404] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30 grid-mask-radial"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Skills"
          title="Technical stack & CS fundamentals"
          description="Languages, relational data tooling, analytics workflows, and core computer science subjects."
        />

        {/* Hairline 1px-border bento grid with per-cell spotlight */}
        <Reveal>
          <div className="card-rim overflow-hidden rounded-2xl border border-border bg-border shadow-[0_16px_60px_-24px_rgba(0,0,0,0.9)]">
            <div className="grid gap-px md:grid-cols-2 lg:grid-cols-3">
              {SKILL_CATEGORIES.map((category, idx) => {
                const Icon = ICON_MAP[category.iconName];
                const isWide = category.id === "core";

                return (
                  <article
                    key={category.id}
                    onMouseMove={handleCellMove}
                    className={`spotlight-card group relative flex flex-col bg-surface p-6 transition-colors duration-300 hover:bg-surface-elevated sm:p-7 ${
                      isWide ? "md:col-span-2 lg:col-span-3" : ""
                    }`}
                  >
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-strong/60 bg-black text-foreground shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset] transition-colors group-hover:border-border-strong">
                          <Icon className="h-4 w-4" aria-hidden={true} />
                        </div>
                        <span className="font-mono text-[11px] text-subtle tabular-nums">
                          {String(idx + 1).padStart(2, "0")} /{" "}
                          {String(category.skills.length).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-subtle">
                        {category.description}
                      </p>

                      <ul
                        className={`mt-6 flex flex-wrap gap-2 ${
                          isWide ? "max-w-4xl" : ""
                        }`}
                      >
                        {category.skills.map((skill) => (
                          <li
                            key={skill}
                            className="inline-flex items-center rounded-lg border border-border bg-black/85 px-3 py-1.5 font-mono text-xs text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-elevated"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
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
