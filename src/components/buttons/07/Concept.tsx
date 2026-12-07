'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

/**
 * 07 — Patches (after Get Hyped's cursor stickers).
 * Rest: an outlined button. Hover (hero): moving the cursor near the button
 * drops embroidered patches that bounce in with an elastic scale, drift with
 * the cursor and shrink away. Click: a burst of patches erupts from the
 * button and piles up around it. Header: one patch pops out of the corner.
 */

const MARK = '/logos/stitched-mark.svg';
const PHOTOS = [
  '/photos/detail-embroidery-satin.webp',
  '/photos/chenille.webp',
  '/photos/detail-chenille-numerals.webp',
  '/photos/signature-hoodie.webp',
  '/photos/detail-varsity-stripe-cuff.webp',
  '/photos/product-canvas-tote-detail.webp',
];
// Round-robin pool, like the reference's four logo colours.
const POOL: { src: string; cls: string }[] = [
  { src: MARK, cls: s.patchMark },
  { src: PHOTOS[0], cls: s.patchPhoto },
  { src: MARK, cls: s.patchBlue },
  { src: PHOTOS[1], cls: `${s.patchPhoto} ${s.patchInk}` },
  { src: PHOTOS[2], cls: s.patchPhoto },
  { src: MARK, cls: `${s.patchMark} ${s.patchInk}` },
  { src: PHOTOS[3], cls: `${s.patchPhoto} ${s.patchInk}` },
  { src: MARK, cls: s.patchBlue },
  { src: PHOTOS[4], cls: s.patchPhoto },
  { src: PHOTOS[5], cls: `${s.patchPhoto} ${s.patchInk}` },
];
const MAX_LIVE = 16;

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Concept({ label = 'Start Order', size = 'hero', demo = false }: ConceptProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const fieldRef = useRef<HTMLSpanElement>(null);
  const headPatchRef = useRef<HTMLSpanElement>(null);
  const api = useRef<{ burst: () => number; clear: () => void } | null>(null);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);

  useEffect(() => {
    if (size !== 'hero') return;
    const field = fieldRef.current!;
    const btn = btnRef.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const live: { el: HTMLElement; tl: gsap.core.Timeline }[] = [];
    let idx = 0;

    const make = () => {
      const p = POOL[idx];
      idx = (idx + 1) % POOL.length;
      const el = document.createElement('span');
      el.className = `${s.patch} ${p.cls}`;
      el.setAttribute('aria-hidden', 'true');
      const img = document.createElement('img');
      img.src = p.src; img.alt = ''; img.draggable = false;
      el.appendChild(img);
      const k = (0.8 + Math.random() * 0.35).toFixed(2);
      el.style.width = el.style.height = `calc(var(--p, 5.2vw) * ${k})`;
      field.appendChild(el);
      return el;
    };
    const drop = (el: HTMLElement, tl: gsap.core.Timeline) => {
      const i = live.findIndex((x) => x.el === el);
      if (i >= 0) live.splice(i, 1);
      tl.kill();
      gsap.killTweensOf(el);
      el.remove();
    };
    const track = (el: HTMLElement, tl: gsap.core.Timeline) => {
      live.push({ el, tl });
      while (live.length > MAX_LIVE) { const o = live[0]; drop(o.el, o.tl); }
    };

    // Cursor spawn: the reference's mechanics (distance travelled, elastic in, drift 4x the delta, back.in shrink).
    const spawn = (x: number, y: number, dx: number, dy: number) => {
      const el = make();
      const tl = gsap.timeline({ onComplete: () => drop(el, tl) });
      tl.fromTo(el, { xPercent: -50 + (Math.random() - 0.5) * 60, yPercent: -50 + (Math.random() - 0.5) * 20, scale: 1.3 },
        { scale: 1, ease: 'elastic.out(2, 0.6)', duration: 0.6 });
      tl.fromTo(el, { x, y, rotation: (Math.random() - 0.5) * 30 },
        { x: `+=${dx * 4}`, y: `+=${dy * 4}`, rotation: (Math.random() - 0.5) * 30, ease: 'power4.out', duration: 1.5 }, '<');
      tl.to(el, { scale: 0, duration: 0.3, delay: 0.5, ease: 'back.in(1.5)' });
      track(el, tl);
    };

    let ox = 0, oy = 0, seeded = false, incr = 0;
    const onMove = (e: PointerEvent) => {
      if (busy.current || e.pointerType !== 'mouse') return;
      const r = field.getBoundingClientRect();
      const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      if (!inside) { seeded = false; return; }
      if (!seeded) { ox = e.clientX; oy = e.clientY; seeded = true; return; }
      incr += Math.abs(e.clientX - ox) + Math.abs(e.clientY - oy);
      if (incr > r.width / 5) {
        incr = 0;
        spawn(e.clientX - r.left, e.clientY - r.top, e.clientX - ox, e.clientY - oy);
      }
      ox = e.clientX; oy = e.clientY;
    };
    if (fine && !reduce) window.addEventListener('pointermove', onMove, { passive: true });

    // Click: a burst of patches thrown out of the button that settle into a pile around it.
    const burst = () => {
      const r = field.getBoundingClientRect();
      const b = btn.getBoundingClientRect();
      const cx = b.left + b.width / 2 - r.left;
      const cy = b.top + b.height / 2 - r.top;
      const n = 10;
      for (let i = 0; i < n; i++) {
        const el = make();
        const a = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const tx = cx + Math.cos(a) * r.width * (0.26 + Math.random() * 0.16);
        const ty = cy + Math.sin(a) * r.height * (0.3 + Math.random() * 0.1);
        const tl = gsap.timeline();
        if (reduce) {
          gsap.set(el, { x: tx, y: ty, xPercent: -50, yPercent: -50, rotation: (Math.random() - 0.5) * 30, opacity: 0 });
          tl.to(el, { opacity: 1, duration: 0.25, delay: i * 0.03 });
        } else {
          gsap.set(el, { x: cx, y: cy, xPercent: -50, yPercent: -50, scale: 0, rotation: (Math.random() - 0.5) * 120 });
          tl.to(el, { x: tx, y: ty, duration: 0.6, ease: 'power3.out', delay: i * 0.025 })
            .to(el, { scale: 1, rotation: (Math.random() - 0.5) * 30, duration: 0.65, ease: 'elastic.out(1.6, 0.55)' }, '<');
        }
        track(el, tl);
      }
      if (!reduce) gsap.fromTo(btn, { scale: 0.93 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1.4, 0.5)', clearProps: 'scale' });
      return 900;
    };
    const clear = () => {
      [...live].forEach(({ el, tl }) => {
        tl.kill();
        gsap.to(el, { scale: 0, opacity: 0, duration: reduce ? 0.2 : 0.35, ease: 'back.in(1.5)', delay: Math.random() * 0.15, onComplete: () => drop(el, tl) });
      });
    };
    api.current = { burst, clear };

    return () => {
      window.removeEventListener('pointermove', onMove);
      live.forEach(({ el, tl }) => { tl.kill(); gsap.killTweensOf(el); el.remove(); });
      live.length = 0;
      gsap.killTweensOf(btn);
      api.current = null;
    };
  }, [size]);

  useEffect(() => {
    const t = timers.current;
    const hp = headPatchRef.current;
    return () => { t.forEach(clearTimeout); if (hp) gsap.killTweensOf(hp); };
  }, []);

  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const btn = btnRef.current!;
    btn.classList.add(s.pressed);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dur = 500;
    if (size === 'hero' && api.current) {
      dur = api.current.burst();
    } else if (headPatchRef.current) {
      const hp = headPatchRef.current;
      hp.classList.add(s.on);
      if (!reduce) gsap.fromTo(hp, { scale: 1.7, rotation: -70 }, { scale: 1, rotation: -12, duration: 0.55, ease: 'elastic.out(1.5, 0.5)' });
    }
    later(() => btn.classList.remove(s.pressed), 220);
    if (!demo) {
      later(() => { window.location.href = ORDER_URL; }, Math.min(dur, 650));
      return;
    }
    later(() => {
      api.current?.clear();
      const hp = headPatchRef.current;
      if (hp) { gsap.set(hp, { clearProps: 'transform' }); hp.classList.remove(s.on); }
      later(() => { busy.current = false; }, 450);
    }, dur + 1400);
  };

  return (
    <span className={`${s.wrap} ${size === 'hero' ? s.hero : s.header}`}>
      {size === 'hero' && <span ref={fieldRef} className={s.field} aria-hidden />}
      <a ref={btnRef} href={ORDER_URL} className={s.btn} onClick={onClick}>
        <span>{label}</span>
        <span className={s.icon} aria-hidden><Arrow /></span>
      </a>
      {size === 'header' && (
        <span ref={headPatchRef} className={`${s.patch} ${s.patchMark} ${s.headerPatch}`} aria-hidden>
          <img src={MARK} alt="" draggable={false} />
        </span>
      )}
    </span>
  );
}
