'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

export default function NotFound() {
  const { t, isArabic } = useLanguage();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg-primary px-5 pt-20 text-center transition-colors duration-300">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-50" />
      <div style={{ opacity: 'var(--ambient-glow-soft)' }} className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-accent-primary blur-[130px]" />

      <div className="relative z-10 max-w-lg">
        <p className="font-mono text-7xl font-bold tracking-tighter text-accent-secondary sm:text-8xl">
          {t.notFound.code}
        </p>
        <h1 className="font-display mt-4 text-3xl font-bold text-ink-primary sm:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {t.notFound.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="liquid-glass-primary btn-soft-lg inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className={`h-4 w-4 ${isArabic ? 'rotate-180' : ''}`} />
            <span>{t.notFound.backHome}</span>
          </Link>
          <Link
            href="/projects"
            className="liquid-glass-pill btn-soft-lg inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-ink-primary"
          >
            <span>{t.notFound.viewProjects}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
