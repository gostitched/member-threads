import { Instrument_Serif } from 'next/font/google';
import s from './DesignBoard.module.css';

/**
 * Step 1's print: the rough idea as a customer would send it, a page off a
 * legal pad with a crewneck drawn from memory and four scribbled notes. It is
 * an illustration, not a real client's message.
 */
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', display: 'swap' });

export const NOTE = ['vintage collegiate?', 'sage stripe', 'our name in script', 'oversized. matching set??'];
const LEAN = [-1, 1.2, -0.6, 0.8];

function rng(seed: number) {
  let v = seed;
  return () => ((v = (v * 16807) % 2147483647) / 2147483647) * 2 - 1;
}

/** A pencil line through `pts`: jittered and smoothed. */
function pencil(pts: [number, number][], seed: number, wobble = 2.2) {
  const r = rng(seed);
  const p = pts.map(([x, y]) => [x + r() * wobble, y + r() * wobble] as const);
  let d = `M${(p[0][0] + r() * 3).toFixed(1)} ${(p[0][1] + r() * 3).toFixed(1)}`;
  for (let i = 1; i < p.length; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    d += ` Q${((x0 + x1) / 2 + r() * wobble).toFixed(1)} ${((y0 + y1) / 2 + r() * wobble).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d;
}

// A crewneck from memory, and a scribbled arch where the name goes.
const SKETCH = [
  pencil([[62, 70], [34, 84], [24, 150], [16, 206], [34, 212], [44, 150], [46, 250], [150, 252], [152, 150], [164, 212], [182, 206], [172, 150], [160, 84], [132, 70]], 5),
  pencil([[62, 70], [97, 88], [132, 70]], 9, 1.5),
  pencil([[46, 240], [150, 242]], 13, 1.2),
].join(' ');
const ARCH = 'M66 136 Q97 112 128 136 M70 130 l-3 12 M86 122 l-2 12 M104 120 l0 12 M121 126 l2 12';
const SCRIBBLE = 'M72 160 q8 -6 14 0 t14 0 t14 -2 t12 1';

export default function IdeaNote() {
  return (
    <div className={s.note} role="img" aria-label={`A rough sketch of a crewneck on a legal pad, with notes: ${NOTE.join(', ')}`}>
      <span className={s.tape} aria-hidden />
      <svg viewBox="0 0 200 260" aria-hidden className={s.sketch}>
        <g fill="none" stroke="#2c2c2c" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.78">
          <path d={SKETCH} strokeWidth="1.4" />
          <path d={ARCH} strokeWidth="1.3" />
          <path d={SCRIBBLE} strokeWidth="1.1" />
        </g>
      </svg>
      <ul className={`${s.noteLines} ${serif.className}`} aria-hidden>
        {NOTE.map((l, i) => (
          <li key={l} style={{ transform: `rotate(${LEAN[i]}deg)` }}>{l}</li>
        ))}
      </ul>
    </div>
  );
}
