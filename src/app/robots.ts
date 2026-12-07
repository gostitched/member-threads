import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/** Crawl everything public; keep the API and the button playgrounds out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/b/', '/buttons'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
