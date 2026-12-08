'use client';

import { useState } from 'react';
import type { CatalogProduct } from '@/lib/catalog/types';
import s from './Panels.module.css';
import { Scramble } from './Scramble';

type Unit = 'in' | 'cm';

/** Values as a spec sheet writes them: inches to the quarter, centimetres to the half, no trailing zeros. */
function show(v: number, from: Unit, to: Unit) {
  const x = from === to ? v : to === 'cm' ? v * 2.54 : v / 2.54;
  const step = from === to ? 100 : to === 'cm' ? 2 : 4;
  const r = Math.round(x * step) / step;
  return Number.isInteger(r) ? String(r) : String(Math.round(r * 100) / 100);
}

export function SizeChart({ chart, unit }: { chart: CatalogProduct['sizeChart']; unit: Unit }) {
  const [view, setView] = useState<Unit>(unit);
  const [run, setRun] = useState(0);
  const flip = (u: Unit) => {
    if (u === view) return;
    setView(u);
    setRun((n) => n + 1);
  };
  const sizes = Object.keys(chart);
  const measures = [...new Set(sizes.flatMap((sz) => Object.keys(chart[sz])))];
  const clean = (m: string) => m.replace(/\s*\((in|cm)\)\s*$/i, '');
  return (
    <div>
      <div className={s.chartWrap}>
        <table className={s.chart}>
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Measurement</span>
                <span className={s.units} role="group" aria-label="Units">
                  {(['in', 'cm'] as const).map((u) => (
                    <button key={u} type="button" aria-pressed={view === u} onClick={() => flip(u)}>{u}</button>
                  ))}
                </span>
              </th>
              {sizes.map((sz) => <th key={sz} scope="col">{sz}</th>)}
            </tr>
          </thead>
          <tbody>
            {measures.map((m) => (
              <tr key={m}>
                <th scope="row">{clean(m)}</th>
                {sizes.map((sz, col) => (
                  <td key={sz}>
                    {chart[sz][m] != null ? (
                      <Scramble value={show(chart[sz][m], unit, view)} run={run} col={col} />
                    ) : ''}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.note}>In {view === 'in' ? 'inches' : 'centimetres'}, measured flat. Need different measurements? We can adjust the grading for your order.</p>
    </div>
  );
}
