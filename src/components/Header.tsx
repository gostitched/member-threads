'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import OrderButton from './order-button/OrderButton';
import { NAV } from '@/lib/content';
import NavConcepts, { type NavConcept } from './nav/NavConcepts';
import MobileMenu from './mobile-menu/MobileMenu';

/**
 * Logo left, the sections as one comma-separated line in the middle, the
 * order button right. It slides away while you scroll down and comes back
 * on a paper ground when you scroll up.
 */
export default function Header() {
  // The header comes in with the page, not after it: a long wait reads as a
  // glitch (nav missing, button half-drawn). Home keeps a small lead-in.
  const home = usePathname() === '/';
  const d = (s: number) => `${s - (home ? 1.15 : 1.3)}s`;
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  // Preview: ?nav=1…5 swaps in a nav concept (see nav/NavConcepts.tsx).
  const [concept, setConcept] = useState<NavConcept | null>(null);
  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get('nav'));
    if (n >= 1 && n <= 5) setConcept(n as NavConcept);
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      // Leaves as soon as you scroll down, so it never rides along with the page first.
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 6); last = y; }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="site-header" data-hidden={hidden && !menu} data-solid={solid && !menu} data-menu={menu}>
      <a href="/" className="hdr-logo hero-rise" aria-label="The Mitzvah Studio, home" style={{ ['--d' as string]: d(1.55) }}>
        <span className="mask"><img src="/tms-logo.svg" alt="The Mitzvah Studio" width={460} height={180} /></span>
      </a>
      {concept ? <NavConcepts v={concept} /> : (
      <nav aria-label="Sections" className="hdr-nav small">
        {NAV.map((n, i) => (
          <span key={n.href} className="mask" style={{ display: 'inline-block' }}>
            <span className="hero-rise" style={{ ['--d' as string]: d([1.45, 1.35, 1.45, 1.5][i]) }}>
              <a href={n.href} className="hdr-link">{n.label}</a>{i < NAV.length - 1 ? ',' : ''}&nbsp;
            </span>
          </span>
        ))}
      </nav>
      )}
      {/* The order button: a plain blue pill. Padded mask so the pill's press doesn't clip. */}
      <span className="hdr-end">
        <span className="mask hdr-cta hdr-cta-pill">
          <span className="hero-rise" style={{ ['--d' as string]: d(1.55) }}>
            <OrderButton />
          </span>
        </span>
        <MobileMenu onToggle={setMenu} />
      </span>
    </header>
  );
}
