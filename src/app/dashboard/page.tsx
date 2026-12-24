import type { Metadata } from "next";
import { DashboardView } from "@/components/DashboardView";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PROFILE, SITE_URL } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Coding Dashboard — LeetCode & GitHub",
  description: `Live LeetCode problem-solving telemetry and GitHub public repositories for ${PROFILE.name}.`,
  alternates: {
    canonical: `${SITE_URL}/dashboard`,
  },
  openGraph: {
    title: `Coding Dashboard | ${PROFILE.name}`,
    description:
      "Live LeetCode subjectwise & topicwise mastery alongside GitHub repositories and activity.",
    url: `${SITE_URL}/dashboard`,
  },
};

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="flex-1">
        <DashboardView />
      </main>
      <Footer />
    </div>
  );
}
