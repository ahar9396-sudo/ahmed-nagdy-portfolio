'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { AmbientGrid } from '@/components/AmbientGrid';
import { MagneticButton } from '@/components/MagneticButton';
import { VideoPlayer } from '@/components/VideoPlayer';

export function HeroSection() {
  const { t, isArabic } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [reelOpen, setReelOpen] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const runIntro = () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo(
          '.hero-eyebrow',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.48, stagger: 0.06 }
        )
          .fromTo(
            '.hero-line',
            { clipPath: 'inset(0% 0% 100% 0%)', yPercent: 60, opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              yPercent: 0,
              opacity: 1,
              duration: 0.84,
              stagger: 0.1,
              ease: 'expo.out',
            },
            '-=0.25'
          )
          .fromTo(
            '.hero-sub',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.56 },
            '-=0.45'
          )
          .fromTo(
            '.hero-cta',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.46, stagger: 0.08 },
            '-=0.35'
          )
          .fromTo(
            '.hero-stats',
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.52 },
            '-=0.28'
          )
          .fromTo(
            '.hero-reel-stage',
            { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0, scale: 0.95 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              scale: 1,
              duration: 0.88,
              ease: 'expo.out',
            },
            '-=0.78'
          )
          .fromTo(
            '.hero-hud',
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.45 },
            '-=0.35'
          );
      }, el);
      return ctx;
    };

    let ctx: gsap.Context | undefined;
    const preloaderDone = () => {
      ctx = runIntro();
    };

    const seen = window.sessionStorage.getItem('an_preloader_seen');
    if (seen) {
      const timer = window.setTimeout(() => {
        ctx = runIntro();
      }, 90);
      window.addEventListener('an:preloader-done', preloaderDone, { once: true });
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('an:preloader-done', preloaderDone);
        ctx?.revert();
      };
    }

    ctx = runIntro();
    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#080B12] pb-6 pt-24 lg:pb-8 lg:pt-28"
    >
      {/* Layered Cinematic Background */}
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" />
      <AmbientGrid />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 end-[-8%] h-[540px] w-[540px] rounded-full bg-accent-primary/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-[-6%] h-[360px] w-[420px] rounded-full bg-accent-secondary/10 blur-[120px]"
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Typography & Storytelling Column */}
        <div className="min-w-0 lg:col-span-8">
          {/* Identity Eyebrow */}
          <div className="hero-eyebrow mb-4 flex flex-wrap items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-white/12 bg-[#101827]/70 p-1">
              <img
                src="/brand/an-logo.png"
                alt="AN Monogram"
                width={26}
                height={31}
                className="h-full w-auto"
              />
            </span>
            <span dir="ltr" className="font-mono text-[10px] tracking-[0.18em] text-accent-secondary uppercase sm:text-[11px]">
              {t.hero.eyebrow}
            </span>
            <span className="hidden items-center gap-1.5 rounded-sm border border-accent-secondary/25 bg-accent-primary/10 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.16em] text-accent-secondary sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-secondary" />
              {t.hero.hudStatus}
            </span>
          </div>

          {/* Dominant Storytelling Headline */}
          <h1
            className={`font-display font-bold text-white ${
              isArabic
                ? 'text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.24] tracking-normal'
                : 'text-[clamp(2.25rem,4.9vw,4.5rem)] leading-[1.0] tracking-[-0.035em]'
            }`}
          >
            <span className={`block overflow-hidden ${isArabic ? 'py-1' : 'pb-1.5'}`}>
              <span className="hero-line block">{t.hero.headlineLine1}</span>
            </span>
            <span className={`block overflow-hidden ${isArabic ? 'py-1' : 'pb-1.5'}`}>
              <span className="hero-line block text-accent-secondary">{t.hero.headlineLine2}</span>
            </span>
            <span className={`block overflow-hidden ${isArabic ? 'py-1' : 'pb-1.5'}`}>
              <span className="hero-line block">{t.hero.headlineLine3}</span>
            </span>
          </h1>

          {/* Concise Storytelling Lead */}
          <p className="hero-sub mt-5 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base lg:text-[17px]">
            {t.hero.subtitle}
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <MagneticButton>
              <Link
                href="/projects"
                className="hero-cta group inline-flex items-center gap-2 rounded-sm bg-accent-primary px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_10px_28px_-10px_rgba(37,99,235,0.75)]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight
                  className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                    isArabic
                      ? '-scale-x-100 group-hover:-translate-x-0.5'
                      : 'group-hover:translate-x-0.5'
                  }`}
                />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/contact"
                className="hero-cta inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:border-accent-secondary/60 hover:bg-accent-primary/10"
              >
                <span>{t.hero.ctaSecondary}</span>
              </Link>
            </MagneticButton>
          </div>

          {/* Compact Experience & Completed Video Statistics Capsule */}
          <div className="hero-stats mt-7 inline-flex w-full max-w-[520px] flex-col rounded-2xl border border-white/[0.11] bg-[#101827]/70 px-5 py-3.5 backdrop-blur-md sm:w-auto sm:flex-row sm:items-center sm:rounded-full sm:px-7 sm:py-3.5">
            <div className="flex items-center gap-3 sm:pe-6">
              <span
                dir="ltr"
                className="font-display text-2xl font-bold leading-none text-accent-secondary sm:text-[26px]"
              >
                {t.hero.stats.experienceValue}
              </span>
              <span className="text-xs font-medium leading-snug text-white/85 sm:text-[13px]">
                {t.hero.stats.experienceLabel}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="my-2.5 h-px w-full bg-white/12 sm:my-0 sm:h-7 sm:w-px"
            />

            <div className="flex items-center gap-3 sm:ps-6">
              <span
                dir="ltr"
                className="font-display text-2xl font-bold leading-none text-white sm:text-[26px]"
              >
                {t.hero.stats.videosValue}
              </span>
              <span className="text-xs font-medium leading-snug text-white/85 sm:text-[13px]">
                {t.hero.stats.videosLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Cinematic Showreel Frame (9:16 Official 2026 Showreel) */}
        <div className="hero-reel-stage group/reel relative mx-auto w-full max-w-[290px] sm:max-w-[300px] lg:col-span-4 lg:ms-auto lg:max-w-[310px]">
          <div className="hud-corners relative rounded-sm border border-white/12 bg-[#101827]/75 p-2.5 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-accent-secondary/50 hover:shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)]">
            <div className="mb-2 flex items-center justify-between px-1 font-mono text-[9px] tracking-[0.16em] text-ink-secondary">
              <span className="inline-flex items-center gap-1.5 text-accent-secondary">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                {t.hero.showreelLabel}
              </span>
              <span dir="ltr">00:44 · 9:16</span>
            </div>

            <div className="relative overflow-hidden rounded-sm transition-transform duration-500 group-hover/reel:scale-[1.008]">
              <VideoPlayer
                slug="showreel-2026"
                aspect="9:16"
                title={t.hero.showreelTitle}
                autoPlayMuted={reelOpen}
                priorityPoster
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
              <span className="truncate text-[11px] font-medium text-white/85">
                {t.hero.showreelTitle}
              </span>
              <button
                type="button"
                onClick={() => setReelOpen(true)}
                className="group/btn inline-flex shrink-0 items-center gap-1 rounded-sm border border-transparent px-1.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-accent-secondary transition-all duration-300 hover:border-accent-secondary/35 hover:bg-accent-primary/10 hover:text-white"
              >
                <Play className="h-3 w-3 fill-current transition-transform duration-300 group-hover/btn:scale-110" />
                <span>{t.hero.watchReel}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Technical HUD Bar */}
      <div className="hero-hud relative z-10 mx-auto mt-6 flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-5 pt-4 font-mono text-[10px] tracking-[0.18em] text-ink-secondary sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span dir="ltr">{t.hero.hudFormat}</span>
          <span className="hidden text-white/25 sm:inline">|</span>
          <span className="hidden sm:inline">{t.hero.hudDisciplines}</span>
        </div>

        <a
          href="#projects"
          className="inline-flex items-center gap-2 text-white/75 transition-colors hover:text-accent-secondary"
        >
          <span>{t.hero.scrollHint}</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
