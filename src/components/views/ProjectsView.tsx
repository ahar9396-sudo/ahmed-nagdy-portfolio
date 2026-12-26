'use client';

import { useMemo, useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS, projectMatchesCategory } from '@/lib/data/projects';
import type { ProjectCategory } from '@/lib/i18n/types';
import { ProjectCard } from '@/components/ProjectCard';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';
import { ContactCtaSection } from '@/components/home/ContactCtaSection';

export function ProjectsView() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  // Temporarily hide the current Showreel entry from visible listings while keeping source data & media files intact
  const visibleProjects = useMemo(
    () => PROJECTS.filter((p) => p.slug !== 'showreel-2026'),
    []
  );

  const filtered = useMemo(() => {
    return visibleProjects.filter((p) => projectMatchesCategory(p, activeCategory));
  }, [activeCategory, visibleProjects]);

  return (
    <div className="bg-bg-primary pt-28 transition-colors duration-300 lg:pt-36">
      <section className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 lg:px-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-balance text-[clamp(2.2rem,5vw,4.35rem)] font-bold text-ink-primary">
            {t.projectsPage.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-base leading-relaxed text-ink-secondary">
            {t.projectsPage.subtitle}
          </p>
        </Reveal>

        {/* Multi-category ARIA Filter Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-y border-edge/10 py-5 lg:flex-row lg:items-center">
          <div
            className="flex gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap"
            role="tablist"
            aria-label="Project categories"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const label = t.projectsSection.filters[cat];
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
                  <span>{label}</span>
                  <span
                    dir="ltr"
                    className={`font-mono text-[10px] ${
                      active ? 'text-white/85' : 'text-ink-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="shrink-0 font-mono text-[11px] tracking-[0.1em] text-ink-secondary">
            {t.projectsPage.showing} {filtered.length} {t.projectsPage.of} {visibleProjects.length}{' '}
            {t.projectsPage.projectsWord}
          </p>
        </div>

        {/* Projects Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <Reveal key={`${activeCategory}-${project.slug}`} delay={Math.min(idx * 0.04, 0.22)}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="editorial-card mt-16 rounded-xl p-12 text-center text-sm text-ink-secondary">
            {t.projectsPage.empty}
          </div>
        )}
      </section>

      <ContactCtaSection />
    </div>
  );
}
