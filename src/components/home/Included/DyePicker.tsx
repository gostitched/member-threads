'use client';

import { useEffect, useRef, useState } from 'react';
import { hexToHsv, hsvToHex } from './data';
import s from './Included.module.css';

/**
 * "Dye it any color": a colour wheel (hue around, saturation out from the
 * centre) and a brightness slider. The hoodie follows live as you drag.
 * Esc, a click outside or Done closes it.
 */
export default function DyePicker({
  start,
  onPick,
  onClose,
}: {
  start: string;
  onPick: (hex: string) => void;
  onClose: () => void;
}) {
  const [hsv, setHsv] = useState(() => hexToHsv(start));
  const [h, sat, v] = hsv;
  const hex = hsvToHex(h, sat, v);
  const wheel = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Every change dyes the hoodie, except opening the picker itself.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    onPick(hex);
  }, [hex, onPick]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    const away = (e: PointerEvent) => {
      const t = e.target as Node;
      if (box.current && !box.current.contains(t) && !(t instanceof Element && t.closest('[data-dye-toggle]'))) onClose();
    };
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', away);
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', away); };
  }, [onClose]);

  const pickAt = (e: React.PointerEvent) => {
    const r = wheel.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const hue = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
    const dist = Math.min(1, Math.hypot(dx, dy) / (r.width / 2));
    setHsv(([, , val]) => [hue, dist, val]);
  };

  // Where the marker sits on the wheel.
  const rad = (h * Math.PI) / 180;
  const mx = 50 + Math.sin(rad) * sat * 50;
  const my = 50 - Math.cos(rad) * sat * 50;

  return (
    <div ref={box} className={s.dye} role="dialog" aria-label="Dye it any color">
      <div
        ref={wheel}
        className={s.wheel}
        style={{ ['--v' as string]: v }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); pickAt(e); }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) pickAt(e); }}
      >
        <span className={s.wheelMark} style={{ left: `${mx}%`, top: `${my}%`, background: hex }} />
      </div>
      <label className={s.dyeRow}>
        <span className="sr-only">Brightness</span>
        <input
          type="range"
          min={0.12}
          max={1}
          step={0.01}
          value={v}
          className={s.dyeRange}
          style={{ ['--full' as string]: hsvToHex(h, sat, 1) }}
          onChange={(e) => setHsv(([hue, st]) => [hue, st, Number(e.target.value)])}
        />
      </label>
      <div className={s.dyeFoot}>
        <span className={s.dyeChip} style={{ background: hex }} />
        <span className={s.dyeHex}>{hex}</span>
        <button type="button" className={s.dyeDone} onClick={onClose}>Done</button>
      </div>
    </div>
  );
}
