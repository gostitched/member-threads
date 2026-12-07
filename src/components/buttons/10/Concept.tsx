'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

/**
 * Concept 10, after Truck'N Roll's contact CTA: a solid blue panel beside a
 * photo. Hover (or keyboard focus) darkens the panel by 20% black while the
 * label rolls up and an identical copy rolls in from below (400ms out, 600ms
 * in after 100ms, power4-out), as in the reference. Click rolls the label up
 * once more to "Opening…", sends the arrow out to the right and back in from
 * the left, and presses the panel.
 */
const NAV_DELAY = 600;
const DEMO_RESET = 1500;

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" className={s.arrowSvg}>
      <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export default function Concept({ label = 'Start Order', size = 'hero', demo = false }: ConceptProps) {
  const [going, setGoing] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!demo && (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)) return;
    e.preventDefault();
    if (going) return;
    setGoing(true);
    if (demo) timers.current.push(window.setTimeout(() => setGoing(false), NAV_DELAY + DEMO_RESET));
    else timers.current.push(window.setTimeout(() => { window.location.href = ORDER_URL; }, NAV_DELAY));
  };

  return (
    <a
      href={ORDER_URL}
      onClick={onClick}
      className={`${s.root} ${size === 'hero' ? s.hero : s.header}`}
      data-going={going || undefined}
      aria-label={label}
    >
      {size === 'hero' && (
        <span className={s.photo} aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/product-canvas-tote-detail.webp" alt="" />
        </span>
      )}
      <span className={s.panel}>
        <span className={s.labelBox}>
          <span className={s.labelA}>{label}</span>
          <span className={s.labelB} aria-hidden>{label}</span>
          <span className={s.labelGo} aria-hidden>Opening…</span>
        </span>
        <span className={s.arrow}><Arrow /></span>
      </span>
    </a>
  );
}
