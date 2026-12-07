'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

/**
 * 09 — Outline (after Native's CTA, whose stroked SVG polygon morphs between
 * predefined geometries on pointer enter / leave with a soft spring).
 * Rest: a dark button in front of a large blue running-stitch outline: a
 * narrow panel crossed with a wide one. Hover enter / leave: the outline
 * refolds to the next configuration (mirrored, then a long "bow" shape),
 * and the stitches run faster. Click: it snaps open into a clean frame
 * around the headline. Header: a plain dark button whose small outline icon
 * does the same.
 */

// Every configuration has the same 14 vertices in the same roles, in a 1000 × 420 box.
type Pts = number[];
const A: Pts = [0, 0, 80, 0, 155, 0, 188, 420, 600, 420, 1000, 420, 1000, 330, 1000, 200, 1000, 0, 900, 0, 500, 0, 278, 0, 8, 420, 0, 330];
const B: Pts = A.map((v, i) => (i % 2 === 0 ? 1000 - v : v));
const C: Pts = [0, 111, 52, 131, 131, 131, 293, 420, 581, 420, 897, 288, 974, 288, 1000, 240, 1000, 111, 942, 132, 490, 0, 386, 0, 29, 291, 0, 240];
const D: Pts = C.map((v, i) => (i % 2 === 0 ? 1000 - v : v));
const OPEN: Pts = [0, 0, 0, 140, 0, 280, 0, 420, 500, 420, 1000, 420, 1000, 280, 1000, 140, 1000, 0, 800, 0, 600, 0, 400, 0, 200, 0, 0, 0];
const CYCLE = [A, B, C, D];

const toD = (p: Pts, sx = 1, sy = 1) => {
  let d = '';
  for (let i = 0; i < p.length; i += 2) d += `${i ? 'L' : 'M'}${(p[i] * sx).toFixed(1)} ${(p[i + 1] * sy).toFixed(1)}`;
  return `${d}Z`;
};

export default function Concept({ label = 'Start Order', size = 'hero', demo = false }: ConceptProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const morph = useRef<{ to: (p: Pts, dur?: number, ease?: string) => void } | null>(null);
  const step = useRef(0);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);

  // Header icon is drawn in a 30 × 20 box; the big shape in the 1000 × 420 one.
  const sx = size === 'hero' ? 1 : 30 / 1000;
  const sy = size === 'hero' ? 1 : 20 / 420;

  useEffect(() => {
    const path = pathRef.current!;
    const cur = A.slice();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const proxy = { t: 0 };
    let from = cur.slice(), target = cur.slice();
    const render = () => {
      for (let i = 0; i < cur.length; i++) cur[i] = from[i] + (target[i] - from[i]) * proxy.t;
      path.setAttribute('d', toD(cur, sx, sy));
    };
    morph.current = {
      to(p, dur = 1.1, ease = 'elastic.out(1, 0.75)') {
        gsap.killTweensOf(proxy);
        from = cur.slice();
        target = p;
        proxy.t = 0;
        if (reduce.matches) { proxy.t = 1; render(); return; }
        // Reference: spring (stiffness 200, damping 20, mass 0.5) — a light, slightly springy settle.
        gsap.to(proxy, { t: 1, duration: dur, ease, onUpdate: render });
      },
    };
    return () => { gsap.killTweensOf(proxy); morph.current = null; };
  }, [sx, sy]);

  useEffect(() => {
    const t = timers.current;
    const b = btnRef.current;
    return () => { t.forEach(clearTimeout); if (b) gsap.killTweensOf(b); };
  }, []);

  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
  const next = () => {
    step.current = (step.current + 1) % CYCLE.length;
    morph.current?.to(CYCLE[step.current]);
  };
  const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const onEnter = () => { if (busy.current || !fine()) return; wrapRef.current?.classList.add(s.hot); next(); };
  const onLeave = () => { if (busy.current || !fine()) return; wrapRef.current?.classList.remove(s.hot); next(); };
  // Touch: pressing refolds once, like a hover.
  const onDown = () => { if (busy.current || fine()) return; wrapRef.current?.classList.add(s.hot); next(); };

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const btn = btnRef.current!;
    btn.classList.add(s.pressed);
    wrapRef.current?.classList.add(s.hot);
    // Snap open: a quick back-out into a clean frame.
    morph.current?.to(OPEN, 0.55, 'back.out(1.6)');
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(btn, { scale: 0.94 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', clearProps: 'scale' });
    }
    if (!demo) { later(() => { window.location.href = ORDER_URL; }, 600); return; }
    later(() => {
      btn.classList.remove(s.pressed);
      if (!(btn.matches(':hover') && fine())) wrapRef.current?.classList.remove(s.hot);
      step.current = 0;
      morph.current?.to(A, 1.2);
      later(() => { busy.current = false; }, 500);
    }, 600 + 1300);
  };

  const icon = (
    <svg className={size === 'hero' ? s.shape : s.mini} viewBox={size === 'hero' ? '0 0 1000 420' : '0 0 30 20'} preserveAspectRatio="none" aria-hidden>
      <path ref={pathRef} d={toD(A, sx, sy)} />
    </svg>
  );

  return (
    <span ref={wrapRef} className={`${s.wrap} ${size === 'hero' ? s.hero : s.header}`}>
      {size === 'hero' && icon}
      <a
        ref={btnRef}
        href={ORDER_URL}
        className={s.btn}
        onClick={onClick}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onPointerDown={onDown}
        onFocus={() => { if (!busy.current) { wrapRef.current?.classList.add(s.hot); next(); } }}
        onBlur={() => { if (!busy.current) wrapRef.current?.classList.remove(s.hot); }}
      >
        {size === 'header' && icon}
        <span>{label}</span>
      </a>
    </span>
  );
}
