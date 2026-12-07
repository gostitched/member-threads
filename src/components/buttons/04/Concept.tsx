'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

/**
 * Concept 04, after Effortel's pre-footer CTA: a wide blue bar with an ink
 * arrow block on its right end. Hover: the whole row slides right by one
 * block, so the arrow block appears at the left end while the right one
 * leaves, and the outline around the bar widens. Click: the left arrow block
 * sweeps across the bar in ink, then we go to the order form.
 */
const GO_MS = 640;
const RESET_MS = 1400;

function Arrow() {
  return (
    <svg className={s.arrow} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export default function Concept({ label = 'Start Order', size = 'hero', demo = false }: ConceptProps) {
  const [phase, setPhase] = useState<'rest' | 'go'>('rest');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => { if (e.persisted) setPhase('rest'); };
    window.addEventListener('pageshow', onShow);
    const t = timers.current;
    return () => { window.removeEventListener('pageshow', onShow); t.forEach(clearTimeout); };
  }, []);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!demo && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) return;
    e.preventDefault();
    if (phase === 'go') return;
    setPhase('go');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timers.current.push(window.setTimeout(() => {
      if (!demo) { window.location.href = ORDER_URL; return; }
      timers.current.push(window.setTimeout(() => setPhase('rest'), RESET_MS));
    }, reduce ? 200 : GO_MS));
  };

  return (
    <a href={ORDER_URL} className={s.root} data-size={size} data-phase={phase} onClick={onClick}>
      <span className={s.track}>
        <span className={`${s.icon} ${s.hidden}`} aria-hidden><Arrow /></span>
        <span className={s.text}><span className={s.label}>{label}</span></span>
        <span className={s.icon} aria-hidden><Arrow /></span>
        <span className={s.wipe} aria-hidden />
      </span>
    </a>
  );
}
