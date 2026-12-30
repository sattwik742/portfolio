"use client";

import { GitHubContributionStreak } from "@/components/contributions/GitHubContributionStreak";
import { LeetCodeContributions } from "@/components/contributions/LeetCodeContributions";
import {
  BlueprintCrosshair,
  SectionHeader,
} from "@/components/ui/MotionPrimitives";

export function ContributionsSection() {
  return (
    <section
      id="contributions"
      className="relative border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Live Analytics"
          title="GitHub & LeetCode Contributions"
          description="Real-time coding streaks, active days, and contribution heatmaps synced directly from GitHub and LeetCode."
        />

        <GitHubContributionStreak />

        <div className="my-12 h-px w-full bg-border" aria-hidden="true" />

        <LeetCodeContributions />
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
