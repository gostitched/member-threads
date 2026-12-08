'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/**
 * The site's reveal, once per element: title lines marked [data-rise] rise
 * through their .mask (110% → 0, 0.85s power3.out), and paragraphs marked
 * [data-lines] rise one typeset line at a time (0.055s apart), each when its
 * top reaches 90% of the viewport (Sidejob's description reveal).
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const ctx = gsap.context(() => {
      const lines = el.querySelectorAll('[data-rise]');
      if (lines.length) {
        gsap.set(lines, { yPercent: 110 });
        ScrollTrigger.create({
          trigger: el, start: 'top 85%', once: true,
          onEnter: () => gsap.to(lines, { yPercent: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' }),
        });
      }
      el.querySelectorAll<HTMLElement>('[data-lines]').forEach((p) => {
        const split = SplitText.create(p, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
        gsap.set(split.lines, { yPercent: 110 });
        ScrollTrigger.create({
          trigger: p, start: 'top 90%', once: true,
          onEnter: () => gsap.to(split.lines, { yPercent: 0, duration: 0.85, stagger: 0.055, ease: 'power3.out' }),
        });
      });
    }, el);
    return () => ctx.revert();
  }, [root]);
}
