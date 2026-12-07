'use client';

import { useEffect, useId, useRef, useState, type FocusEvent, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import StripeFrame from './StripeFrame';
import s from './Concept.module.css';

type State = 'rest' | 'open' | 'sent';

/**
 * 06 · Type to start (after Plnty's waitlist field).
 * A rounded blue field inside a marching striped edge. Visitors type what
 * they want made. Hover or focus thickens the edge with Plnty's springy overshoot. Enter or the Start Order
 * pill sends it: the field lifts away, "Opening your order…" rises in, the
 * stripes race, and the order form opens.
 * Header size: a compact pill that opens into the field on click.
 */
export default function Concept({ label = 'Start Order', size = 'hero', demo = false }: ConceptProps) {
  const header = size === 'header';
  const [state, setState] = useState<State>(header ? 'rest' : 'open');
  const [value, setValue] = useState('');
  const host = useRef<HTMLFormElement>(null);
  const face = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const go = useRef<HTMLAnchorElement>(null);
  const closedW = useRef(0);
  const timers = useRef<number[]>([]);
  const ctx = useRef<gsap.Context | null>(null);
  const id = useId();

  useEffect(() => {
    ctx.current = gsap.context(() => {}, host);
    return () => {
      timers.current.forEach(clearTimeout);
      ctx.current?.revert();
    };
  }, []);

  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header: widen the pill into the field (GSAP width tween), then focus. */
  const expand = () => {
    const f = face.current;
    if (!f || state !== 'rest') return;
    closedW.current = f.offsetWidth;
    const target = window.innerWidth <= 640 ? window.innerWidth * 0.54 : window.innerWidth * 0.2;
    setState('open');
    ctx.current?.add(() => {
      gsap.fromTo(f, { width: closedW.current }, { width: target, duration: reduce() ? 0 : 0.55, ease: 'expo.out' });
    });
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
  };

  const collapse = (refocus = false) => {
    const f = face.current;
    if (!header || !f) return;
    setValue('');
    setState('rest');
    ctx.current?.add(() => {
      gsap.to(f, {
        width: closedW.current || 'auto', duration: reduce() ? 0 : 0.45, ease: 'expo.out',
        onComplete: () => { gsap.set(f, { clearProps: 'width' }); },
      });
    });
    if (refocus) go.current?.focus({ preventScroll: true });
  };

  const send = () => {
    if (state === 'sent') return;
    setState('sent');
    input.current?.blur();
    const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
    if (!demo) { later(() => { window.location.href = ORDER_URL; }, 650); return; }
    later(() => {
      if (header) collapse();
      else { setValue(''); setState('open'); }
    }, 650 + 1300);
  };

  const onSubmit = (e: FormEvent) => { e.preventDefault(); send(); };

  const onGo = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!demo && (e.metaKey || e.ctrlKey || e.shiftKey)) return;
    e.preventDefault();
    if (header && state === 'rest') expand();
    else send();
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape' && header) { e.preventDefault(); collapse(true); }
  };

  /* Close the header field when focus leaves it empty. */
  const onBlur = (e: FocusEvent<HTMLFormElement>) => {
    if (!header || state !== 'open') return;
    const next = e.relatedTarget as Node | null;
    if (next && host.current?.contains(next)) return;
    if (!input.current?.value) collapse();
  };

  const arrow = (
    <svg className={s.arrow} viewBox="0 0 20 20" aria-hidden focusable="false">
      <path d="M3 10h13.5M11 4.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <form
      ref={host}
      className={`${s.host} ${header ? s.header : ''}`}
      data-state={state}
      onSubmit={onSubmit}
      onBlur={onBlur}
      noValidate
    >
      <StripeFrame className={s.frame} stripe={header ? 0.2 : 0.13} />
      <div ref={face} className={s.face}>
        {!header && (
          <svg className={s.tee} viewBox="0 0 24 24" aria-hidden focusable="false">
            <path d="M8.5 3.5 3.5 6 2 10l3 1.2V20.5h14V11.2l3-1.2L20.5 6l-5-2.5c-.6 1.5-1.9 2.3-3.5 2.3S9.1 5 8.5 3.5Z" />
          </svg>
        )}
        <span className={s.slot}>
          <label htmlFor={`${id}in`} className={s.srOnly}>What would you like made?</label>
          <input
            ref={input}
            id={`${id}in`}
            className={s.input}
            type="text"
            name="brief"
            autoComplete="off"
            enterKeyHint="go"
            placeholder="Hoodies for our club…"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            tabIndex={header && state === 'rest' ? -1 : 0}
            aria-hidden={header && state === 'rest' ? true : undefined}
          />
        </span>
        <a
          ref={go}
          href={ORDER_URL}
          className={s.go}
          onClick={onGo}
          aria-label={header && state !== 'rest' ? label : undefined}
          aria-expanded={header ? state !== 'rest' : undefined}
        >
          <span className={s.goLabel}>{label}</span>
          {arrow}
        </a>
      </div>
      <span className={s.sent} aria-live="polite">{state === 'sent' ? <>Opening your order…{arrow}</> : null}</span>
    </form>
  );
}
