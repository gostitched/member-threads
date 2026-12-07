import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Faq from '@/components/home/Faq/Faq';
import { FAQ } from '@/lib/content';
import { JsonLd, faqPage } from '@/lib/schema';
import page from '@/components/catalog/page.module.css';

export const metadata: Metadata = {
  title: 'FAQ: Custom Apparel Minimums, Pricing and Lead Times | Stitched',
  description: 'Answers about Stitched custom apparel: minimums from 50 pieces, timing, what’s included in the price, sizes 2XS–4XL and how to get started.',
  alternates: { canonical: '/faq' },
};

const d = (sec: number) => ({ '--d': `${sec}s` }) as CSSProperties;

/** The FAQ on its own page, with concrete answers and FAQ markup (the homepage keeps the accordion without it). */
export default function Page() {
  return (
    <>
      <div className={page.page}>
        <header className={page.head}>
          <h1 className={page.title}>
            <span className="mask"><span className="hero-rise" style={d(0.3)}>Frequently asked</span></span>
            <span className="sr-only">{' '}</span>
            <span className={`mask ${page.muted}`}><span className="hero-rise" style={d(0.38)}>questions.</span></span>
          </h1>
          <p className={page.lede}>Minimums start at 50 pieces. Timing depends on the product and the order. Sizes run 2XS to 4XL. Decoration and design are in the price; labels, tags and bags are extra.</p>
        </header>
      </div>
      <hr className="section-rule" />
      <Faq items={FAQ} title="Everything else." id="questions" />
      <JsonLd data={faqPage()} />
    </>
  );
}
