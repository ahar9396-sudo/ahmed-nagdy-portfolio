export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://ahmednagdy.online'
).replace(/\/$/, '');

export const VIDEO_BASE_URL = (
  process.env.NEXT_PUBLIC_VIDEO_BASE_URL || ''
).replace(/\/$/, '');

function normalizeWhatsAppUrl(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return '';
  if (cleaned.startsWith('http')) return cleaned;
  const digits = cleaned.replace(/[^\d]/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

export const SITE_CONFIG = {
  name: 'Ahmed Nagdy',
  nameAr: 'أحمد نجدي',
  monogram: 'AN',
  domain: 'ahmednagdy.online',
  url: SITE_URL,
  defaultLocale: 'en' as const,
  email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL || '').trim(),
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').trim(),
  // Prepared slots for verified channels only — empty values are hidden automatically
  socials: [
    { key: 'vimeo', label: 'Vimeo', url: (process.env.NEXT_PUBLIC_VIMEO_URL || '').trim() },
    { key: 'linkedin', label: 'LinkedIn', url: (process.env.NEXT_PUBLIC_LINKEDIN_URL || '').trim() },
    { key: 'instagram', label: 'Instagram', url: (process.env.NEXT_PUBLIC_INSTAGRAM_URL || '').trim() },
    { key: 'whatsapp', label: 'WhatsApp', url: normalizeWhatsAppUrl(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '') },
    { key: 'behance', label: 'Behance', url: (process.env.NEXT_PUBLIC_BEHANCE_URL || '').trim() },
    { key: 'youtube', label: 'YouTube', url: (process.env.NEXT_PUBLIC_YOUTUBE_URL || '').trim() },
    { key: 'x', label: 'X', url: (process.env.NEXT_PUBLIC_X_URL || '').trim() },
  ],
};

export function getVerifiedSocials() {
  return SITE_CONFIG.socials.filter((s) => Boolean(s.url));
}

export const WHATSAPP_NUMBER = '201032521980';

export function getWhatsAppHref(locale: 'en' | 'ar'): string {
  const message =
    locale === 'ar'
      ? 'مرحبًا أحمد، اطلعت على أعمالك وأرغب في مناقشة مشروع معك.'
      : "Hi Ahmed, I checked out your portfolio and I'd love to discuss a project with you.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getVideoSrc(slug: string): string {
  if (VIDEO_BASE_URL) {
    return `${VIDEO_BASE_URL}/videos/${slug}.mp4`;
  }
  return `/media/videos/${slug}.mp4`;
}

export function getPosterSrc(slug: string): string {
  return `/media/posters/${slug}.jpg`;
}
