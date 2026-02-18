import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import FadeIn from "@/components/FadeIn";
import MarqueeStrip from "@/components/MarqueeStrip";
import HackathonsSection from "@/components/HackathonsSection";

export default function HomePage() {
  return (
    <>
      <FadeIn>
        <Hero />
      </FadeIn>

      <FadeIn>
        <MarqueeStrip />
      </FadeIn>

      <FadeIn>
        <ProjectsSection />
      </FadeIn>

      {/* Testimonials removed */}

      <FadeIn>
        <ExperienceSection />
      </FadeIn>

      <FadeIn>
        <EducationSection />
      </FadeIn>

      <FadeIn>
        <HackathonsSection />
      </FadeIn>

      <FadeIn>
        <AboutSection />
      </FadeIn>

      <FadeIn>
        <SkillsSection />
      </FadeIn>
    </>
  );
}