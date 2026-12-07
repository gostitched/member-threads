import type { CSSProperties, ReactNode } from 'react';
import type { CatalogProduct } from '@/lib/catalog/types';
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
export function LeadTime({ lead }: { lead: NonNullable<CatalogProduct['leadTimeDays']> }) {
  const { min, max } = lead;
  const weeks = (d: number) => Math.round(d / 7);
  const ticks: number[] = [];
  for (let d = 7; d <= max; d += 7) ticks.push(d);
  const pct = (d: number) => `${(d / max) * 100}%`;
  return (
    <div>
      <p className={s.lead}>
        About {weeks(min) === weeks(max) ? weeks(min) : `${weeks(min)} to ${weeks(max)}`} weeks from approval to delivery.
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

/** Values as a spec sheet writes them: halves and quarters as decimals, no trailing zeros. */
const num = (v: number) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100));

export function SizeChart({ chart, unit }: { chart: CatalogProduct['sizeChart']; unit: 'in' | 'cm' }) {
  const sizes = Object.keys(chart);
  const measures = [...new Set(sizes.flatMap((sz) => Object.keys(chart[sz])))];
  const clean = (m: string) => m.replace(/\s*\((in|cm)\)\s*$/i, '');
  return (
    <div>
      <div className={s.chartWrap}>
        <table className={s.chart}>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Measurement</span></th>
              {sizes.map((sz) => <th key={sz} scope="col">{sz}</th>)}
            </tr>
          </thead>
          <tbody>
            {measures.map((m) => (
              <tr key={m}>
                <th scope="row">{clean(m)}</th>
                {sizes.map((sz) => <td key={sz}>{chart[sz][m] != null ? num(chart[sz][m]) : ''}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.note}>In {unit === 'in' ? 'inches' : 'centimetres'}, measured flat. Need different measurements? We can adjust the grading for your order.</p>
    </div>
  );
}

export function Decoration({ methods }: { methods: string[] }) {
  return (
    <div>
      <ul className={s.methods}>
        {methods.map((m) => <li key={m}>{m}</li>)}
      </ul>
      <p className={s.note}>Every method is in the price per piece, with no decoration upcharges.</p>
    </div>
  );
}
