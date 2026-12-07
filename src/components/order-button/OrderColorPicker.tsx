'use client';

import { useEffect, useState } from 'react';

/** Dev-only: try Start Order button colours on the live page. Remove once one is picked. */
const COLORS = [
  { name: 'Electric blue (now)', bg: '#000EEF', fg: '#fff' },
  { name: 'Ink black', bg: '#111111', fg: '#fff' },
  { name: 'Signal orange', bg: '#FF4F00', fg: '#fff' },
  { name: 'Fire red', bg: '#E5231B', fg: '#fff' },
  { name: 'Hot pink', bg: '#FF2E88', fg: '#fff' },
  { name: 'Acid lime', bg: '#C8F031', fg: '#111' },
  { name: 'Butter yellow', bg: '#FFD43B', fg: '#111' },
  { name: 'Forest green', bg: '#1E4D3A', fg: '#fff' },
  { name: 'Deep navy', bg: '#14204A', fg: '#fff' },
  { name: 'Oxblood', bg: '#5C1A1B', fg: '#fff' },
];

export default function OrderColorPicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const saved = Number(localStorage.getItem('order-color') ?? 0);
    if (saved >= 0 && saved < COLORS.length) setI(saved);
  }, []);
  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty('--order-bg', COLORS[i].bg);
    r.setProperty('--order-fg', COLORS[i].fg);
    localStorage.setItem('order-color', String(i));
  }, [i]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === ']') setI((x) => (x + 1) % COLORS.length);
      if (e.key === '[') setI((x) => (x + COLORS.length - 1) % COLORS.length);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  return (
    <div style={{ position: 'fixed', left: 12, bottom: 12, zIndex: 30000, display: 'flex', alignItems: 'center', gap: 6, padding: 8, borderRadius: 12, background: 'rgba(20,20,20,0.92)', color: '#fff', fontFamily: 'system-ui, sans-serif', fontSize: 13 }}>
      {COLORS.map((c, j) => (
        <button key={c.bg} onClick={() => setI(j)} title={c.name} aria-label={`${j + 1}. ${c.name}`}
          style={{ width: 28, height: 28, borderRadius: 999, background: c.bg, color: c.fg, fontSize: 11, fontWeight: 600, border: 0, cursor: 'pointer', boxShadow: j === i ? '0 0 0 2px rgba(20,20,20,0.92), 0 0 0 4px #fff' : 'inset 0 0 0 1px rgba(255,255,255,0.25)' }}>{j + 1}</button>
      ))}
      <span style={{ marginLeft: 6, minWidth: 150 }}>{i + 1}. {COLORS[i].name} <span style={{ opacity: 0.5 }}>{COLORS[i].bg}</span></span>
    </div>
  );
}
