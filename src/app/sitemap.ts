import type { MetadataRoute } from 'next';
import { getCatalog } from '@/lib/catalog/api';
import { isThin } from '@/lib/catalog/util';
import { SITE_URL } from '@/lib/site';

/** Every indexable page: the main pages, every catalog style and the policies. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getCatalog();
  return [
    ...['', '/about', '/catalog', '/inspiration', '/order', '/faq', '/privacy', '/terms', '/returns'].map((p) => ({ url: `${SITE_URL}${p}` })),
    ...products.filter((p) => !isThin(p)).map((p) => ({ url: `${SITE_URL}/catalog/${p.slug}`, lastModified: p.updatedAt })),
  ];
}
