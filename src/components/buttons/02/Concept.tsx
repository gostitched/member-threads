'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

/**
 * Concept 02, after Vooban's two-part contact button, as the next step of
 * today's blue tab with a white square: a blue label cell and a pale arrow
 * square. Hover: the two cells trade fills (pale slab rises in the label,
 * blue slab rises in the square 50ms later) while a thin blue bar draws
 * along the label's bottom edge. Click: that bar fills the label back up
 * to blue and the arrow runs out to the right and back in.
 */
const GO_MS = 620;
const RESET_MS = 1400;

function Arrow({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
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
      <span className={`${s.cell} ${s.label}`}>
        <span className={s.bar} aria-hidden />
        <span className={s.text}>{label}</span>
      </span>
      <span className={`${s.cell} ${s.icon}`} aria-hidden>
        <Arrow className={`${s.arrow} ${s.arrowA}`} />
        <Arrow className={`${s.arrow} ${s.arrowB}`} />
      </span>
    </a>
  );
}
