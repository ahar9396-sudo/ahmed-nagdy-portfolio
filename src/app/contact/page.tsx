import type { Metadata } from 'next';
import { ContactView } from '@/components/views/ContactView';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Ahmed Nagdy for commercial video editing, social media reel packages, corporate promos, and motion graphics collaborations.',
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return <ContactView />;
}
