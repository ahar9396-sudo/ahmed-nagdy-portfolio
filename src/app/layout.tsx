import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { Archivo, IBM_Plex_Sans_Arabic, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageProvider';
import { ThemeProvider, type Theme } from '@/components/ThemeProvider';
import { SmoothScroll } from '@/components/SmoothScroll';
import { CustomCursor } from '@/components/CustomCursor';
import { Preloader } from '@/components/Preloader';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SITE_CONFIG, SITE_URL } from '@/lib/site';
import type { Locale } from '@/lib/i18n/types';

// Exact verified open-source font from ezzeldinhassan.com (SIL OFL)
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

// Verified open-source Arabic font from abdulrazaq.framer.ai (SIL OFL)
// (Ping AR + LT on that site is proprietary/commercial and cannot be embedded without a license)
const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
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
  colorScheme: 'dark light',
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
    'Portfolio of Ahmed Nagdy, Video Editor & Motion Graphics Designer specializing in short-form reels, long-form videos, podcasts, cinematic films, documentaries, commercials, motion graphics, and color grading.',
  keywords: [
    'Ahmed Nagdy',
    'أحمد نجدي',
    'Video Editor',
    'Motion Graphics Designer',
    'Long-Form Video Editing',
    'Podcast Editing',
    'Documentary Editing',
    'Color Grading',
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
      'Every story has its own rhythm. Short-form reels, long-form videos, podcasts, cinematic films, commercials, motion graphics, and color grading.',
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
      'Every story has its own rhythm. Video Editing, Podcast Editing, Long-Form, Motion Graphics & Color Grading.',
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
  const themeCookie = cookieStore.get('an_theme')?.value;
  const initialTheme: Theme = themeCookie === 'light' ? 'light' : 'dark';

  // Blocking inline init script guarantees zero theme flash before first paint
  const themeInitScript = `try{var t=localStorage.getItem('an_theme');var c=document.cookie.match(/(?:^|;\\s*)an_theme=(light|dark)/);var theme=(t==='light'||t==='dark')?t:(c?c[1]:'${initialTheme}');document.documentElement.setAttribute('data-theme',theme);document.documentElement.classList.remove('dark','light');document.documentElement.classList.add(theme);var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',theme==='light'?'#F5F7FB':'#080B12');}}catch(e){}`;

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
      'Long-Form Video Editing',
      'Podcast Editing',
      'Cinematic Editing',
      'Documentary Editing',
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
      data-theme={initialTheme}
      className={`${initialTheme} ${archivo.variable} ${ibmPlexArabic.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-bg-primary text-ink-primary antialiased selection:bg-accent-primary/35 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider initialTheme={initialTheme}>
          <LanguageProvider initialLocale={initialLocale}>
            <SmoothScroll />
            <Preloader />
            <CustomCursor />
            <div className="film-grain" aria-hidden="true" />
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
