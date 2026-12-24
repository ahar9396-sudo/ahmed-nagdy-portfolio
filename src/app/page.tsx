import { HeroSection } from '@/components/home/HeroSection';
import { AboutSection } from '@/components/home/AboutSection';
import { SelectedProjectsSection } from '@/components/home/SelectedProjectsSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { WorkflowSection } from '@/components/home/WorkflowSection';
import { ExperienceSection } from '@/components/home/ExperienceSection';
import { ContactCtaSection } from '@/components/home/ContactCtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SelectedProjectsSection />
      <ServicesSection />
      <WorkflowSection />
      <ExperienceSection />
      <ContactCtaSection />
    </>
  );
}
