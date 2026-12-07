import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Faq from '@/components/home/Faq/Faq';
import StyleCard from '@/components/catalog/StyleCard';
import { Panel } from '@/components/catalog/Panels';
import { getCatalog } from '@/lib/catalog/api';
import { CATEGORIES, getCategory } from '@/lib/categories';
import { JsonLd, breadcrumbs } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';
import page from '@/components/catalog/page.module.css';
import s from './Category.module.css';

export function categoryMetadata(slug: string): Metadata {
  const c = getCategory(slug);
  return {
    title: { absolute: c.metaTitle },
    description: c.description,
    alternates: { canonical: `/${slug}` },
    openGraph: { url: `/${slug}`, title: c.metaTitle, description: c.description },
  };
}

const d = (sec: number) => ({ '--d': `${sec}s` }) as CSSProperties;

/** One category landing page: heading, the matching styles, why-panels, FAQ, links to the other categories. */
export default async function CategoryPage({ slug }: { slug: string }) {
  const c = getCategory(slug);
  const { products } = await getCatalog();
  const items = products.filter((p) => c.cats.includes(p.category ?? '') || c.include?.includes(p.slug));
  const name = `${c.title[0]} ${c.title[1]}`.replace(/\.$/, '');
  const ld = [
    breadcrumbs([{ name: 'Home', path: '/' }, { name, path: `/${slug}` }]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: c.metaTitle,
      description: c.description,
      url: `${SITE_URL}/${slug}`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/catalog/${p.slug}`, name: `Custom ${p.name}` })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } })),
    },
  ];
  const others = CATEGORIES.filter((x) => x.slug !== slug);

  return (
    <>
      <div className={page.page}>
        <header className={page.head}>
          <h1 className={page.title}>
            <span className="mask"><span className="hero-rise" style={d(0.3)}>{c.title[0]}</span></span>
            <span className="sr-only">{' '}</span>
            <span className={`mask ${page.muted}`}><span className="hero-rise" style={d(0.38)}>{c.title[1]}</span></span>
          </h1>
          <p className={page.lede}>{c.lede}</p>
        </header>

        {items.length > 0 && (
          <ul className={s.grid}>
            {items.map((p, i) => <li key={p.slug}><StyleCard product={p} index={i} eager={i < 4} /></li>)}
          </ul>
        )}

        <div className={s.panels}>
          {c.panels.map((p, i) => (
            <Panel key={p.h} title={p.h} id={`${slug}-p${i}`}>
              {p.p.map((t) => <p key={t}>{t}</p>)}
            </Panel>
          ))}
        </div>
      </div>

      <hr className="section-rule" />
      <Faq items={c.faq} title="Questions, answered." id={`${slug}-faq`} />

      {others.length > 0 && (
        <nav className={s.more} aria-label="More to make">
          <p className={s.moreTitle}>More to make</p>
          <ul className={s.moreList}>
            {others.map((o) => <li key={o.slug}><a href={`/${o.slug}`}>{o.short}</a></li>)}
            <li><a href="/catalog">Every style</a></li>
          </ul>
        </nav>
      )}
      <JsonLd data={ld} />
    </>
  );
}
