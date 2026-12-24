import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS, getProjectBySlug, getRelatedProjects } from '@/lib/data/projects';
import { CaseStudyView } from '@/components/views/CaseStudyView';
import { SITE_URL, getPosterSrc } from '@/lib/site';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  const poster = getPosterSrc(project.heroVideoSlug);
  return {
    title: project.title.en,
    description: project.summary.en,
    alternates: { canonical: `${SITE_URL}/projects/${project.slug}` },
    openGraph: {
      title: `${project.title.en} — Ahmed Nagdy`,
      description: project.summary.en,
      url: `${SITE_URL}/projects/${project.slug}`,
      images: [{ url: poster, alt: project.title.en }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug, 3);
  return <CaseStudyView project={project} related={related} />;
}
