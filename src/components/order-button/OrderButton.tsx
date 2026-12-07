'use client';

import type { MouseEvent } from 'react';
import { ORDER_URL } from '@/lib/content';
import s from './OrderButton.module.css';

/**
 * "Start a collection": the green pill on its own (the liquid button's pill without
 * its arrow circle). Hover darkens it a touch; a click presses in and settles,
 * then goes to the order form (or `href`).
 */
export default function OrderButton({ label = 'Start a collection', href = ORDER_URL }: { label?: string; href?: string }) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    e.currentTarget.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(0.93)', offset: 0.3 }, { transform: 'scale(1)' }],
      { duration: 380, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    );
    window.setTimeout(() => { window.location.href = href; }, 300);
  };
  return <a href={href} onClick={onClick} className={s.root}>{label}</a>;
}
