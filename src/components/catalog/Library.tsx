'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lenis } from '@/components/SmoothScroll';
import type { CatalogProduct } from '@/lib/catalog/types';
import { groupsOf, quoteHref, views } from './data';
import StyleCard from './StyleCard';
import { useCollection } from './useCollection';
import s from './Library.module.css';

/**
 * The catalog as a calm library (after PrimeAsia's leathers listing, Details
 * voyTQPKp3dU0hluXAXxpWK): the style groups as a sticky list on the left, three
 * columns of cards on the right. The collection lives under the groups on desktop
 * and in a bar along the bottom on a phone, and goes to a quote from either.
 */
export default function Library({ products }: { products: CatalogProduct[] }) {
  const groups = useMemo(() => groupsOf(products), [products]);
  const [group, setGroup] = useState('');
  const shown = useMemo(
    () => (group ? groups.filter((g) => g.slug === group) : groups).flatMap((g) => g.items),
    [groups, group],
  );
  const { picked, toggle, clear } = useCollection();
  const chosen = picked.map((slug) => products.find((p) => p.slug === slug)).filter((p): p is CatalogProduct => !!p);
  const top = useRef<HTMLDivElement>(null);

  // Open on a group named in the URL (?group=tees-and-tanks), and keep the URL in step.
  useEffect(() => {
    const g = new URLSearchParams(window.location.search).get('group');
    if (g && groups.some((x) => x.slug === g)) setGroup(g);
  }, [groups]);

  const choose = (slug: string) => {
    setGroup(slug);
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set('group', slug); else url.searchParams.delete('group');
    window.history.replaceState(window.history.state, '', url);
    // Back to the top of the grid if the visitor had scrolled into it.
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) {
      const y = el.getBoundingClientRect().top + window.scrollY - window.innerWidth * 0.08;
      if (lenis) lenis.scrollTo(y, { duration: 0.8 }); else window.scrollTo({ top: y });
    }
  };

  useEffect(() => {
    lenis?.resize();
    ScrollTrigger.refresh();
  }, [group]);

  const options = [{ label: 'All styles', slug: '', count: products.length }, ...groups.map((g) => ({ label: g.label, slug: g.slug, count: g.items.length }))];

  return (
    <div className={s.lib} ref={top} data-tray={chosen.length > 0 || undefined}>
      <aside className={s.side}>
        <div className={s.sticky}>
          <nav aria-label="Style groups">
            <ul className={s.groups}>
              {options.map((o) => (
                <li key={o.slug}>
                  <button type="button" className={s.group} aria-pressed={group === o.slug} onClick={() => choose(o.slug)}>
                    <span className={s.groupLabel}>{o.label}</span>
                    <span className={s.count}>{o.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <section className={s.tray} aria-labelledby="catalog-collection">
            <h2 id="catalog-collection" className={s.trayTitle}>
              Your collection <span className={s.count}>{chosen.length}</span>
            </h2>
            {chosen.length === 0 ? (
              <p className={s.trayEmpty}>Add styles with the + on each card, then take the list to a quote.</p>
            ) : (
              <>
                <ul className={s.picks}>
                  {chosen.map((p) => {
                    const { front } = views(p);
                    return (
                      <li key={p.slug} className={s.pick}>
                        <span className={s.pickThumb}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          {front && <img src={front.thumbUrl} alt="" />}
                        </span>
                        <span className={s.pickName}>{p.name}</span>
                        <button type="button" className={s.remove} onClick={() => toggle(p.slug)} aria-label={`Remove ${p.name}`}>
                          <svg viewBox="0 0 10 10" aria-hidden><path d="M2 2l6 6M8 2l-6 6" /></svg>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className={s.trayActions}>
                  <a href={quoteHref(picked)} className={s.quote}>Get a quote</a>
                  <button type="button" className={s.clear} onClick={clear}>Clear</button>
                </div>
              </>
            )}
          </section>
        </div>
      </aside>

      <div className={s.main}>
        <p role="status" className="sr-only">
          {shown.length} {shown.length === 1 ? 'style' : 'styles'}
        </p>
        <ul key={group} className={s.grid}>
          {shown.map((p, i) => (
            <li key={p.slug}>
              <StyleCard product={p} index={i} eager={i < 6} picked={picked.includes(p.slug)} onToggle={toggle} />
            </li>
          ))}
        </ul>
      </div>

      {/* Phone: the collection as a bar along the bottom. */}
      <div className={s.bar} aria-hidden={chosen.length === 0} inert={chosen.length === 0 ? true : undefined}>
        <span className={s.barThumbs} aria-hidden>
          {chosen.slice(-3).map((p) => {
            const { front } = views(p);
            // eslint-disable-next-line @next/next/no-img-element
            return <span key={p.slug} className={s.barThumb}>{front && <img src={front.thumbUrl} alt="" />}</span>;
          })}
        </span>
        <span className={s.barCount}>
          {chosen.length} {chosen.length === 1 ? 'style' : 'styles'}
        </span>
        <a href={quoteHref(picked)} className={s.quote}>Get a quote</a>
      </div>
    </div>
  );
}
