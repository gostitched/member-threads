import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Faq from '@/components/home/Faq/Faq';
import { FAQ } from '@/lib/content';
import { JsonLd, faqPage } from '@/lib/schema';
import page from '@/components/catalog/page.module.css';

export const metadata: Metadata = {
  title: 'FAQ: Custom Apparel Pricing, Minimums and Timing | Member Threads',
  description: 'Answers about custom apparel collections for clubs, companies, nonprofits and teams: what a collection costs, the 36-piece minimum, how far out to start and what’s included.',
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
          <p className={page.lede}>From 36 pieces per style. Start 6 to 8 weeks out. Every catalog piece shows a starting price. Customizing and design are in the price.</p>
        </header>
      </div>
      <hr className="section-rule" />
      <Faq items={FAQ} title="All the answers." id="questions" />
      <JsonLd data={faqPage()} />
    </>
  );
}
