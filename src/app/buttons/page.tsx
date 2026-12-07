'use client';

import { useEffect, useState } from 'react';

import { CONCEPTS } from '@/components/buttons/registry';

/** Twelve Start Order button concepts: pick a number (or ←/→), switch desktop / phone. */
const OPTIONS = CONCEPTS.map(({ n, name, ref }) => ({ n, name, ref }));

export default function Buttons() {
  const [i, setI] = useState(0);
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const d = Number(e.key);
      if (e.key === '0') setI(9); else if (d >= 1 && d <= 9) setI(d - 1);
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % OPTIONS.length);
      if (e.key === 'ArrowLeft') setI((x) => (x + OPTIONS.length - 1) % OPTIONS.length);
      if (e.key === 'm') setPhone((p) => !p);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  const o = OPTIONS[i];
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 20000, background: '#1a1a1a', display: 'flex', flexDirection: 'column', fontSize: 14, letterSpacing: '-0.01em' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 12px', color: '#fff', flexWrap: 'wrap' }}>
        {OPTIONS.map((x, j) => (
          <button key={x.n} onClick={() => setI(j)} title={x.name}
            style={{ width: 34, height: 30, borderRadius: 6, background: j === i ? '#c8346e' : '#333', color: '#fff' }}>{j + 1}</button>
        ))}
        <span style={{ marginLeft: 12 }}>{o.name} <span style={{ opacity: 0.5 }}>· after {o.ref}</span></span>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          <button onClick={() => setPhone(false)} style={{ padding: '6px 10px', borderRadius: 6, background: phone ? '#333' : '#fff', color: phone ? '#fff' : '#111' }}>Desktop</button>
          <button onClick={() => setPhone(true)} style={{ padding: '6px 10px', borderRadius: 6, background: phone ? '#fff' : '#333', color: phone ? '#111' : '#fff' }}>Phone</button>
          <a href={`/b/${o.n}`} target="_blank" style={{ padding: '6px 10px', borderRadius: 6, background: '#333', color: '#fff' }}>Open ↗</a>
        </span>
      </div>
      <div style={{ flex: 1, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
        <iframe key={o.n + phone} src={`/b/${o.n}`} title={o.name}
          style={{ border: 0, background: '#fff', width: phone ? 390 : '100%', height: phone ? 844 : '100%', maxHeight: '100%', borderRadius: phone ? 24 : 0 }} />
      </div>
    </div>
  );
}
