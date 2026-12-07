import type { MetadataRoute } from 'next';
import { POSTS } from '@/lib/blog';
import { getCatalog } from '@/lib/catalog/api';
import { isThin } from '@/lib/catalog/util';
import { CASES } from '@/lib/cases';
import { CATEGORIES } from '@/lib/categories';
import { SITE_URL } from '@/lib/site';

/** Every indexable page: the main pages, every catalog style, the blog and the policies. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getCatalog();
  return [
    ...['', '/about', '/catalog', '/order', '/blog', '/faq', '/case-studies', '/privacy', '/terms', '/returns'].map((p) => ({ url: `${SITE_URL}${p}` })),
    ...CATEGORIES.map((c) => ({ url: `${SITE_URL}/${c.slug}` })),
    ...CASES.map((c) => ({ url: `${SITE_URL}/case-studies/${c.slug}` })),
    ...products.filter((p) => !isThin(p)).map((p) => ({ url: `${SITE_URL}/catalog/${p.slug}`, lastModified: p.updatedAt })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
