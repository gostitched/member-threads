import type { CSSProperties, ReactNode } from 'react';
import type { CatalogProduct } from '@/lib/catalog/types';
import { includedDecoration, leadDays, leadTimeLabel } from '@/lib/catalog/util';
import s from './Panels.module.css';

/**
 * The lower half of a style page: ruled panels like the homepage FAQ, the heading
 * on the left (sticky) and the matter on the right.
 */
export function Panel({ title, id, children }: { title: string; id: string; children: ReactNode }) {
  return (
    <section className={s.panel} aria-labelledby={id}>
      <h2 id={id} className={s.title}>{title}</h2>
      <div className={s.body}>{children}</div>
    </section>
  );
}

/** Approval to delivery, drawn to scale in weeks: production solid, its range lighter. */
export function LeadTime({ product }: { product: CatalogProduct }) {
  const lead = leadDays(product);
  if (!lead) return null;
  const { min, max } = lead;
  const ticks: number[] = [];
  for (let d = 7; d <= max; d += 7) ticks.push(d);
  const pct = (d: number) => `${(d / max) * 100}%`;
  return (
    <div>
      <p className={s.lead}>
        Estimated delivery {leadTimeLabel(product)} after design approval.
      </p>
      <div className={s.timeline} aria-hidden>
        <span className={s.solid} style={{ width: pct(min) } as CSSProperties} />
        {max > min && <span className={s.range} style={{ left: pct(min), width: pct(max - min) } as CSSProperties} />}
      </div>
      <div className={s.weeks} aria-hidden>
        {ticks.map((d) => (
          <span key={d} style={{ left: pct(d) }}>{d / 7}</span>
        ))}
      </div>
      <p className={s.note}>Weeks from your design approval. Have an event date? Put it on your quote and we&rsquo;ll plan back from it.</p>
    </div>
  );
}

export { SizeChart } from './SizeChart';

export function Decoration({ methods }: { methods: string[] }) {
  return (
    <div>
      <ul className={s.methods}>
        {includedDecoration(methods).map((m) => <li key={m}>{m}</li>)}
      </ul>
      <p className={s.note}>Every method is in the price per piece, with no decoration upcharges. Custom labels, tags and bags are quoted separately.</p>
    </div>
  );
}
