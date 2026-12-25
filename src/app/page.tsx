import { HeroSection } from '@/components/home/HeroSection';
import { SelectedProjectsSection } from '@/components/home/SelectedProjectsSection';
import { ClientLogosSection } from '@/components/home/ClientLogosSection';
import { AboutSection } from '@/components/home/AboutSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { ColorGradingSection } from '@/components/home/ColorGradingSection';
import { WorkflowSection } from '@/components/home/WorkflowSection';
import { ExperienceSection } from '@/components/home/ExperienceSection';
import { FaqSection } from '@/components/home/FaqSection';
import { ContactCtaSection } from '@/components/home/ContactCtaSection';
import { TRANSLATIONS } from '@/lib/i18n/translations';

export default function HomePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: TRANSLATIONS.en.faqSection.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSection />
      <SelectedProjectsSection />
      <ClientLogosSection />
      <AboutSection />
      <ServicesSection />
      <ColorGradingSection />
      <WorkflowSection />
      <ExperienceSection />
      <FaqSection />
      <ContactCtaSection />
    </>
  );
}
