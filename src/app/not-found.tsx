import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import page from '@/components/catalog/page.module.css';
import cases from '@/components/legal/Links.module.css';

export const metadata: Metadata = {
  title: 'Page not found | Member Threads',
  // Next adds noindex to 404 responses itself.
};

const d = (sec: number) => ({ '--d': `${sec}s` }) as CSSProperties;

/** The site's own 404, in the same head as every other page (Next's default is unstyled and white). */
export default function NotFound() {
  return (
    <div className={page.page}>
      <header className={page.head}>
        <h1 className={page.title}>
          <span className="mask"><span className="hero-rise" style={d(0.3)}>Not on the roster.</span></span>
          <span className="sr-only">{' '}</span>
          <span className={`mask ${page.muted}`}><span className="hero-rise" style={d(0.38)}>Let’s get you back.</span></span>
        </h1>
        <p className={page.lede}>This page moved or never existed. Every piece is in the catalog.</p>
      </header>
      <ul className={cases.links}>
        <li><Link href="/catalog">Product Catalog</Link></li>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/faq">FAQ</Link></li>
      </ul>
    </div>
  );
}
