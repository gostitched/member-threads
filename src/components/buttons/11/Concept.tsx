'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import { ORDER_URL } from '@/lib/content';
import type { ConceptProps } from '../types';
import s from './Concept.module.css';

/**
 * Concept 11, ported from the Details Vault "Liquid Arrow Button" (button-06).
 * A blue pill whose right end is joined to a round arrow button by a liquid
 * neck. Hover, keyboard focus or a touch press moves the circle right, turns
 * the arrow from diagonal to horizontal, and the neck stretches and splits
 * (880ms, cubic-bezier(0.14, 0.9, 0.16, 1)). The geometry below is the
 * source's, kept near-verbatim; only the mount/cleanup is React's.
 *
 * Click: the drop separates fully (also for touch and keyboard), the whole
 * button presses in and settles, and the surface darkens a touch.
 */
const NAV_DELAY = 620;
const DEMO_RESET = 1400;

const motion = { duration: 880, curve: [0.14, 0.9, 0.16, 1] as const, rotation: 45 };
const ease = (progress: number) => {
  if (progress <= 0 || progress >= 1) return progress;
  const [x1, y1, x2, y2] = motion.curve;
  const cubic = (t: number, a: number, b: number) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 12; i += 1) {
    const t = (low + high) / 2;
    if (cubic(t, x1, x2) < progress) low = t;
    else high = t;
  }
  return cubic((low + high) / 2, y1, y2);
};

type Api = { setGoing: (on: boolean) => void; reduced: () => boolean };

