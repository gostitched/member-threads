'use client';

import { useRef } from 'react';
import type { CatalogProduct } from '@/lib/catalog/types';
import { useReveal } from '@/components/home/Design/reveal';
import StyleCard from './StyleCard';
import s from './Embed.module.css';

/**
 * The homepage's catalog section: a centred two-tone heading like "How it works.",
 * one row of four cards, and the way into the full catalog.
 */
export default function Embed({ products, total }: { products: CatalogProduct[]; total: number }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section ref={root} id="catalog" className={s.section} aria-labelledby="catalog-title">
      <header className={s.head}>
        <h2 id="catalog-title" className={s.title}>
          <span className="mask"><span data-rise>The Catalog</span></span>
          <span className="sr-only">{' '}</span>
          <span className={`mask ${s.muted}`}><span data-rise>Every style made to order.</span></span>
        </h2>
      </header>
      <ul className={s.row}>
        {products.map((p, i) => (
          <li key={p.slug}><StyleCard product={p} index={i * 3} /></li>
        ))}
      </ul>
      <div className={s.foot}>
        <a href="/catalog" className={s.all}>See all styles</a>
      </div>
    </section>
  );
}
