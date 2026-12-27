import { Certificates } from "@/components/Certificates";
import { Contact } from "@/components/Contact";
import { DashboardTeaser } from "@/components/DashboardTeaser";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Preloader />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Education />
        <Skills />
        <DashboardTeaser />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
