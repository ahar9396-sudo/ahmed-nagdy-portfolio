'use client';

import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';
import { ExperienceSection } from '@/components/home/ExperienceSection';
import { ContactCtaSection } from '@/components/home/ContactCtaSection';

export function AboutView() {
  const { t, isArabic } = useLanguage();

  return (
    <div className="bg-[#080B12] pt-28 lg:pt-36">
      {/* Intro Header */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
              {t.aboutPage.eyebrow}
            </p>
            <h1 className="font-display mt-4 text-[clamp(2.3rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
              {t.aboutPage.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {t.aboutPage.lead}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-sm bg-accent-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight className={`h-4 w-4 ${isArabic ? '-scale-x-100' : ''}`} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-accent-secondary/60"
              >
                <span>{t.nav.contact}</span>
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="relative mx-auto max-w-[420px]">
            <div className="hud-corners overflow-hidden rounded-sm border border-white/12 bg-[#101827]">
              <img
                src="/brand/ahmed-portrait.webp"
                alt={t.brand.name}
                width={768}
                height={1239}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-ink-secondary">
              <span>{t.brand.name}</span>
              <span className="text-accent-secondary">{t.brand.domain}</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Philosophy */}
      <section className="border-t border-white/[0.07] bg-[#101827]/35 py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
              {t.aboutPage.philosophyEyebrow}
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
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
      <section className="border-t border-white/[0.07] bg-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-12 max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
              {t.aboutPage.approachEyebrow}
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              {t.aboutPage.approachTitle}
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {t.aboutPage.approachItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="editorial-card h-full rounded-sm p-7">
                  <span className="font-mono text-xs text-accent-secondary">0{idx + 1}</span>
                  <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-16 border-t border-white/[0.08] pt-12">
            <h3 className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
              {t.aboutPage.skillsTitle}
            </h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {t.aboutPage.skills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-3 rounded-sm border border-white/[0.08] bg-[#101827]/45 px-4 py-3 text-sm text-white/90"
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
