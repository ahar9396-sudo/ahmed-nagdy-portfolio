'use client';

import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';
import { PortraitFrame } from '@/components/PortraitFrame';
import { ExperienceSection } from '@/components/home/ExperienceSection';
import { ContactCtaSection } from '@/components/home/ContactCtaSection';

export function AboutView() {
  const { t, isArabic } = useLanguage();

  return (
    <div className="bg-bg-primary pt-28 transition-colors duration-300 lg:pt-36">
      {/* Intro Header */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h1 className="font-display text-[clamp(2.2rem,4.6vw,4.15rem)] font-bold text-ink-primary">
              {t.aboutPage.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {t.aboutPage.lead}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="liquid-glass-primary btn-soft-lg inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white hover:-translate-y-0.5"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight className={`h-4 w-4 ${isArabic ? '-scale-x-100' : ''}`} />
              </Link>
              <Link
                href="/contact"
                className="liquid-glass-pill btn-soft-lg inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-ink-primary hover:-translate-y-0.5"
              >
                <span>{t.nav.contact}</span>
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <PortraitFrame alt={t.brand.name} priority />
        </Reveal>
      </section>

      {/* Philosophy */}
      <section className="border-t border-edge/10 bg-bg-secondary/45 py-20 transition-colors duration-300 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.85rem,3.5vw,2.9rem)] font-bold text-ink-primary">
              {t.aboutPage.philosophyTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="space-y-5 lg:col-span-7">
            {t.aboutPage.philosophyParagraphs.map((para, i) => (
              <p key={i} className="text-base leading-relaxed text-ink-secondary sm:text-lg">
                {para}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Working Approach + Skills */}
      <section className="border-t border-edge/10 bg-bg-primary py-20 transition-colors duration-300 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-balance text-[clamp(1.85rem,3.5vw,2.9rem)] font-bold text-ink-primary">
              {t.aboutPage.approachTitle}
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {t.aboutPage.approachItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="editorial-card h-full rounded-xl p-7">
                  <h3 className="text-xl font-bold text-ink-primary">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-16 border-t border-edge/10 pt-12">
            <h3 className="font-display text-2xl font-bold text-ink-primary">
              {t.aboutPage.skillsTitle}
            </h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {t.aboutPage.skills.map((skill) => (
                <div
                  key={skill}
                  className="editorial-card flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-ink-primary/90"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-secondary" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ExperienceSection />
      <ContactCtaSection />
    </div>
  );
}
