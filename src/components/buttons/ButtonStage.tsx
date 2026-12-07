'use client';

import { CLOSING, NAV } from '@/lib/content';
import { CONCEPTS } from './registry';
import s from './ButtonStage.module.css';

/**
 * One concept shown where it will live: in the header (top right) and as the
 * big call to action of a section. Clicks play the animation but stay here.
 */
export default function ButtonStage({ n }: { n: string }) {
  const e = CONCEPTS.find((c) => c.n === n)!;
  const { C } = e;
  return (
    <div className={s.page}>
      <header className={s.bar}>
        <img src="/logos/stitched-logo.png" alt="Stitched" className={s.logo} />
        <nav className={s.nav}>{NAV.map((x) => x.label).join(', ')}</nav>
        <div className={s.right}><C size="header" demo /></div>
      </header>
      <section className={s.stage}>
        <p className={s.line}>{CLOSING.line}</p>
        <div className={s.cta}><C size="hero" demo /></div>
        <p className={s.hint}>Hover it, then click it.</p>
      </section>
    </div>
  );
}
