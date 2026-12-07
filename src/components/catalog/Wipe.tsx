'use client';

import { useCallback, useEffect, type MouseEvent, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lenis } from '@/components/SmoothScroll';
import s from './wipe.module.css';

/**
 * The catalog's page transition, in two halves that live on either side of a route change.
 *
 * Cover (here, on click): three columns of layers sweep up over the page, built straight
 * into <body> so they outlive the page that started them. The outgoing page drifts up
 * 5svh as they rise. When the cover is closed, the router moves on.
 *
 * Reveal (<WipeReveal/>, on every catalog page): the same columns, server-rendered fully
 * closed and opening on CSS alone, so a direct load plays it before hydration. On a client
 * navigation it mounts under the cover, which is then lifted off; the two are identical
 * where they meet, so the hand-over doesn't show.
 */

const COVER_KEY = '__catalogCover';
type W = Window & { [COVER_KEY]?: HTMLElement | null };

const EASE_IN = ['power1.in', 'power2.in', 'power3.in'];
/** PrimeAsia's band duration. */
const BAND = 0.8;
/** Paper trails the tint by this much. */
const TRAIL = 0.1;

function buildCover(): { root: HTMLElement; tints: HTMLElement[]; papers: HTMLElement[] } {
  const root = document.createElement('div');
  root.className = s.root;
  root.setAttribute('data-cover', '');
  root.setAttribute('aria-hidden', 'true');
  const tints: HTMLElement[] = [];
  const papers: HTMLElement[] = [];
  for (let i = 0; i < 3; i++) {
    const col = document.createElement('div');
    col.className = s.col;
    const tint = document.createElement('div');
    tint.className = `${s.layer} ${s.tint}`;
    const paper = document.createElement('div');
    paper.className = `${s.layer} ${s.paper}`;
    col.append(tint, paper);
    root.append(col);
    tints.push(tint);
    papers.push(paper);
  }
  return { root, tints, papers };
}

/** Lift whatever cover is still up. Called by the page that arrives. */
function liftCover() {
  const w = window as W;
  const el = w[COVER_KEY];
  if (el) { el.remove(); w[COVER_KEY] = null; }
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** `go(href)` plays the cover, then navigates. `onLinkClick` wraps it for an <a>. */
export function useWipe() {
  const router = useRouter();

  const go = useCallback((href: string) => {
    const w = window as W;
    if (w[COVER_KEY]) return; // already leaving
    router.prefetch(href);
    if (reduced()) { router.push(href); return; }

    const { root, tints, papers } = buildCover();
    document.body.append(root);
    w[COVER_KEY] = root;
    lenis?.stop();

    const main = document.querySelector('main');
    const tl = gsap.timeline({
      onComplete: () => {
        if (main) gsap.set(main, { clearProps: 'transform' });
        lenis?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
        router.push(href);
        // If nothing arrives to lift it (a route without the reveal), don't strand the visitor.
        window.setTimeout(() => {
          if (w[COVER_KEY] !== root) return;
          gsap.to(root.querySelectorAll(`.${s.layer}`), {
            yPercent: -100, duration: BAND, ease: 'power2.out', stagger: 0.04,
            onComplete: () => { liftCover(); lenis?.start(); },
          });
        }, 5000);
      },
    });
    tl.set([...tints, ...papers], { yPercent: 100 });
    tints.forEach((el, i) => tl.to(el, { yPercent: 0, duration: BAND, ease: EASE_IN[i] }, 0));
    papers.forEach((el, i) => tl.to(el, { yPercent: 0, duration: BAND, ease: EASE_IN[i] }, TRAIL));
    if (main) tl.to(main, { y: '-5svh', duration: BAND + TRAIL + 0.05, ease: 'power2.in' }, 0);
  }, [router]);

  const onLinkClick = useCallback((e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(href);
  }, [go]);

  return { go, onLinkClick };
}

/** The opening half. Put one on every page the wipe can land on. */
export function WipeReveal() {
  useEffect(() => {
    // The page under the cover is this one now: lift the cover off our identical columns.
    liftCover();
    lenis?.start();
    lenis?.resize();
    const t = window.setTimeout(() => { lenis?.resize(); ScrollTrigger.refresh(); }, 1100);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className={`${s.root} ${s.reveal}`} aria-hidden>
      {[0, 1, 2].map((i) => (
        <div key={i} className={s.col}>
          <div className={`${s.layer} ${s.tint}`} />
          <div className={`${s.layer} ${s.paper}`} />
        </div>
      ))}
    </div>
  );
}

/** A plain link that leaves through the wipe. */
export function WipeLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const { onLinkClick } = useWipe();
  return <a href={href} className={className} onClick={(e) => onLinkClick(e, href)}>{children}</a>;
}
