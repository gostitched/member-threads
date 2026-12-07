'use client';

import { useCallback, useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { SplitText } from 'gsap/SplitText';
import { CLOSING, HERO, ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

gsap.registerPlugin(CustomEase, SplitText);

/* Mecha's timings, unchanged. menuEase is their CustomEase path. */
const MENU = CustomEase.create('order05Menu', 'M0,0 C0.82,0 0.18,1 1,1');
const DUR_FADER = 0.4;
const DUR_BG = 0.9;
const DUR_REVEAL = 1;
const STAG = 0.08;
const HOODIE = '/photos/signature-hoodie.webp';
const DEMO_DONE = 'This would open the order form';
const PRIMARY = 'Continue to the order form';

/**
 * 05 · Order panel (after Mecha Capital).
 * The button is a blue block whose ink fill rises from the bottom on hover.
 * Clicking it raises a full-screen blue panel from below over a soft paper
 * veil; the heading and lines rise through line masks, then the
 * order button, the divider and Close follow. A line drawing of a hoodie
 * floats on the right where Mecha spins its 3D monogram. Close or Esc sends
 * the whole panel back down and restores everything.
 */
export default function Concept({ label = 'Start Order', size = 'hero', demo = false }: ConceptProps) {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [done, setDone] = useState(false);
  const fid = `hoodie05${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const titleId = `${fid}t`;

  const trigger = useRef<HTMLAnchorElement>(null);
  const modal = useRef<HTMLDivElement>(null);
  const ctx = useRef<gsap.Context | null>(null);
  const state = useRef<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const split = useRef<SplitText | null>(null);
  const sway = useRef<gsap.core.Tween | null>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const timers = useRef<number[]>([]);
  const prevOverflow = useRef('');

  useEffect(() => setMounted(true), []);

  /* Set up the hidden states once the portal exists; revert all on unmount. */
  useEffect(() => {
    const m = modal.current;
    if (!mounted || !m) return;
    const img = new Image();
    img.src = HOODIE;
    ctx.current = gsap.context(() => {
      gsap.set(m, { display: 'none', pointerEvents: 'none' });
    }, m);
    return () => {
      timers.current.forEach(clearTimeout);
      split.current?.revert();
      ctx.current?.revert();
      if (state.current !== 'closed') document.documentElement.style.overflow = prevOverflow.current;
      state.current = 'closed';
    };
  }, [mounted]);

  const q = (sel: string) => modal.current!.querySelector(sel) as HTMLElement;
  const qa = (sel: string) => Array.from(modal.current!.querySelectorAll(sel)) as HTMLElement[];

  const open = useCallback(() => {
    const m = modal.current;
    if (!m || !ctx.current || state.current !== 'closed') return;
    state.current = 'opening';
    setIsOpen(true);
    prevOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    ctx.current.add(() => {
      gsap.set(m, { display: 'block', pointerEvents: 'auto', opacity: 1 });
      const fader = q(`.${s.fader}`);
      const bg = q(`.${s.bg}`);
      const wrap = q(`.${s.wrap}`);
      const side = q(`.${s.side} .${s.visual}`);
      const art = q(`.${s.visual} svg`);
      const divider = q(`.${s.divider}`);
      const close = q(`.${s.close}`);
      const clips = qa(`.${s.clip}`);
      const clipKids = clips.map((c) => c.firstElementChild as HTMLElement);
      gsap.set(wrap, { yPercent: 0 });
      m.focus({ preventScroll: true });

      if (reduce) {
        gsap.set(bg, { yPercent: 0 });
        gsap.set([fader], { opacity: 1 });
        gsap.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.25, onComplete: () => { state.current = 'open'; } });
        return;
      }

      /* Clipped line reveal, built the way Mecha does it: split into lines,
         wrap each line's content and push it 150% below its own mask. */
      split.current = SplitText.create(qa('[data-lines]'), { type: 'lines' });
      const inners = split.current.lines.map((line) => {
        const inner = document.createElement('span');
        inner.style.display = 'block';
        inner.append(...Array.from(line.childNodes));
        line.append(inner);
        (line as HTMLElement).style.clipPath = 'inset(-0.2em -0.2em -0.3em -0.2em)';
        return inner;
      });
      clips.forEach((c) => { c.style.overflow = 'hidden'; });

      gsap.set(inners, { yPercent: 150 });
      gsap.set(clipKids, { yPercent: 150 });
      gsap.set(divider, { scaleY: 0 });
      gsap.set(close, { opacity: 0, x: '3rem' });
      gsap.set(bg, { yPercent: 100 });
      gsap.set(side, { yPercent: 100, opacity: 0 });
      gsap.set(art, { rotation: -14, scale: 0.9, transformOrigin: '50% 60%' });

      const nameDelay = 0.25 + DUR_BG * 0.4;
      const restDelay = nameDelay + inners.length * STAG + 0.1;
      const rest = { duration: DUR_REVEAL, ease: MENU };

      tl.current = gsap.timeline({ onComplete: () => { state.current = 'open'; } })
        .fromTo(fader, { opacity: 0 }, { opacity: 1, duration: DUR_FADER, ease: 'power2.inOut' }, 0)
        .to(bg, { yPercent: 0, duration: DUR_BG, ease: MENU }, 0.15)
        .to(side, { yPercent: 0, opacity: 1, duration: DUR_BG, ease: MENU }, 0.25)
        .to(art, { rotation: 0, scale: 1, duration: 2.4, ease: 'power3.out' }, 0.25)
        .to(inners, { yPercent: 0, duration: DUR_REVEAL, ease: MENU, stagger: STAG }, nameDelay)
        .to(clipKids, { yPercent: 0, ...rest, onComplete: () => clips.forEach((c) => { c.style.overflow = ''; }) }, restDelay)
        .to(divider, { scaleY: 1, ...rest }, restDelay)
        .to(close, { x: 0, opacity: 1, ...rest }, restDelay);

      /* Mecha's model never stops moving; the drawing drifts the same way. */
      sway.current = gsap.to(art, { rotation: 2.2, y: '-2%', duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.65 });
    });
  }, []);

  const close = useCallback(() => {
    const m = modal.current;
    if (!m || !ctx.current || (state.current !== 'open' && state.current !== 'opening')) return;
    state.current = 'closing';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const reset = () => {
      sway.current?.kill();
      sway.current = null;
      split.current?.revert();
      split.current = null;
      gsap.killTweensOf(m.querySelectorAll('*'));
      gsap.set(m.querySelectorAll('*'), { clearProps: 'all' });
      gsap.set(m, { display: 'none', pointerEvents: 'none', opacity: 1 });
      document.documentElement.style.overflow = prevOverflow.current;
      state.current = 'closed';
      setIsOpen(false);
      setDone(false);
      trigger.current?.focus({ preventScroll: true });
    };

    ctx.current.add(() => {
      tl.current?.kill();
      tl.current = null;
      sway.current?.kill();
      gsap.killTweensOf(m.querySelectorAll('*'));
      if (reduce) {
        gsap.to(m, { opacity: 0, duration: 0.25, onComplete: reset });
        return;
      }
      /* Mecha: panel and content leave downward together; the veil lifts at
         80% of the slide, and everything resets when it has gone. */
      gsap.to([q(`.${s.wrap}`), q(`.${s.bg}`)], { yPercent: 100, duration: DUR_BG, ease: MENU });
      gsap.to(q(`.${s.fader}`), { opacity: 0, duration: DUR_FADER, ease: 'power2.inOut', delay: DUR_BG * 0.8, onComplete: reset });
    });
  }, []);

  /* Esc closes; Tab stays inside the panel while it is open. */
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab' || !modal.current) return;
      const f = Array.from(modal.current.querySelectorAll<HTMLElement>('a[href], button'));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === modal.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  const onTrigger = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!demo && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
    e.preventDefault();
    open();
  };

  const onPrimary = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!demo) return; /* real link: go to the order form */
    e.preventDefault();
    if (done) return;
    setDone(true);
    timers.current.push(window.setTimeout(close, 1300));
  };

  const icon = (
    <svg className={s.icon} viewBox="0 0 20 14" aria-hidden focusable="false">
      <path className={s.stem} d="M1 7h17" />
      <path d="M18.5 1v12" />
    </svg>
  );

  return (
    <>
      <a
        ref={trigger}
        href={ORDER_URL}
        className={`${s.trigger} ${size === 'header' ? s.header : ''}`}
        data-open={isOpen || undefined}
        aria-haspopup="dialog"
        onClick={onTrigger}
      >
        {size === 'header' ? <><span>{label}</span>{icon}</> : <>{icon}<span>{label}</span></>}
      </a>

      {mounted && createPortal(
        <div ref={modal} className={s.modal} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1}>
          <div className={s.fader} />
          <div className={s.bg} />
          <div className={s.wrap}>
            <button type="button" className={s.close} onClick={close}>
              <span>Close</span>
              {icon}
            </button>
            <div className={s.main}>
              <div className={s.inner}>
                <h2 id={titleId} className={s.title} data-lines="">Start your order</h2>
                <div className={s.copy}>
                  <p data-lines="">{HERO.line}</p>
                  <p data-lines="">{CLOSING.line}</p>
                </div>
                <div className={`${s.clip} ${s.full}`}>
                  <a href={ORDER_URL} className={s.primary} data-done={done || undefined} onClick={onPrimary} aria-live="polite">
                    <svg className={s.icon} viewBox="0 0 20 20" aria-hidden focusable="false">
                      <path d="M3 17 17 3M6 3h11v11" />
                    </svg>
                    <span>{done ? DEMO_DONE : PRIMARY}</span>
                  </a>
                </div>
              </div>
            </div>
            <div className={s.divider} />
            <div className={s.side}>
              <div className={s.visual}>
                <svg viewBox="0 0 1445 1445" aria-hidden focusable="false">
                  <defs>
                    <filter id={fid} colorInterpolationFilters="sRGB">
                      <feColorMatrix type="matrix" values="0 0 0 0 0.957  0 0 0 0 0.953  0 0 0 0 0.941  -1 0 0 1 0" />
                      <feMorphology operator="dilate" radius="1.6" />
                    </filter>
                  </defs>
                  <image href={HOODIE} width="1445" height="1445" filter={`url(#${fid})`} />
                </svg>
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
