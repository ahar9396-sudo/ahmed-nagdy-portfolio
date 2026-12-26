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

  // Temporarily hide the current Showreel entry from visible listings while keeping source data & media files intact
  const visibleProjects = useMemo(
    () => PROJECTS.filter((p) => p.slug !== 'showreel-2026'),
    []
  );

  const filtered = useMemo(() => {
    const matched = visibleProjects.filter((p) => projectMatchesCategory(p, activeCategory));
    // Show top 6 prioritized cards in All Work so Home stays punchy; show all matches when filtered
    return activeCategory === 'all' ? matched.slice(0, 6) : matched;
  }, [activeCategory, visibleProjects]);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-edge/10 bg-bg-secondary/45 py-24 transition-colors duration-300 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-center gap-5 pb-8 text-center">
          <Reveal className="flex flex-col items-center">
            <h2 className="font-display max-w-3xl text-balance text-[clamp(2rem,4.4vw,3.6rem)] font-bold text-ink-primary">
              {t.projectsSection.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="liquid-glass-pill btn-soft group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-ink-primary hover:-translate-y-0.5"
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
          className="flex gap-2 overflow-x-auto border-y border-edge/10 py-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center"
          role="tablist"
          aria-label="Project categories"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            const count = visibleProjects.filter((p) => projectMatchesCategory(p, cat)).length;
            if (count === 0) return null;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`btn-soft inline-flex shrink-0 items-center gap-2 border px-3.5 py-2 text-xs font-medium transition-all duration-300 ${
                  active
                    ? 'liquid-glass-primary border-accent-primary text-white'
                    : 'liquid-glass-pill text-ink-secondary hover:text-ink-primary'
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
