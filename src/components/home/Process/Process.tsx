'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS } from '@/lib/content';
import { useReveal } from '../Design/reveal';
import s from './Process.module.css';

const TITLE = ['How it works.', 'From first idea to the weekend.'] as const;

/**
 * "How it works": the order as one line of five steps, no pictures.
 *
 * After Trionn's process section (Details c2ec6a39979e4a70a1db81ec963c815b):
 * steps sit in columns over a hairline timeline marked with a "+" at every
 * step. In turn, each step's number, title and text rise
 * (y 20 → 0) in turn while its stretch of line draws from the left and the
 * "+" at its end turns 720°.  Plays once when the row crosses the
 * viewport's bottom edge (about 0.7s in all, so all five are in before the row
 * is mid-screen) and stays. Steps start 0.15 units apart; line and marker
 * run 0.4, number 0.2, title 0.2 from +0.1, text 0.25 from +0.15. The
 * reference's pinned black-stripe exit is left out.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  useReveal(root);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(width > 640px)', () => {
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]', el);
      // Plays through once the row comes into view and then stays: never tied to
      // scroll position, so all five steps show whenever the row is on screen.
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: el, start: 'top bottom', once: true },
      });
      tl.timeScale(1.5);
      steps.forEach((step, i) => {
        const q = gsap.utils.selector(step);
        const t = i * 0.15;
        tl.fromTo(q('[data-line]'), { scaleX: 0 }, { scaleX: 1, duration: 0.4 }, t)
          .fromTo(q('[data-plus]'), { rotation: -720 }, { rotation: 0, duration: 0.4 }, t)
          .fromTo(q('[data-num]'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.2 }, t)
          .fromTo(q('[data-title]'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.2 }, t + 0.1)
          .fromTo(q('[data-body]'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.25 }, t + 0.15);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="process" className={s.section} aria-labelledby="process-title">
      <header className={s.head}>
        <h2 id="process-title" className={s.title}>
          <span className="mask"><span data-rise>{TITLE[0]}</span></span>
          <span className="sr-only">{' '}</span>
          <span className={`mask ${s.muted}`}><span data-rise>{TITLE[1]}</span></span>
        </h2>
      </header>

      <ol ref={track} className={s.steps}>
        {PROCESS.map((st, i) => (
          <li key={st.title} className={s.step} data-step>
            <span className={s.num} data-num>{String(i + 1).padStart(2, '0')}</span>
            <h3 className={s.stepTitle} data-title>{st.title}</h3>
            <p className={s.body} data-body>{st.body}</p>
            {/* The timeline: this step's stretch of hairline, a "+" where it starts and, on the last, where it ends. */}
            <span className={s.rail} aria-hidden>
              <span className={s.line} data-line />
              <Plus className={s.plusStart} data-plus />
              {i === PROCESS.length - 1 && <Plus className={s.plusEnd} />}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Plus({ className, ...rest }: { className: string; 'data-plus'?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" {...rest}>
      <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
