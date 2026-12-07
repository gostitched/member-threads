import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Library from '@/components/catalog/Library';
import { getCatalog } from '@/lib/catalog/api';
import s from '@/components/catalog/page.module.css';

export const metadata: Metadata = {
  title: 'Catalog | Member Threads',
  description:
    'Build your collection from the Member Threads catalog: hoodies, crewnecks, quarter-zips, polos, sweats and hats for clubs, companies, nonprofits and teams. From 36 pieces per style, design included.',
  alternates: { canonical: '/catalog' },
};

const d = (sec: number) => ({ '--d': `${sec}s` }) as CSSProperties;

/** The catalog: a calm library of every Member Threads style, filterable by group. */
export default async function CatalogPage() {
  const { products } = await getCatalog();
  return (
    <>
      <div className={s.page}>
        <header className={s.head}>
          <h1 className={s.title}>
            <span className="mask"><span className="hero-rise" style={d(0.3)}>Product Catalog</span></span>
          </h1>
          <p className={s.lede}>Every style is a starting point. Change the color, fabric, fit and finish, with design included in one price per piece.</p>
        </header>
        {products.length > 0 ? (
          <Library products={products} />
        ) : (
          <p className={s.empty}>New pieces are on the way. Describe the piece and we&rsquo;ll develop it with you.</p>
        )}
      </div>
    </>
  );
}
