import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { CASES } from '@/lib/cases';
import page from '@/components/catalog/page.module.css';
import s from '@/components/cases/Cases.module.css';

export const metadata: Metadata = {
  title: 'Case Studies: Custom Apparel We’ve Made | Stitched',
  description: 'Custom apparel Stitched has designed and made from scratch, from a medical school’s embroidered hoodie to a nonprofit’s matching collection.',
  alternates: { canonical: '/case-studies' },
};

const d = (sec: number) => ({ '--d': `${sec}s` }) as CSSProperties;

export default function Page() {
  return (
    <div className={page.page}>
      <header className={page.head}>
        <h1 className={page.title}>
          <span className="mask"><span className="hero-rise" style={d(0.3)}>Case Studies</span></span>
        </h1>
        <p className={page.lede}>What we’ve designed and made from scratch, from the first sketch to the finished pieces.</p>
      </header>
      <ul className={s.grid}>
        {CASES.map((c) => (
          <li key={c.slug}>
            <a href={`/case-studies/${c.slug}`} className={s.cardLink}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={s.cardImg} src={c.cover.src} alt={c.cover.alt} width={c.cover.w} height={c.cover.h} />
              <p className={s.cardText}><span>{c.name}</span><span>{c.sector}</span></p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
