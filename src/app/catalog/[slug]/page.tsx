import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Ladder from '@/components/catalog/Ladder';
import { Decoration, LeadTime, Panel, SizeChart } from '@/components/catalog/Panels';
import StyleCard from '@/components/catalog/StyleCard';
import StyleView from '@/components/catalog/StyleView';
import { WipeLink, WipeReveal } from '@/components/catalog/Wipe';
import { fromPrice, specRows } from '@/components/catalog/data';
import { getCatalog, getProduct } from '@/lib/catalog/api';
import { flatBreaks } from '@/lib/catalog/util';
import s from '@/components/catalog/page.module.css';
import st from '@/components/catalog/style.module.css';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getProduct((await params).slug);
  if (!found) return {};
  const { product } = found;
  const image = product.images.find((i) => i.isPrimary) ?? product.images[0];
  return {
    title: `${product.name} | The Mitzvah Studio`,
    description: product.description?.split(/\n\s*\n/)[0]?.trim() || `${product.name}, made to order by The Mitzvah Studio. Decoration included, with free design.`,
    ...(image ? { openGraph: { images: [{ url: image.url }] } } : {}),
  };
}

/** A style page: the sketch large on the left, the facts on the right, then the panels. */
export default async function StylePage({ params }: Props) {
  const { slug } = await params;
  const [found, catalog] = await Promise.all([getProduct(slug), getCatalog()]);
  if (!found) notFound();
  const { product } = found;

  const breaks = flatBreaks(product.pricing);
  const minimum = product.minimumOrderQuantity ?? breaks[0]?.minQuantity ?? null;
  const specs = specRows(product, minimum);
  const others = catalog.products.filter((p) => p.slug !== product.slug);
  const similar = [
    ...others.filter((p) => p.category && p.category === product.category),
    ...others.filter((p) => !p.category || p.category !== product.category),
  ].slice(0, 4);
  const hasChart = Object.keys(product.sizeChart).length > 0;

  return (
    <>
      <WipeReveal key={`reveal-${slug}`} />
      <div className={s.page} key={slug}>
        <StyleView product={product} price={fromPrice(product)} specs={specs} total={catalog.products.length} />

        <div className={st.panels}>
          {breaks.length > 0 && (
            <Panel title="Order more, pay less." id="catalog-ladder">
              <Ladder breaks={breaks} minimum={minimum} />
            </Panel>
          )}
          {product.leadTimeDays && (
            <Panel title="When you’ll have it." id="catalog-lead">
              <LeadTime lead={product.leadTimeDays} />
            </Panel>
          )}
          {hasChart && (
            <Panel title="Size chart." id="catalog-sizes">
              <SizeChart chart={product.sizeChart} unit={product.sizeChartUnit} />
            </Panel>
          )}
          {product.decorationMethods.length > 0 && (
            <Panel title="Decoration, included." id="catalog-decoration">
              <Decoration methods={product.decorationMethods} />
            </Panel>
          )}
        </div>

        {similar.length > 0 && (
          <section className={st.similar} aria-labelledby="catalog-similar">
            <div className={st.similarHead}>
              <h2 id="catalog-similar" className={st.similarTitle}>Similar styles.</h2>
              <WipeLink href="/catalog" className={st.all}>See all styles</WipeLink>
            </div>
            <ul className={st.row}>
              {similar.map((p, i) => (
                <li key={p.slug}><StyleCard product={p} index={i} /></li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
