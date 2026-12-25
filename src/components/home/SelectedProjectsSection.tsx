'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, projectMatchesCategory } from '@/lib/data/projects';
import type { ProjectCategory } from '@/lib/i18n/types';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';
import { useLanguage } from '@/components/LanguageProvider';

export function SelectedProjectsSection() {
  const { t, isArabic } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filtered = useMemo(() => {
    const matched = PROJECTS.filter((p) => projectMatchesCategory(p, activeCategory));
    // Show top 6 prioritized cards in All Work so Home stays punchy; show all matches when filtered
    return activeCategory === 'all' ? matched.slice(0, 6) : matched;
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-white/[0.07] bg-[#101827]/35 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
              {t.projectsSection.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              {t.projectsSection.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t.projectsSection.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-semibold tracking-[0.06em] text-white transition-all duration-300 hover:border-accent-secondary/60 hover:bg-accent-primary/10"
            >
              <span>{t.projectsSection.viewAll}</span>
              <ArrowUpRight
                className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                  isArabic ? '-scale-x-100 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
                }`}
              />
            </Link>
          </Reveal>
        </div>

        {/* Rahyb-inspired accessible ARIA tablist filter bar with live counts */}
        <div
          className="flex gap-2 overflow-x-auto border-y border-white/[0.08] py-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap"
          role="tablist"
          aria-label="Project categories"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            const count = PROJECTS.filter((p) => projectMatchesCategory(p, cat)).length;
            if (count === 0) return null;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-300 ${
                  active
                    ? 'border-accent-primary bg-accent-primary text-white shadow-[0_8px_22px_-10px_rgba(37,99,235,0.8)]'
                    : 'border-white/10 bg-white/[0.02] text-ink-secondary hover:border-accent-secondary/45 hover:text-white'
                }`}
              >
                <span>{t.projectsSection.filters[cat]}</span>
                <span
                  dir="ltr"
                  className={`font-mono text-[10px] ${active ? 'text-white/85' : 'text-ink-muted'}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Prioritized Selected Work grid (starts with Mashhour Eye Center -> Dr. Miad Al-Anazi -> Al Fursan Al Arab) */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <Reveal key={`${activeCategory}-${project.slug}`} delay={Math.min(idx * 0.04, 0.2)}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
