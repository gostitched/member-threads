'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import StripeFrame from './StripeFrame';
import s from './Concept.module.css';

/**
 * 03 · Striped frame (after Plnty's "Apply now").
 * A bold blue button inside a marching blue-and-paper striped squircle edge.
 * Hover thickens the edge with a springy overshoot; click pumps it once more
 * and speeds the stripes up, then opens the order form. The hero version is
 * the big button on its own; the header version is a calm pill whose striped edge only shows on hover.
 */
export default function Concept({ label = 'Start Order', size = 'hero', demo = false }: ConceptProps) {
  const [fired, setFired] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!demo && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
    e.preventDefault();
    if (fired) return;
    setFired(true);
    const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
    if (demo) later(() => setFired(false), 650 + 1400);
    else later(() => { window.location.href = ORDER_URL; }, 650);
  };

  const button = (
    <a href={ORDER_URL} className={s.btn} data-fired={fired || undefined} onClick={onClick}>
      <StripeFrame className={s.frame} stripe={size === 'hero' ? 0.15 : 0.2} />
      <span className={s.face}>
        <span>{label}</span>
        <svg className={s.icon} viewBox="0 0 24 24" aria-hidden focusable="false">
          <path d="M6 18 18 6M8.5 6H18v9.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );

  if (size === 'header') return <div className={`${s.root} ${s.header}`}>{button}</div>;

  return <div className={`${s.root} ${s.hero}`}>{button}</div>;
}
