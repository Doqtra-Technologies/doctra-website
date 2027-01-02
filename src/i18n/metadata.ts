import type { Metadata } from 'next';
import { getDictionary } from '.';
import { localePath, SITE_URL, type Lang } from './config';

/** Title, description, canonical address and language alternates for one page. */
export function pageMetadata(lang: Lang, path: string, { title, description }: { title: string; description: string }): Metadata {
  const isHome = path === '/';
  const fullTitle = isHome ? title : `${title} | Doqtra`;
  const url = SITE_URL + localePath(lang, path);
  return {
    metadataBase: new URL(SITE_URL),
    title: fullTitle,
    description,
    keywords: getDictionary(lang).meta.keywords,
    authors: [{ name: 'Doqtra Technologies', url: SITE_URL }],
    creator: 'Doqtra Technologies',
    publisher: 'Doqtra Technologies',
    formatDetection: { email: false, address: false, telephone: false },
    alternates: {
      canonical: url,
      languages: {
        en: SITE_URL + path,
        de: SITE_URL + localePath('de', path),
        'x-default': SITE_URL + path,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: 'Doqtra Technologies',
      locale: lang === 'de' ? 'de_DE' : 'en_US',
      alternateLocale: lang === 'de' ? 'en_US' : 'de_DE',
      type: 'website',
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Doqtra Technologies' }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, creator: '@doqtra', images: ['/og.jpg'] },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    /* Set this in the hosting settings to prove ownership in Google Search Console. */
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    category: 'technology',
    referrer: 'origin-when-cross-origin',
  };
}
