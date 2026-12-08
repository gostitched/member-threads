'use client';

import { usePathname } from 'next/navigation';
import { NAV } from '@/lib/content';
import s from './NavConcepts.module.css';

/**
 * Five header-nav concepts, previewed with ?nav=1…5 (no param = the current
 * comma line). Each one makes the four sections read as things you can click.
 *
 * 1 Pills       after Eduard Bodak (Details VFSLvsLz…): each link sits in a soft
 *               pill; hover grows a black pill, the current page keeps one.
 * 2 Cells       after Made in UX Studio (Details YiJjpuxh…): hairline-divided
 *               cells with an arrow; on hover the label rolls and the arrow slides.
 * 3 Segmented   one soft capsule holding all four, a white tab follows the pointer.
 * 4 Underlined  plain words with a faint resting underline that fills on hover.
 * 5 Roll        words that roll to blue on hover; a blue dot marks the current page.
 */
export type NavConcept = 1 | 2 | 3 | 4 | 5;

const Arrow = () => (
  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
    <path d="M1 6h9M6.5 2.5 10 6 6.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function NavConcepts({ v }: { v: NavConcept }) {
  const path = usePathname();
  const isCurrent = (href: string) => href === path;

  return (
    <nav aria-label="Sections" className={`hdr-nav ${s.nav} ${s[`v${v}`]}`}>
      {v === 3 && <span className={s.track} aria-hidden="true" />}
      {NAV.map((n) => (
        <a
          key={n.href}
          href={n.href}
          className={s.link}
          aria-current={isCurrent(n.href) ? 'page' : undefined}
          onPointerEnter={v === 3 ? (e) => moveTab(e.currentTarget) : undefined}
        >
          {v === 5 && <span className={s.dot} aria-hidden="true" />}
          <span className={s.roll}>
            <span className={s.word}>{n.label}</span>
            {(v === 2 || v === 5) && <span className={s.word} aria-hidden="true">{n.label}</span>}
          </span>
          {v === 2 && (
            <span className={s.arrow}><Arrow /><Arrow /></span>
          )}
        </a>
      ))}
    </nav>
  );
}

/** Concept 3: slide the white tab under the hovered link. */
function moveTab(a: HTMLElement) {
  const nav = a.parentElement!;
  nav.style.setProperty('--tab-x', `${a.offsetLeft}px`);
  nav.style.setProperty('--tab-w', `${a.offsetWidth}px`);
  nav.dataset.tab = 'on';
  nav.onpointerleave = () => { nav.dataset.tab = 'off'; };
}
