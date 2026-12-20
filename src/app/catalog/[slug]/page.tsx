import type { Metadata } from 'next';
import type { CatalogProduct } from '@/lib/catalog/types';
import { notFound, permanentRedirect } from 'next/navigation';
import Ladder from '@/components/catalog/Ladder';
import { Decoration, LeadTime, Panel, SizeChart } from '@/components/catalog/Panels';
import StyleCard from '@/components/catalog/StyleCard';
import StyleView from '@/components/catalog/StyleView';
import { GROUPS, priceLabel, specRows } from '@/components/catalog/data';
import { getCatalog, getProduct } from '@/lib/catalog/api';
import { flatBreaks, includedDecoration, isThin } from '@/lib/catalog/util';
import { JsonLd, breadcrumbs, product as productLd } from '@/lib/schema';
import s from '@/components/catalog/page.module.css';
import st from '@/components/catalog/style.module.css';
import { clip, pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

/** Old slug → new slug, for styles renamed in the dashboard. Only used once the old slug stops resolving. */
const RENAMED: Record<string, string> = {};

/** Build every style at deploy; the dashboard's revalidate ping refreshes them, and new slugs render on first visit. */
export async function generateStaticParams() {
  const { products } = await getCatalog();
  return products.map((p) => ({ slug: p.slug }));
}

/** Same category first, then the same group (e.g. Hoodies & Crewnecks). None beats an unrelated pick (a hat suggesting leggings). */
function similarTo(product: CatalogProduct, all: CatalogProduct[]): CatalogProduct[] {
  const group = GROUPS.find((g) => g.cats.includes(product.category ?? ''));
  const others = all.filter((p) => p.slug !== product.slug && p.images.length > 0);
  const sameCat = others.filter((p) => product.category && p.category === product.category);
  const sameGroup = others.filter((p) => !sameCat.includes(p) && group?.cats.includes(p.category ?? ''));
  // A small catalog can have fewer than four in the group: fill the row with the rest.
  const rest = others.filter((p) => !sameCat.includes(p) && !sameGroup.includes(p));
  return [...sameCat, ...sameGroup, ...rest].slice(0, 4);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getProduct((await params).slug);
  if (!found) return {};
  const { product } = found;
  // A local drawing is SVG, which link previews can't show: only photos go in Open Graph.
  const image = [product.images.find((i) => i.isPrimary), ...product.images].find((i) => i && !i.url.startsWith('/api/drawn/'));
  const title = `Custom ${product.name} | Member Threads`;
  const description = clip(product.description?.split(/\n\s*\n/)[0]?.trim() || `${product.name}, designed into a custom collection for your organization by Member Threads. From 36 pieces, design included.`);
  return {
    ...pageMeta(`/catalog/${product.slug}`, title, description, image ? [{ url: image.url, alt: product.name }] : undefined),
    ...(isThin(product) ? { robots: { index: false, follow: true } } : {}),
  };
}

/** A style page: the sketch large on the left, the facts on the right, then the panels. */
export default async function StylePage({ params }: Props) {
  const { slug } = await params;
  const [found, catalog] = await Promise.all([getProduct(slug), getCatalog()]);
  // getCatalog throws if the dashboard is unreachable, so reaching here means the
  // catalog loaded and this slug really isn't in it: only then redirect or 404.
  if (!found) {
    if (catalog.source === 'live' && RENAMED[slug]) permanentRedirect(`/catalog/${RENAMED[slug]}`);
    notFound();
  }
  const { product } = found;

  const breaks = flatBreaks(product.pricing);
  const minimum = product.minimumOrderQuantity ?? breaks[0]?.minQuantity ?? null;
  const specs = specRows(product, minimum);
  const similar = similarTo(product, catalog.products);
  const hasChart = Object.keys(product.sizeChart).length > 0;

  return (
    <>
      <div className={s.page} key={slug}>
        <StyleView product={product} price={priceLabel(product)} specs={specs} />

        <div className={st.panels}>
          {breaks.length > 0 && (
            <Panel title="Order more, pay less." id="catalog-ladder">
              <Ladder breaks={breaks} minimum={minimum} />
            </Panel>
          )}
          {product.leadTimeDays && (
            <Panel title="When you’ll have it." id="catalog-lead">
              <LeadTime product={product} />
            </Panel>
          )}
          {hasChart && (
            <Panel title="Size chart." id="catalog-sizes">
              <SizeChart chart={product.sizeChart} unit={product.sizeChartUnit} />
            </Panel>
          )}
          {includedDecoration(product.decorationMethods).length > 0 && (
            <Panel title="Decoration, included." id="catalog-decoration">
              <Decoration methods={product.decorationMethods} />
            </Panel>
          )}
        </div>

        {similar.length > 0 && (
          <section className={st.similar} aria-labelledby="catalog-similar">
            <div className={st.similarHead}>
              <h2 id="catalog-similar" className={st.similarTitle}>Similar styles.</h2>
              <a href="/catalog" className={st.all}>See all styles</a>
            </div>
            <ul className={st.row}>
              {similar.map((p, i) => (
                <li key={p.slug}><StyleCard product={p} index={i} /></li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <JsonLd data={[productLd(product), breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Catalog', path: '/catalog' }, { name: product.name, path: `/catalog/${product.slug}` }])]} />
    </>
  );
}
