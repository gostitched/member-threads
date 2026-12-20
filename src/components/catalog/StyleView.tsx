'use client';

import { useState, type CSSProperties } from 'react';
import type { CatalogProduct } from '@/lib/catalog/types';
import { quoteHref, views } from './data';
import { useCollection } from './useCollection';
import s from './StyleView.module.css';

/**
 * The top of a style page, after PrimeAsia's leather detail: the object large on the
 * left, and on the right a back link over a hairline, the name, a subtitle, the copy,
 * the view thumbnails (here front and back, where the reference has colourways) and a
 * spec table.
 */
export default function StyleView({
  product,
  price,
  specs,
}: {
  product: CatalogProduct;
  price: string | null;
  specs: Array<[string, string]>;
}) {
  const { front, back } = views(product);
  // A drawn style (no photos yet) shows two colourways, not a front and a back: name them.
  const drawnAs = (img: typeof front, fallback: string) =>
    img?.url.startsWith('/api/drawn/') ? img.alt?.split(' in ').pop() || fallback : fallback;
  const shots = [front && { key: 'front', label: drawnAs(front, 'Front'), img: front }, back && { key: 'back', label: drawnAs(back, 'Back'), img: back }].filter(
    (x): x is { key: string; label: string; img: NonNullable<typeof front> } => !!x,
  );
  const [view, setView] = useState(0);
  const { picked, toggle } = useCollection();
  const inCollection = picked.includes(product.slug);
  const paragraphs = (product.description ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const sub = [product.category, product.styleNumber].filter(Boolean).join(', ');
  let step = 0;
  const a = () => ({ '--a': step++ }) as CSSProperties;

  return (
    <div className={s.view}>
      <div className={s.stageCol}>
        <div className={s.stage}>
          {shots.map((v, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={v.key}
              src={v.img.url}
              alt={i === view ? v.img.alt || `${v.label} of the ${product.name}` : ''}
              width={1600}
              height={1600}
              aria-hidden={i !== view}
              className={s.shot}
              data-on={i === view || undefined}
              fetchPriority={i === 0 ? 'high' : undefined}
            />
          ))}
          {shots.length === 0 && <p className={s.noShot}>Drawing on its way</p>}
        </div>
      </div>

      <div className={s.info}>
        <a href="/catalog" className={s.back} data-a style={a()}>
          <svg viewBox="0 0 12 12" aria-hidden><path d="M11 6H1.5M5.5 2 1.5 6l4 4" /></svg>
          All Styles
        </a>
        <span className={s.rule} data-a style={a()} />

        <h1 className={s.name}>
          <span className="mask"><span className="hero-rise" style={{ '--d': '0.45s' } as CSSProperties}>{product.name}</span></span>
        </h1>
        {sub && <p className={s.sub} data-a style={a()}>{sub}</p>}

        {price && (
          <p className={s.price} data-a style={a()}>
            {price} a piece <span className={s.muted}>{price.includes('–') && 'depending on quantity, '}with design included</span>
          </p>
        )}

        {paragraphs.length > 0 && (
          <div className={s.copy} data-a style={a()}>
            {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}

        {shots.length > 1 && (
          <div className={s.thumbs} role="group" aria-label="View" data-a style={a()}>
            {shots.map((v, i) => (
              <button key={v.key} type="button" className={s.thumb} aria-pressed={i === view} onClick={() => setView(i)}>
                <span className={s.thumbImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.img.thumbUrl} alt="" />
                </span>
                <span className={s.thumbLabel}>{v.label}</span>
              </button>
            ))}
          </div>
        )}

        {specs.length > 0 && (
          <dl className={s.specs} data-a style={a()}>
            {specs.map(([k, v]) => (
              <div key={k} className={s.row}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className={s.actions} data-a style={a()}>
          <a href={quoteHref([product.slug])} className={s.quote}>Start Order</a>
          <button type="button" className={s.collect} aria-pressed={inCollection} onClick={() => toggle(product.slug)}>
            {inCollection ? 'In your collection' : 'Add to collection'}
          </button>
        </div>
      </div>
    </div>
  );
}
