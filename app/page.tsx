import { PortfolioHeader } from '@/components/portfolio-header';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { ProjectsSection } from '@/components/projects-section';
import { SkillsSection } from '@/components/skills-section';
import { ContactFooter } from '@/components/contact-footer';

export default function Page() {
  return (
    <main className="w-full bg-background text-foreground">
      <PortfolioHeader />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactFooter />
    </main>
  );
}
