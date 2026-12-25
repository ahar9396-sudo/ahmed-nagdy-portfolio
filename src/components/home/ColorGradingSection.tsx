'use client';

import { useState } from 'react';
import { Palette, Play } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';
import { VideoPlayer } from '@/components/VideoPlayer';
import { getPosterSrc } from '@/lib/site';

const GRADING_REELS = [
  {
    id: 'gr-1',
    slug: 'grading-01',
    duration: '00:16',
    title: {
      en: 'Conference Room — LOG to Graded',
      ar: 'قاعة مؤتمرات — قبل وبعد التلوين',
    },
    tag: {
      en: 'Before / After',
      ar: 'قبل / بعد',
    },
  },
  {
    id: 'gr-2',
    slug: 'grading-02',
    duration: '00:12',
    title: {
      en: 'Keynote Speaker — Skin Tone Balance',
      ar: 'متحدث مؤتمر — موازنة درجات البشرة',
    },
    tag: {
      en: 'Before / After',
      ar: 'قبل / بعد',
    },
  },
  {
    id: 'gr-3',
    slug: 'grading-03',
    duration: '00:11',
    title: {
      en: 'Venue & Hallway — Multi-Shot Match',
      ar: 'مقارنة متعددة اللقطات — توحيد الألوان',
    },
    tag: {
      en: '3-Way Breakdown',
      ar: 'مقارنة ثلاثية',
    },
  },
  {
    id: 'gr-4',
    slug: 'grading-wahaj',
    duration: '00:08',
    title: {
      en: 'Wahaj Al-Mas — Exhibition Booth Grade',
      ar: 'وهج الماس — تلوين جناح المعرض',
    },
    tag: {
      en: 'Before / After',
      ar: 'قبل / بعد',
    },
  },
];

export function ColorGradingSection() {
  const { locale, t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const active = GRADING_REELS[activeIdx];

  return (
    <section
      id="color-grading"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.07] bg-[#101827]/35 py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 start-[-8%] h-[380px] w-[480px] rounded-full bg-accent-primary/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Info + 4 Real Grading Breakdown Selectors */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
                <Palette className="h-3.5 w-3.5" />
                <span>{t.colorGradingSection.eyebrow}</span>
              </div>
              <h2 className="font-display mt-3 text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                {t.colorGradingSection.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
                {t.colorGradingSection.subtitle}
              </p>
              <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                {t.colorGradingSection.note}
              </p>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {GRADING_REELS.map((reel, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex items-center gap-3.5 rounded-sm border p-3 text-start transition-all duration-300 ${
                      isActive
                        ? 'border-accent-primary bg-accent-primary/12'
                        : 'border-white/[0.09] bg-[#080B12]/70 hover:border-accent-secondary/45 hover:bg-[#101827]/70'
                    }`}
                  >
                    <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-sm bg-[#080B12]">
                      <img
                        src={getPosterSrc(reel.slug)}
                        alt={reel.title[locale]}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={`absolute inset-0 flex items-center justify-center bg-[#080B12]/35 transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
                        }`}
                      >
                        <Play className="h-3.5 w-3.5 fill-white text-white" />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-[9px] tracking-[0.12em] text-accent-secondary uppercase">
                          {reel.tag[locale]}
                        </span>
                        <span dir="ltr" className="shrink-0 font-mono text-[10px] text-ink-muted">
                          {reel.duration}
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs font-semibold leading-snug text-white">
                        {reel.title[locale]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Grading Video Viewer */}
          <div className="mx-auto w-full max-w-[330px] lg:col-span-5 lg:ms-auto">
            <Reveal delay={0.08}>
              <div className="hud-corners rounded-sm border border-white/12 bg-[#080B12]/80 p-2.5 backdrop-blur-sm">
                <div className="mb-2 flex items-center justify-between gap-2 px-1 font-mono text-[9px] tracking-[0.14em] text-ink-secondary">
                  <span className="truncate text-accent-secondary">{active.tag[locale]}</span>
                  <span dir="ltr" className="shrink-0">{active.duration} · 9:16</span>
                </div>
                <VideoPlayer
                  slug={active.slug}
                  aspect="9:16"
                  title={active.title[locale]}
                />
                <p className="mt-2.5 px-1 text-xs font-medium text-white/90">
                  {active.title[locale]}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
