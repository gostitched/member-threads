'use client';

import { useEffect, useState } from 'react';
import { NAV } from '@/lib/content';
import { lenis } from '../SmoothScroll';
import s from './MobileMenu.module.css';

/**
 * Phones only: the header hides the section line below 640px, so this two-line
 * button opens a paper sheet with the four sections set large. Tapping a link,
 * the button again, or Escape closes it.
 */
export default function MobileMenu({ onToggle }: { onToggle?: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    onToggle?.(open);
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    // Lenis drives wheel/trackpad scrolling itself, so overflow alone doesn't
    // hold the page still behind the sheet: pause it too.
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { html.style.overflow = ''; lenis?.start(); window.removeEventListener('keydown', onKey); };
  }, [open, onToggle]);

  return (
    <>
      <button
        type="button"
        className={s.toggle}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={s.bars} data-open={open} aria-hidden="true"><i /><i /></span>
      </button>
      <nav id="mobile-menu" aria-label="Sections" className={s.sheet} data-open={open} inert={!open}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.href} style={{ ['--i' as string]: i }}>
              <a href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