export default function Concept({ label = 'Start Order', size = 'hero', demo = false }: ConceptProps) {
  const rootRef = useRef<HTMLAnchorElement>(null);
  const surfaceRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const api = useRef<Api | null>(null);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);

  useEffect(() => {
    const button = rootRef.current;
    const surface = surfaceRef.current;
    const arrow = arrowRef.current;
    if (!button || !surface || !arrow) return;

    const controller = new AbortController();
    const options = { signal: controller.signal };
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let geometry: { radius: number; left: number; right: number; travel: number; pillPath: string } | undefined;
    let value = 0;
    let from = 0;
    let target = 0;
    let started = 0;
    let duration = 0;
    let frame = 0;
    let hovered = false;
    let focused = false;
    let pressed = false;
    let going = false;

    const format = (number: number) => Number(number.toFixed(3));

    const render = () => {
      if (!geometry) return;
      const { radius, left, right, travel, pillPath } = geometry;
      const offset = travel * value;
      const distance = right + offset - left;
      const remainingConnection = Math.min(1, (1 - value) / 0.1);
      const smoothness = radius * 1.05 * remainingConnection ** 2 * (3 - 2 * remainingConnection);

      const circleX = right + offset;
      const circlePath = `M ${circleX} 0 A ${radius} ${radius} 0 0 1 ${circleX} ${radius * 2} A ${radius} ${radius} 0 0 1 ${circleX} 0 Z`;
      let path = `${pillPath} ${circlePath} `;
      arrow.style.transform = `translateX(${offset}px) rotate(${value * motion.rotation}deg)`;
      if (smoothness === 0) {
        surface.style.clipPath = `path(nonzero, "${path}")`;
        return;
      }

      // The pill's right end and the circle share a radius and center line.
      // Their field is monotonic vertically, so a short binary search finds
      // the upper outline; reflection gives the lower one. Split the path
      // when the neck breaks so both detached shapes remain visible.
      const field = (x: number, y: number) => {
        const a = Math.hypot(x, y) - radius;
        const b = Math.hypot(x - distance, y) - radius;
        const blend = Math.max(smoothness - Math.abs(a - b), 0) / smoothness;
        return Math.min(a, b) - (blend ** 3 * smoothness) / 6;
      };

      const findTip = (insideX: number, outsideX: number) => {
        for (let step = 0; step < 16; step += 1) {
          const middleX = (insideX + outsideX) / 2;
          if (field(middleX, 0) < 0) insideX = middleX;
          else outsideX = middleX;
        }
        return (insideX + outsideX) / 2;
      };

      let upper = '';
      let lower = '';
      const samples = Math.ceil(distance) * 2;
      for (let i = 0; i <= samples; i += 1) {
        const x = (distance * i) / samples;
        const previousX = (distance * (i - 1)) / samples;
        const px = format(left + x);
        if (field(x, 0) >= 0) {
          if (upper) {
            const tipX = format(left + findTip(previousX, x));
            path += `${upper} L ${tipX} ${radius} ${lower} Z `;
          }
          upper = '';
          lower = '';
          continue;
        }
        let low = 0;
        let high = radius + smoothness / 6;
        for (let step = 0; step < 11; step += 1) {
          const y = (low + high) / 2;
          if (field(x, y) < 0) low = y;
          else high = y;
        }
        const height = (low + high) / 2;
        if (!upper) {
          const tipX = i === 0 ? px : format(left + findTip(x, previousX));
          upper = `M ${tipX} ${radius}`;
        }
        upper += ` L ${px} ${format(radius - height)}`;
        lower = `L ${px} ${format(radius + height)} ${lower}`;
      }
      if (upper) path += `${upper} ${lower} Z`;

      surface.style.clipPath = `path(nonzero, "${path}")`;
    };

    // Layout sizes (offsetWidth/Height) so the click press scale never skews
    // the geometry. Overlap and travel are vw-based here, so they are read
    // from the laid-out boxes instead of parsing the custom properties.
    const measure = () => {
      const width = button.offsetWidth;
      const height = button.offsetHeight;
      if (!width || !height) return;
      const overlap = height - (parseFloat(getComputedStyle(button).paddingRight) || 0);
      const travel = surface.offsetWidth - width;
      const radius = height / 2;
      const pillWidth = width - height + overlap;
      const left = pillWidth - radius;
      const pillPath = `M ${radius} 0 H ${left} A ${radius} ${radius} 0 0 1 ${left} ${height} H ${radius} A ${radius} ${radius} 0 0 1 ${radius} 0 Z`;
      geometry = { radius, left, right: width - radius, travel, pillPath };
      render();
    };

    const tick = (now: number) => {
      frame = 0;
      const progress = Math.min((now - started) / duration, 1);
      value = from + (target - from) * ease(progress);
      render();
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    const update = () => {
      const next = hovered || focused || pressed || going ? 1 : 0;
      if (next === target) return;
      cancelAnimationFrame(frame);
      frame = 0;
      from = value;
      target = next;
      duration = reducedQuery.matches ? 0 : motion.duration * Math.abs(target - from);
      if (duration < 1) {
        value = target;
        render();
        return;
      }
      started = performance.now();
      frame = requestAnimationFrame(tick);
    };

    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      hovered = true;
      update();
    }, options);
    button.addEventListener('pointerleave', () => {
      hovered = false;
      pressed = false;
      update();
    }, options);
    button.addEventListener('focus', () => {
      focused = button.matches(':focus-visible');
      update();
    }, options);
    button.addEventListener('blur', () => {
      focused = false;
      update();
    }, options);
    button.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'touch') return;
      pressed = true;
      update();
    }, options);
    const release = () => {
      pressed = false;
      update();
    };
    window.addEventListener('pointerup', release, options);
    window.addEventListener('pointercancel', release, options);

    const observer = new ResizeObserver(measure);
    observer.observe(button);
    measure();

    api.current = {
      setGoing: (on) => { going = on; update(); },
      reduced: () => reducedQuery.matches,
    };

    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      api.current = null;
    };
  }, []);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!demo && (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)) return;
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const root = rootRef.current;
    root?.setAttribute('data-going', '');
    api.current?.setGoing(true);
    // Short press and settle: in fast, back out with a small overshoot.
    if (root && !api.current?.reduced()) {
      root.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(0.93)', offset: 0.22 },
          { transform: 'scale(1.025)', offset: 0.62 },
          { transform: 'scale(1)' },
        ],
        { duration: 520, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
      );
    }
    if (demo) {
      timers.current.push(window.setTimeout(() => {
        root?.removeAttribute('data-going');
        api.current?.setGoing(false);
        busy.current = false;
      }, NAV_DELAY + DEMO_RESET));
    } else {
      timers.current.push(window.setTimeout(() => { window.location.href = ORDER_URL; }, NAV_DELAY));
    }
  };

  return (
    <a
      ref={rootRef}
      href={ORDER_URL}
      onClick={onClick}
      className={`${s.root} ${size === 'hero' ? s.hero : ''}`}
    >
      <span ref={surfaceRef} className={s.surface} aria-hidden="true" />
      <span className={s.label}>{label}</span>
      <span ref={arrowRef} className={s.arrow} aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" focusable="false">
          <path d="M3 13 13 3M3 3h10v10" />
        </svg>
      </span>
    </a>
  );
}
