import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { Space_Grotesk, IBM_Plex_Sans_Arabic, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageProvider';
import { SmoothScroll } from '@/components/SmoothScroll';
import { CustomCursor } from '@/components/CustomCursor';
import { Preloader } from '@/components/Preloader';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SITE_CONFIG, SITE_URL } from '@/lib/site';
import type { Locale } from '@/lib/i18n/types';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-ibm-plex-arabic',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#080B12',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Ahmed Nagdy — Video Editor & Motion Graphics Designer',
    template: '%s | Ahmed Nagdy',
  },
  description:
    'Bilingual portfolio of Ahmed Nagdy, a Video Editor & Motion Graphics Designer crafting commercial reels, healthcare campaigns, corporate promos, and motion systems.',
  keywords: [
    'Ahmed Nagdy',
    'أحمد نجدي',
    'Video Editor',
    'Motion Graphics Designer',
    'مونتير فيديو',
    'مصمم موشن جرافيك',
    'Commercial Reels',
    'Post-Production',
    'After Effects',
    'Premiere Pro',
    'DaVinci Resolve',
  ],
  authors: [{ name: 'Ahmed Nagdy', url: SITE_URL }],
  creator: 'Ahmed Nagdy',
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      ar: SITE_URL,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ar_EG', 'ar_SA'],
    url: SITE_URL,
    siteName: 'Ahmed Nagdy Portfolio',
    title: 'Ahmed Nagdy — Video Editor & Motion Graphics Designer',
    description:
      'Crafting stories into motion. Commercial reels, healthcare campaigns, event films, and motion graphics.',
    images: [
      {
        url: '/brand/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ahmed Nagdy — Video Editor & Motion Graphics Designer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmed Nagdy — Video Editor & Motion Graphics Designer',
    description:
      'Crafting stories into motion. Bilingual portfolio showcasing video editing and motion graphics.',
    images: ['/brand/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const langCookie = cookieStore.get('an_lang')?.value;
  const initialLocale: Locale = langCookie === 'ar' ? 'ar' : 'en';
  const dir = initialLocale === 'ar' ? 'rtl' : 'ltr';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.nameAr,
    jobTitle: 'Video Editor & Motion Graphics Designer',
    url: SITE_URL,
    image: `${SITE_URL}/brand/ahmed-portrait.jpg`,
    knowsAbout: [
      'Video Editing',
      'Motion Graphics',
      'Commercial Advertising',
      'Social Media Reels',
      'Color Grading',
      'Sound Design',
    ],
    worksFor: [
      { '@type': 'Organization', name: 'Al Wasq' },
      { '@type': 'Organization', name: 'Abrq Digital Marketing' },
    ],
  };

  return (
    <html
      lang={initialLocale}
      dir={dir}
      className={`${spaceGrotesk.variable} ${ibmPlexArabic.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#080B12] text-white antialiased selection:bg-accent-primary/40">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider initialLocale={initialLocale}>
          <SmoothScroll />
          <Preloader />
          <CustomCursor />
          <div className="film-grain" aria-hidden="true" />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
