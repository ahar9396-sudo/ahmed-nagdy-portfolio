'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { AmbientGrid } from '@/components/AmbientGrid';
import { MagneticButton } from '@/components/MagneticButton';

export function HeroSection() {
  const { t, isArabic } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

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
            '.hero-cta',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.46, stagger: 0.08 },
            '-=0.32'
          )
          .fromTo(
            '.hero-stats',
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.52 },
            '-=0.28'
          )
          .fromTo(
            '.hero-hud',
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.45 },
            '-=0.25'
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
      className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden bg-bg-primary pb-6 pt-24 transition-colors duration-300 sm:min-h-[86svh] lg:min-h-[88svh] lg:pb-8 lg:pt-28"
    >
      {/* Layered Cinematic Background */}
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" />
      <AmbientGrid />
      <div
        aria-hidden="true"
        style={{ opacity: 'var(--ambient-glow)' }}
        className="pointer-events-none absolute -top-32 end-[-8%] h-[540px] w-[540px] rounded-full bg-accent-primary blur-[140px]"
      />
      <div
        aria-hidden="true"
        style={{ opacity: 'var(--ambient-glow-soft)' }}
        className="pointer-events-none absolute bottom-0 start-[-6%] h-[360px] w-[420px] rounded-full bg-accent-secondary blur-[120px]"
      />

      {/* Main Hero Content — Balanced Centered Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-5 py-6 text-center sm:px-8 sm:py-8 lg:px-12">
        <div className="mx-auto flex min-w-0 max-w-[980px] flex-col items-center">
          {/* Identity Badge + Availability Pill */}
          <div className="hero-eyebrow mb-6 flex flex-wrap items-center justify-center gap-3">
            <span className="liquid-glass-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-lg p-1.5">
              <img
                src="/brand/an-logo.png"
                alt="AN Monogram"
                width={26}
                height={31}
                className="an-logo-mark h-full w-auto"
              />
            </span>
            <span
              dir="ltr"
              className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-accent-secondary uppercase sm:text-[11px]"
            >
              <span>{t.hero.eyebrow}</span>
            </span>
            <span className="liquid-glass-pill hidden items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[9px] tracking-[0.14em] text-ink-primary/90 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-secondary" />
              {t.hero.hudStatus}
            </span>
          </div>

          {/* Dominant Centered Storytelling Headline */}
          <h1
            className={`font-display mx-auto max-w-[960px] text-balance font-bold text-ink-primary ${
              isArabic
                ? 'text-[clamp(2rem,4.7vw,4.05rem)] leading-[1.32]'
                : 'text-[clamp(2.2rem,4.8vw,4.45rem)] leading-[1.07]'
            }`}
          >
            <span className={`block overflow-hidden ${isArabic ? 'py-1.5' : 'pb-1.5'}`}>
              <span className="hero-line block">{t.hero.headlineLine1}</span>
            </span>
            <span className={`block overflow-hidden ${isArabic ? 'py-1.5' : 'pb-1.5'}`}>
              <span className="hero-line block text-accent-secondary">{t.hero.headlineLine2}</span>
            </span>
            <span className={`block overflow-hidden ${isArabic ? 'py-1.5' : 'pb-1.5'}`}>
              <span className="hero-line block">{t.hero.headlineLine3}</span>
            </span>
          </h1>

          {/* Centered Soft-Rounded CTAs (Glow on Start a Project) */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <MagneticButton>
              <Link
                href="/projects"
                className="hero-cta liquid-glass-primary btn-soft-lg group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white hover:-translate-y-0.5"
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
              <span className="hero-cta cta-glow-shell">
                <Link
                  href="/contact"
                  className="cta-glow-inner inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-ink-primary"
                >
                  <span>{t.hero.ctaSecondary}</span>
                </Link>
              </span>
            </MagneticButton>
          </div>

          {/* Centered Liquid Glass Statistics Capsule */}
          <div className="hero-stats liquid-glass-pill mx-auto mt-8 inline-flex w-full max-w-[520px] flex-col rounded-2xl px-5 py-3.5 sm:w-auto sm:flex-row sm:items-center sm:rounded-full sm:px-8 sm:py-3.5">
            <div className="flex items-center justify-center gap-3 sm:pe-7">
              <span
                dir="ltr"
                className="font-display text-2xl font-bold leading-none text-accent-secondary sm:text-[26px]"
              >
                {t.hero.stats.experienceValue}
              </span>
              <span className="text-xs font-medium leading-snug text-ink-primary/90 sm:text-[13px]">
                {t.hero.stats.experienceLabel}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="my-2.5 h-px w-full bg-edge/12 sm:my-0 sm:h-7 sm:w-px"
            />

            <div className="flex items-center justify-center gap-3 sm:ps-7">
              <span
                dir="ltr"
                className="font-display text-2xl font-bold leading-none text-ink-primary sm:text-[26px]"
              >
                {t.hero.stats.videosValue}
              </span>
              <span className="text-xs font-medium leading-snug text-ink-primary/90 sm:text-[13px]">
                {t.hero.stats.videosLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Technical HUD Bar */}
      <div className="hero-hud relative z-10 mx-auto mt-4 flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-edge/10 px-5 pt-4 font-mono text-[10px] tracking-[0.16em] text-ink-secondary sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span dir="ltr">{t.hero.hudFormat}</span>
          <span className="hidden text-ink-muted/50 sm:inline">|</span>
          <span dir="ltr" className="hidden sm:inline">{t.hero.hudDisciplines}</span>
        </div>

        <a
          href="#projects"
          className="liquid-glass-pill btn-soft inline-flex items-center gap-2 px-3.5 py-1.5 text-ink-primary/85 hover:text-accent-secondary"
        >
          <span>{t.hero.scrollHint}</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-accent-secondary" />
        </a>
      </div>
    </section>
  );
}
