import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Panel } from '@/components/catalog/Panels';
import { CASES, getCase } from '@/lib/cases';
import { JsonLd, breadcrumbs } from '@/lib/schema';
import page from '@/components/catalog/page.module.css';
import s from '@/components/cases/Cases.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCase((await params).slug);
  if (!c) return {};
  return {
    title: `${c.name}: Custom Apparel Case Study | Stitched`,
    description: c.description,
    alternates: { canonical: `/case-studies/${c.slug}` },
    openGraph: { url: `/case-studies/${c.slug}`, images: [{ url: c.cover.src, alt: c.cover.alt }] },
  };
}

const d = (sec: number) => ({ '--d': `${sec}s` }) as CSSProperties;

/** One case study: title, the photos, then the idea, the design and what we made. */
export default async function Page({ params }: Props) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  const photos = [c.cover, ...c.photos];
  return (
    <div className={page.page}>
      <header className={page.head}>
        <h1 className={page.title}>
          <span className="mask"><span className="hero-rise" style={d(0.3)}>{c.title[0]}</span></span>
          <span className="sr-only">{' '}</span>
          <span className={`mask ${page.muted}`}><span className="hero-rise" style={d(0.38)}>{c.title[1]}</span></span>
        </h1>
        <p className={page.lede}>{c.lede}</p>
      </header>
      <ul className={s.photos}>
        {photos.map((p, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <li key={p.src}><img className={'drawing' in p && p.drawing ? s.drawing : undefined} src={p.src} alt={p.alt} width={p.w} height={p.h} loading={i < 2 ? 'eager' : 'lazy'} /></li>
        ))}
      </ul>
      <div className={s.panels}>
        {c.panels.map((p, i) => (
          <Panel key={p.h} title={p.h} id={`case-p${i}`}>
            {p.p.map((t) => <p key={t}>{t}</p>)}
          </Panel>
        ))}
        <Panel title="Make something like it." id="case-related">
          <ul className={s.links}>
            {c.related.map((r) => <li key={r.href}><a href={r.href}>{r.label}</a></li>)}
            <li><a href="/case-studies">More Case Studies</a></li>
          </ul>
        </Panel>
      </div>
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Case Studies', path: '/case-studies' }, { name: c.name, path: `/case-studies/${c.slug}` }])} />
    </div>
  );
}
