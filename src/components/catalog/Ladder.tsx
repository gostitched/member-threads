'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import type { PublicPriceBreak } from '@/lib/catalog/types';
import { formatMoney } from '@/lib/catalog/util';
import s from './Ladder.module.css';

/**
 * The price ladder with an estimator: drag the quantity and the price per piece steps
 * down as it crosses each break. The track is logarithmic (36 → 72 matters as much as
 * 300 → 600), and starts at the minimum: tiers below it are dropped.
 */
const MAX_QTY = 5000;

export default function Ladder({ breaks, minimum }: { breaks: PublicPriceBreak[]; minimum: number | null }) {
  const ladder = useMemo(() => [...breaks].sort((a, b) => a.minQuantity - b.minQuantity), [breaks]);
  const tiers = ladder.filter((t, i) => !(minimum && ladder[i + 1] && ladder[i + 1].minQuantity <= minimum));
  const minQ = Math.max(minimum ?? 1, tiers[0]?.minQuantity ?? 1);
  const maxQ = Math.max(MAX_QTY, Math.round((tiers[tiers.length - 1]?.minQuantity ?? minQ) * 1.6));
  const [pos, setPos] = useState(() => (Math.log(100) - Math.log(minQ)) / (Math.log(maxQ) - Math.log(minQ)));

  if (tiers.length === 0) return null;
  const p = Math.min(1, Math.max(0, pos));
  const qty = Math.round(Math.exp(Math.log(minQ) + p * (Math.log(maxQ) - Math.log(minQ))));
  const active = [...tiers].reverse().find((t) => qty >= t.minQuantity) ?? tiers[0];
  const currency = active.currency;
  const top = tiers[0].unitPriceCents;
  const saving = top - active.unitPriceCents;
  // Where each break sits on the log track, for the ticks.
  const at = (q: number) => (Math.log(Math.max(q, minQ)) - Math.log(minQ)) / (Math.log(maxQ) - Math.log(minQ));

  return (
    <div className={s.ladder}>
      <div className={s.readout}>
        <div>
          <p className={s.label}>Pieces</p>
          <p className={s.big}>{qty.toLocaleString('en-US')}</p>
        </div>
        <div>
          <p className={s.label}>Per piece</p>
          <p className={s.big}>{formatMoney(active.unitPriceCents, currency)}</p>
        </div>
        <div>
          <p className={s.label}>Estimated total</p>
          <p className={s.big}>{formatMoney(Math.round(active.unitPriceCents * qty), currency)}</p>
        </div>
      </div>

      <div className={s.track} style={{ '--p': p } as CSSProperties}>
        <span className={s.fill} aria-hidden />
        {tiers.map((t) => (
          <span key={t.minQuantity} className={s.tick} style={{ '--x': at(t.minQuantity) } as CSSProperties} aria-hidden />
        ))}
        <input
          type="range"
          min={0}
          max={1}
          step={0.001}
          value={p}
          onChange={(e) => setPos(Number(e.target.value))}
          className={s.range}
          aria-label="Pieces"
          aria-valuetext={`${qty} pieces, ${formatMoney(active.unitPriceCents, currency)} each`}
        />
      </div>

      <ol className={s.tiers}>
        {tiers.map((t) => {
          const on = t === active;
          return (
            <li key={t.minQuantity} className={s.tier} data-on={on || undefined}>
              <button type="button" className={s.tierBtn} onClick={() => setPos(at(t.minQuantity))} aria-pressed={on}>
                <span className={s.tierQty}>{Math.max(t.minQuantity, minQ).toLocaleString('en-US')}+</span>
                <span className={s.tierPrice}>{formatMoney(t.unitPriceCents, t.currency)}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className={s.note}>
        {saving > 0
          ? `${formatMoney(saving, currency)} less per piece than at ${minQ.toLocaleString('en-US')}. One price per piece, design and customization included.`
          : 'One price per piece, design and customization included.'}
      </p>
    </div>
  );
}
