"use client";

import type { ComponentType, MouseEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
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
      className="relative border-b border-border bg-background-alt py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30 grid-mask-radial"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="02"
            eyebrow="Skills"
            title="Technical stack & CS fundamentals"
            description="Languages, relational data tooling, analytics workflows, and core computer science subjects."
          />
          <Link
            href="/dashboard"
            className="mb-12 inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-success"
              aria-hidden="true"
            />
            <span>Live Coding Dashboard</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Hairline 1px-border bento grid with per-cell spotlight */}
        <Reveal>
          <div className="card-rim card-shadow overflow-hidden rounded-2xl border border-border bg-border">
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
                        <div className="inset-highlight flex h-10 w-10 items-center justify-center rounded-xl border border-border-strong/60 bg-panel text-foreground transition-colors group-hover:border-border-strong">
                          <Icon className="h-4 w-4" aria-hidden={true} />
                        </div>
                        <span className="font-mono text-[11px] text-subtle tabular-nums">
                          {String(idx + 1).padStart(2, "0")} /{" "}
                          {String(category.skills.length).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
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
                            className="inline-flex items-center rounded-lg border border-border bg-panel px-3 py-1.5 font-mono text-xs text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-elevated"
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
