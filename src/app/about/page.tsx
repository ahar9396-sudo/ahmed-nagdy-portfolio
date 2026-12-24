import type { Metadata } from 'next';
import { AboutView } from '@/components/views/AboutView';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Background, creative philosophy, experience at Abrq Digital Marketing and Al Wasq, and post-production toolkit of Ahmed Nagdy.',
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return <AboutView />;
}
