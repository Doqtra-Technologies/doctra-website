import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/i18n/config';

/* Nothing is blocked: search engines need the scripts, styles and images under /_next to see the pages properly. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` };
}
