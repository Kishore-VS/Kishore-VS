import { SidebarNav } from "@/components/SidebarNav";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { ResearchSection } from "@/components/ResearchSection";
import { CreativeSection } from "@/components/CreativeSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/profile";
import { EXPERTISE_CATEGORIES } from "@/data/expertise";
import { PROJECTS } from "@/data/projects";
import { EXPERIENCE_TIMELINE } from "@/data/experience";
import { ACHIEVEMENTS } from "@/data/achievements";
import { PUBLICATIONS, RESEARCH_INTERESTS } from "@/data/research";
import { CREATIVE_WORKS } from "@/data/creative";
import { buildMediaAvailabilityMap } from "@/lib/media";

export default function HomePage() {
  const mediaAvailable = buildMediaAvailabilityMap([
    PROFILE.portraitSlot.src,
    ...PROJECTS.map((p) => p.imageSlot.src),
    ...ACHIEVEMENTS.map((a) => a.imageSlot?.src),
    ...CREATIVE_WORKS.map((w) => w.imageSlot.src),
    ...CREATIVE_WORKS.flatMap((w) => w.slides ?? []),
  ]);

  return (
    <div className="min-h-screen bg-[#0B0D0B] text-[#F4F4EF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-[#617B61] focus:bg-[#121512] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F4F4EF]"
      >
        Skip to main content
      </a>

      <SidebarNav />

      <main id="main-content">
        <HeroSection profile={PROFILE} mediaAvailable={mediaAvailable} />
        <AboutSection profile={PROFILE} />
        <ExpertiseSection categories={EXPERTISE_CATEGORIES} />
        <ProjectsSection projects={PROJECTS} mediaAvailable={mediaAvailable} />
        <ExperienceSection entries={EXPERIENCE_TIMELINE} />
        <AchievementsSection
          achievements={ACHIEVEMENTS}
          mediaAvailable={mediaAvailable}
        />
        <ResearchSection
          interests={RESEARCH_INTERESTS}
          publications={PUBLICATIONS}
        />
        <CreativeSection works={CREATIVE_WORKS} mediaAvailable={mediaAvailable} />
        <ContactSection profile={PROFILE} />
      </main>

      <Footer />
    </div>
  );
}
