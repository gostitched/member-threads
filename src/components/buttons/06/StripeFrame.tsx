'use client';

import { useEffect, useRef } from 'react';

/**
 * Plnty's striped squircle edge, drawn as two strokes on the host's own
 * rounded rect: a solid blue stroke under a dashed paper stroke. The host's
 * face covers the inner half of both strokes, so only the outer ring shows.
 * Ring width is the CSS var --ring on the host (stroke-width = 2 x --ring).
 * `stripe` is one stripe's length as a share of the host height.
 * The dash period is recomputed from the real perimeter so the stripes meet
 * without a seam, and --period drives the marching animation.
 */
export default function StripeFrame({ className, stripe = 0.12 }: { className: string; stripe?: number }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    const rects = el.querySelectorAll('rect');
    const fit = () => {
      const w = host.offsetWidth;
      const h = host.offsetHeight;
      const r = Math.min(parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0, h / 2, w / 2);
      const per = 2 * (w + h - 4 * r) + 2 * Math.PI * r;
      const n = Math.max(8, Math.round(per / (stripe * h) / 2) * 2);
      const d = per / n;
      el.setAttribute('viewBox', `0 0 ${w} ${h}`);
      rects.forEach((rect) => {
        rect.setAttribute('width', String(w));
        rect.setAttribute('height', String(h));
        rect.setAttribute('rx', String(r));
        rect.setAttribute('ry', String(r));
      });
      rects[1].setAttribute('stroke-dasharray', `${d} ${d}`);
      el.style.setProperty('--period', `${-2 * d}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    return () => ro.disconnect();
  }, [stripe]);

  return (
    <svg ref={svg} className={className} aria-hidden focusable="false" preserveAspectRatio="none">
      <rect x="0" y="0" data-solid="" />
      <rect x="0" y="0" data-dash="" />
    </svg>
  );
}
