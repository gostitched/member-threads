'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

/**
 * 08 — Orbit (after Joinvoy's "Come join us" photo ring).
 * Rest: an outlined pill inside a loose ring of eight round photos that
 * travel clockwise and stay upright (x = r·cos(a + i·2π/8), y = r·sin(...),
 * one lap every 72s, frame delta capped at 50ms), revealed with the
 * reference's opacity / blur / tilt / scale entrance. Hover: the ring
 * tightens and speeds up. Click: the ring pulls in hard around the button
 * and whips half a turn. Header: a clean pill with a photo that peeks out.
 */

const PHOTOS = [
  '/photos/detail-chenille-numerals.webp',
  '/photos/hero-chai-tote-door.webp',
  '/photos/chenille.webp',
  '/photos/signature-hoodie.webp',
  '/photos/detail-embroidery-satin.webp',
  '/photos/product-polo-pique-flatlay.webp',
  '/photos/detail-knit-stack-trio.webp',
  '/photos/detail-varsity-stripe-cuff.webp',
];
const N = PHOTOS.length;
const REST_SPEED = (Math.PI * 2) / 72;
const HOVER_SPEED = (Math.PI * 2) / 14;

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Concept({ label = 'Start Order', size = 'hero', demo = false }: ConceptProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const peekRef = useRef<HTMLSpanElement>(null);
  const api = useRef<{ hover: (on: boolean) => void; click: () => void; reset: () => void } | null>(null);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);

  useEffect(() => {
    if (size !== 'hero') return;
    const wrap = wrapRef.current!;
    const ring = ringRef.current!;
    const nodes = Array.from(ring.children) as HTMLElement[];
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqPhone = window.matchMedia('(width <= 640px)');

    // Live ring state; gsap tweens these numbers, the RAF loop draws them.
    const st = { angle: -Math.PI / 2, speed: REST_SPEED, tight: 1, reveal: 0 };
    let rx = 0, ry = 0;
    const measure = () => {
      const vw = window.innerWidth / 100;
      // A loose ellipse around the button, kept inside the viewport.
      if (mqPhone.matches) { rx = 37 * vw; ry = 34 * vw; } else { rx = Math.min(26 * vw, 420); ry = Math.min(12.5 * vw, 210); }
    };
    measure();

    const draw = () => {
      for (let i = 0; i < N; i++) {
        const a = st.angle + (i * Math.PI * 2) / N;
        // Entrance per photo, top first (reference: heightRank = (1 − cos(i·2π/8)) / 2).
        const rank = (1 - Math.cos((i * Math.PI * 2) / N)) / 2;
        const q0 = Math.min(1, Math.max(0, 1.6 * st.reveal - 0.6 * rank));
        const q = 1 - (1 - q0) * (1 - q0);
        const el = nodes[i];
        el.style.transform = `translate3d(${rx * st.tight * Math.cos(a)}px, ${ry * st.tight * Math.sin(a)}px, 0) perspective(600px) rotateX(${10 * (1 - q)}deg) scale(${0.8 + 0.2 * q})`;
        el.style.opacity = String(q);
        el.style.filter = q < 1 ? `blur(${24 * (1 - q)}px)` : '';
      }
    };

    let raf = 0, last = 0, visible = false;
    const tick = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      if (!mqReduce.matches) st.angle += st.speed * dt;
      draw();
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    draw();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        start();
        if (st.reveal < 1) gsap.to(st, { reveal: 1, duration: mqReduce.matches ? 0.01 : 1.4, ease: 'none' });
      } else stop();
    });
    io.observe(wrap);
    const onVis = () => (document.hidden ? stop() : start());
    const onResize = () => { measure(); draw(); };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onResize);

    api.current = {
      hover(on) {
        wrap.classList.toggle(s.hot, on);
        if (mqReduce.matches) return;
        gsap.to(st, { speed: on ? HOVER_SPEED : REST_SPEED, tight: on ? 0.86 : 1, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
      },
      click() {
        wrap.classList.add(s.hot);
        if (mqReduce.matches) return;
        gsap.killTweensOf(st, 'tight,speed');
        gsap.timeline()
          .to(st, { tight: 0.42, duration: 0.45, ease: 'power3.in' })
          .to(st, { angle: `+=${Math.PI}`, duration: 0.65, ease: 'power3.inOut' }, 0)
          .to(st, { tight: 0.5, duration: 0.25, ease: 'power2.out' }, 0.45);
      },
      reset() {
        wrap.classList.remove(s.hot);
        if (mqReduce.matches) return;
        gsap.to(st, { tight: 1, speed: REST_SPEED, duration: 1.1, ease: 'elastic.out(1, 0.6)', overwrite: 'auto' });
      },
    };

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      gsap.killTweensOf(st);
      api.current = null;
    };
  }, [size]);

  useEffect(() => {
    const t = timers.current;
    const p = peekRef.current;
    return () => { t.forEach(clearTimeout); if (p) gsap.killTweensOf(p); };
  }, []);

  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
  const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Header click: the peeking photo makes one lap around the button, like the ring.
  const lap = () => {
    const p = peekRef.current, b = btnRef.current;
    if (!p || !b) return;
    p.classList.add(s.on);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bw = b.offsetWidth, bh = b.offsetHeight, pw = p.offsetWidth;
    const rxh = bw / 2 + pw * 0.35, ryh = bh / 2 + pw * 0.2;
    const o = { a: Math.PI };
    p.style.transition = 'none';
    gsap.to(o, {
      a: Math.PI * 3, duration: 0.65, ease: 'power2.inOut',
      onUpdate: () => { p.style.transform = `translate(${bw / 2 - pw / 2 + rxh * Math.cos(o.a)}px, ${ryh * Math.sin(o.a)}px) scale(1)`; },
      onComplete: () => { p.style.transition = ''; p.style.transform = ''; },
    });
  };

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const btn = btnRef.current!;
    btn.classList.add(s.pressed);
    if (size === 'hero') api.current?.click(); else lap();
    if (!demo) { later(() => { window.location.href = ORDER_URL; }, 650); return; }
    later(() => {
      btn.classList.remove(s.pressed);
      peekRef.current?.classList.remove(s.on);
      const hovering = btn.matches(':hover') && fine();
      if (hovering) api.current?.hover(true); else api.current?.reset();
      later(() => { busy.current = false; }, 400);
    }, 650 + 1300);
  };

  const onEnter = () => { if (!busy.current && fine()) api.current?.hover(true); };
  const onLeave = () => { if (!busy.current && fine()) api.current?.hover(false); };
  const onDown = () => { if (!fine() && !busy.current) api.current?.hover(true); };
  const onUp = () => { if (!fine() && !busy.current) api.current?.hover(false); };

  return (
    <span ref={wrapRef} className={`${s.wrap} ${size === 'hero' ? s.hero : s.header}`}>
      {size === 'hero' && (
        <span ref={ringRef} className={s.ring} aria-hidden>
          {PHOTOS.map((src) => (
            <span key={src} className={s.photo} style={{ opacity: 0 }}>
              <span className={s.photoInner}><img src={src} alt="" draggable={false} /></span>
            </span>
          ))}
        </span>
      )}
      {size === 'header' && (
        <span ref={peekRef} className={s.peek} aria-hidden>
          <img src={PHOTOS[0]} alt="" draggable={false} />
        </span>
      )}
      <a
        ref={btnRef}
        href={ORDER_URL}
        className={s.btn}
        onClick={onClick}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onFocus={() => api.current?.hover(true)}
        onBlur={() => { if (!busy.current) api.current?.hover(false); }}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <span>{label}</span>
        <span className={s.arrow} aria-hidden><Arrow /></span>
      </a>
    </span>
  );
}
