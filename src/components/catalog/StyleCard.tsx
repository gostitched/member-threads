'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import type { CatalogProduct } from '@/lib/catalog/types';
import { fromPrice, views } from './data';
import { useWipe } from './Wipe';
import s from './StyleCard.module.css';

/**
 * One style on a soft paper-tinted card, after PrimeAsia's leather tiles
 * (Details voyTQPKp3dU0hluXAXxpWK): the object centred, the name bottom-left, one
 * small fact bottom-right. Hover crossfades to the back view (0.75s, the reference's
 * texture swap); the card rises in when it reaches the viewport, 25ms apart.
 * A click plays the panel wipe into the style page.
 */
export default function StyleCard({
  product,
  index = 0,
  picked,
  onToggle,
  eager = false,
}: {
  product: CatalogProduct;
  index?: number;
  /** Given with onToggle, the card shows its add-to-collection control. */
  picked?: boolean;
  onToggle?: (slug: string) => void;
  eager?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { onLinkClick } = useWipe();
  const { front, back } = views(product);
  const price = fromPrice(product);
  const href = `/catalog/${product.slug}`;
  // The style page shows the large drawing: start it loading while the wipe runs.
  const preload = () => {
    for (const v of [front, back]) if (v) { const img = new Image(); img.src = v.url; }
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.dataset.in = ''; io.disconnect(); }
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article ref={ref} className={s.card} style={{ '--i': index % 12 } as CSSProperties} data-picked={picked || undefined}>
      <a
        href={href}
        className={s.link}
        onPointerEnter={preload}
        onFocus={preload}
        onClick={(e) => { preload(); onLinkClick(e, href); }}
      >
        <span className={s.stage} data-flip={back ? '' : undefined}>
          {front && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={s.front} src={front.thumbUrl} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
          )}
          {back && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={s.back} src={back.thumbUrl} alt="" loading="lazy" decoding="async" />
          )}
        </span>
        <span className={s.foot}>
          <span className={s.name}>{product.name}</span>
          {price && <span className={s.price}>From {price}</span>}
        </span>
      </a>
      {onToggle && (
        <button
          type="button"
          className={s.add}
          aria-pressed={!!picked}
          aria-label={picked ? `Remove ${product.name} from your collection` : `Add ${product.name} to your collection`}
          onClick={() => onToggle(product.slug)}
        >
          <svg viewBox="0 0 12 12" aria-hidden>
            <path className={s.plus} d="M6 1.5v9M1.5 6h9" />
            <path className={s.check} d="M2 6.3l2.6 2.6L10 3.4" />
          </svg>
        </button>
      )}
    </article>
  );
}
