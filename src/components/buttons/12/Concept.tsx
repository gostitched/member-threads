'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

/**
 * Concept 12, ported from the Details Vault "Arrow Shift Button" (button-05).
 * A blue-tinted glass pill: on hover (or keyboard focus, or a touch press) the
 * right arrow exits through the clipped edge, a second arrow enters from the
 * left 80ms later, the label shifts right, and only the blurred glass layer
 * compresses to scaleY(0.955) (620ms, cubic-bezier(0.2, 1, 0.25, 1)). The
 * core interaction is pure CSS, as in the source.
 *
 * Click: holds the shifted state, the glass squeezes and springs back and the
 * content nudges and settles (560ms), then the order form opens.
 */
const NAV_DELAY = 560;
const DEMO_RESET = 1400;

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
      className={`${s.root} ${size === 'hero' ? s.hero : ''}`}
      data-going={going || undefined}
    >
      <span className={s.glass} aria-hidden="true" />
      <span className={s.content}>
        <span className={s.copy}>{label}</span>
      </span>
    </a>
  );
}
