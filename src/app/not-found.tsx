'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

export default function NotFound() {
  const { t, isArabic } = useLanguage();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080B12] px-5 pt-20 text-center">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-accent-primary/15 blur-[130px]" />

      <div className="relative z-10 max-w-lg">
        <p className="font-mono text-7xl font-bold tracking-tighter text-accent-secondary sm:text-8xl">
          {t.notFound.code}
        </p>
        <h1 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {t.notFound.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-accent-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            <ArrowLeft className={`h-4 w-4 ${isArabic ? 'rotate-180' : ''}`} />
            <span>{t.notFound.backHome}</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-accent-secondary/60"
          >
            <span>{t.notFound.viewProjects}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
