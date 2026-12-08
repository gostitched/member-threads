'use client';

import { useEffect, useState } from 'react';

/** How long one value takes to settle, and the lag between columns. */
const DURATION = 420;
const STAGGER = 35;

/**
 * A size-chart value that turns to static when the reader flips in / cm: every
 * digit flickers through noise, then settles left to right, each column a beat
 * after the one before so the change reads as one pass across the table.
 * `run` counts the flips; 0 is first paint, which never animates.
 */
export function Scramble({ value, run, col }: { value: string; run: number; col: number }) {
  if (run === 0) return <>{value}</>;
  return <Noise key={run} value={value} delay={col * STAGGER} />;
}

function Noise({ value, delay }: { value: string; delay: number }) {
  const [text, setText] = useState(value);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let start = 0;
    const tick = (t: number) => {
      if (!start) start = t;
      const p = (t - start - delay) / DURATION;
      setText(p >= 1 ? value : noise(value, Math.max(0, p)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, delay]);
  // Screen readers get the real value, never the noise.
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden>{text}</span>
    </>
  );
}

function noise(value: string, p: number) {
  return value
    .split('')
    .map((ch, i) => (ch === '.' || i / value.length < p ? ch : String(Math.floor(Math.random() * 10))))
    .join('');
}
