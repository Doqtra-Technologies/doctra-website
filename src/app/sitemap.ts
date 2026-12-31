import type { MetadataRoute } from 'next';
import { languages, localePath, SITE_URL } from '@/i18n/config';

const pages = [
  { path: '/', changeFrequency: 'daily', priority: 1 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/markets/nonprofits', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/markets/faith-based', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/markets/enterprises', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/clients', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.flatMap(({ path, ...page }) => {
    const alternates = {
      languages: Object.fromEntries(languages.map((lang) => [lang, SITE_URL + localePath(lang, path)])),
    };
    return languages.map((lang) => ({ url: SITE_URL + localePath(lang, path), lastModified, ...page, alternates }));
  });
}
