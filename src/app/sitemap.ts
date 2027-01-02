import type { MetadataRoute } from 'next';
import { serviceKeys, servicePath } from '@/data/services';
import { languages, localePath, SITE_URL } from '@/i18n/config';

/* Change this when page content changes. Search engines ignore dates that move on every deploy. */
const UPDATED = '2027-01-02';

const pages = [
  '/',
  '/services',
  ...serviceKeys.map(servicePath),
  '/markets/nonprofits',
  '/markets/faith-based',
  '/markets/enterprises',
  '/clients',
  '/about',
  '/contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) => {
    const alternates = {
      languages: {
        ...Object.fromEntries(languages.map((lang) => [lang, SITE_URL + localePath(lang, path)])),
        'x-default': SITE_URL + path,
      },
    };
    return languages.map((lang) => ({ url: SITE_URL + localePath(lang, path), lastModified: UPDATED, alternates }));
  });
}
