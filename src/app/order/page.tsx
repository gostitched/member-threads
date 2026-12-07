import type { Metadata } from 'next';
import OrderView, { type Pick } from '@/components/order/OrderPanel';
import { getCatalog } from '@/lib/catalog/api';
import { views } from '@/components/catalog/data';
import { CLOSING } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Start your collection | Member Threads',
  description: 'Tell us about your organization, the pieces you have in mind and when you need them. We’ll call you to work out the details. From 36 pieces per style.',
  alternates: { canonical: '/order' },
};

/** Every style's name and thumbnail, so the page can show what was picked. Empty if the dashboard is down. */
async function allPicks(): Promise<Pick[]> {
  try {
    const { products } = await getCatalog();
    return products.map((p) => ({ slug: p.slug, name: p.name, thumb: views(p).front?.thumbUrl ?? null }));
  } catch {
    return [];
  }
}

/**
 * Start an order: the intake form, opened straight away. Styles arrive as
 * `?items=slug,slug` (the catalog's "Get a quote", a style page's "Start Order")
 * and from the visitor's collection; the form starts with them added.
 */
export default async function Page({ searchParams }: { searchParams: Promise<{ items?: string }> }) {
  const params = await searchParams;
  const items = (params.items ?? '').split(',').map((s) => s.trim()).filter((s) => /^[a-z0-9-]{1,80}$/.test(s)).slice(0, 40);
  return <OrderView urlItems={items} catalog={await allPicks()} headline={CLOSING.line} />;
}
