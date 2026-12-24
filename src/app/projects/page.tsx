import type { Metadata } from 'next';
import { ProjectsView } from '@/components/views/ProjectsView';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore video editing and motion graphics case studies including Al Fursan Al Arab, Mashhour Eye Center, HEXOL, Events & Corporate Promos, Next Day Food, and Dr. Miad Al-Anazi.',
  alternates: { canonical: `${SITE_URL}/projects` },
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
