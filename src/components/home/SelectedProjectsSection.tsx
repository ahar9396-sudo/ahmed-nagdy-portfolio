'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getProjectBySlug } from '@/lib/data/projects';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';
import { useLanguage } from '@/components/LanguageProvider';

export function SelectedProjectsSection() {
  const { t, isArabic } = useLanguage();

  // Explicitly prioritized featured order:
  // 1. Al Fursan Al Arab · 2. Mashhour Eye Center · 3. Events & Corporate Promos
  const orderedSlugs = [
    'al-fursan-al-arab',
    'mashhour-eye-center',
    'events-and-corporate-promos',
    'motion-and-campaigns',
    'hexol',
    'next-day-food',
  ];

  const orderedProjects = orderedSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-white/[0.07] bg-[#101827]/35 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
              {t.projectsSection.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4.5vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              {t.projectsSection.heading}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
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

        {/* Balanced 3-column editorial grid honoring featured priority */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {orderedProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={Math.min(idx * 0.05, 0.25)}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
