import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Library from '@/components/catalog/Library';
import { WipeReveal } from '@/components/catalog/Wipe';
import { getCatalog } from '@/lib/catalog/api';
import s from '@/components/catalog/page.module.css';

export const metadata: Metadata = {
  title: 'The Goods | The Mitzvah Studio',
  description: 'Every style, made to order for your collection. Decoration and design included in one price per piece.',
};

const d = (sec: number) => ({ '--d': `${sec}s` }) as CSSProperties;

/** The catalog: a calm library of every style, filterable by group. */
export default async function CatalogPage() {
  const { products } = await getCatalog();
  return (
    <>
      <WipeReveal />
      <div className={s.page}>
        <header className={s.head}>
          <h1 className={s.title}>
            <span className="mask"><span className="hero-rise" style={d(0.3)}>Product Catalog</span></span>
          </h1>
          <p className={s.lede}>Every style is made to order for your collection, with decoration and design included in one transparent price.</p>
        </header>
        {products.length > 0 ? (
          <Library products={products} />
        ) : (
          <p className={s.empty}>The catalog is being restocked. Tell us what you have in mind and we&rsquo;ll quote it.</p>
        )}
      </div>
    </>
  );
}
