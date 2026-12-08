'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FAQ } from '@/lib/content';
import { lenis } from '@/components/SmoothScroll';
import { useReveal } from '../Design/reveal';
import s from './Faq.module.css';

/**
 * FAQ after GKC Architecture & Design (Details QSSYvGuB2z4pQs7aDyHjaZ):
 * a hairline grid split 50/50, heading pinned in the left cell, question
 * rows in the right. Each row opens on its own (several can stay open);
 * the answer's height tweens over 300ms with GKC's easeOutCubic
 * (cubic-bezier(0.33, 1, 0.68, 1) = power2.out) while the plus turns 45°
 * into an ×. Hover tints the label and icon blue.
 */
/** Defaults to the homepage FAQ; category pages pass their own questions and heading. */
export default function Faq({ items = FAQ, title = 'Any questions?', id = 'faq' }: { items?: { q: string; a: string[] }[]; title?: string; id?: string } = {}) {
  const uid = useId().replace(/:/g, '');
  const root = useRef<HTMLElement>(null);
  const wraps = useRef<(HTMLDivElement | null)[]>([]);
  const [open, setOpen] = useState<boolean[]>(() => items.map(() => false));
  useReveal(root);

  useEffect(() => {
    const els = wraps.current;
    els.forEach((w) => w && gsap.set(w, { height: 0 }));
    return () => { gsap.killTweensOf(els); };
  }, []);

  const relayout = useCallback(() => {
    lenis?.resize();
    ScrollTrigger.refresh();
  }, []);

  const toggle = (i: number) => {
    const w = wraps.current[i];
    if (!w) return;
    const next = !open[i];
    setOpen((o) => o.map((v, j) => (j === i ? next : v)));
    gsap.killTweensOf(w);
    const d = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.3;
    if (next) {
      const inner = w.firstElementChild as HTMLElement;
      gsap.to(w, {
        height: inner.offsetHeight,
        duration: d,
        ease: 'power2.out',
        onComplete: () => { gsap.set(w, { height: 'auto' }); relayout(); },
      });
    } else {
      gsap.fromTo(w, { height: w.offsetHeight }, { height: 0, duration: d, ease: 'power2.out', onComplete: relayout });
    }
  };

  return (
    <section ref={root} id={id} className={s.section} aria-labelledby={`${uid}-title`}>
      <div className={s.grid}>
        <div className={s.side}>
          <h2 id={`${uid}-title`} className={s.title}>
            <span className="mask"><span data-rise>{title}</span></span>
          </h2>
        </div>

        <ul className={s.list}>
          {items.map((f, i) => (
            <li key={f.q} className={s.item}>
              <h3 className={s.h}>
                <button
                  type="button"
                  className={s.row}
                  data-open={open[i] || undefined}
                  aria-expanded={open[i]}
                  aria-controls={`${uid}-a${i}`}
                  onClick={() => toggle(i)}
                >
                  <span className={s.q}>{f.q}</span>
                  <svg className={s.icon} viewBox="0 0 16 16" aria-hidden>
                    <path d="M8 0v16M0 8h16" />
                  </svg>
                </button>
              </h3>
              <div
                id={`${uid}-a${i}`}
                ref={(el) => { wraps.current[i] = el; }}
                className={s.wrap}
                role="region"
                aria-hidden={!open[i]}
                inert={!open[i] || undefined}
              >
                <div className={s.inner}>
                  {f.a.map((para) => <p key={para} className={s.a}>{para}</p>)}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* GKC leaves an empty band of the grid under the list. */}
      <div className={s.band} aria-hidden>
        <span />
        <span />
      </div>
    </section>
  );
}
