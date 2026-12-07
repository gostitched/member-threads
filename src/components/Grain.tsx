'use client';

import { useEffect, useRef } from 'react';

/**
 * Film grain over the whole page: random gray pixels redrawn about 30 times a
 * second at a very low alpha (11/255), on a canvas that ignores the pointer.
 * Pauses while the tab is hidden; one static frame under reduced motion.
 */
export default function Grain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    const S = 900;
    c.width = S; c.height = S;
    const img = ctx.createImageData(S, S);
    const d = img.data;
    const draw = () => {
      for (let i = 0; i < d.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = 11;
      }
      ctx.putImageData(img, 0, 0);
    };
    draw();
    c.style.opacity = '1';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || t - last < 33) return;
      last = t; draw();
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', objectFit: 'cover', pointerEvents: 'none', zIndex: 9999, opacity: 0, transition: 'opacity 1s cubic-bezier(0.22,1,0.36,1)' }}
    />
  );
}
