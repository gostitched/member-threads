'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

/**
 * Concept 01, after Vooban's accent button: a blue label cell and a separate
 * blue arrow square. Hover: an ink slab rises from below inside each cell
 * while the blue layer shrinks behind it (the arrow square trails by 50ms).
 * Click: a fresh blue slab rises over the ink and the arrow leaves up-right
 * as a new one slides in, then we go to the order form.
 */
const GO_MS = 650;
const RESET_MS = 1400;

function Arrow({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M7 17 17 7M8.5 7H17v8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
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
        <span className={s.flash} aria-hidden />
        <span className={s.text}>{label}</span>
      </span>
      <span className={`${s.cell} ${s.icon}`} aria-hidden>
        <span className={s.flash} />
        <Arrow className={`${s.arrow} ${s.arrowOut}`} />
        <Arrow className={`${s.arrow} ${s.arrowIn}`} />
      </span>
    </a>
  );
}
