'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { HERO, WORK } from '@/lib/content';
import s from './SketchCard.module.css';

/**
 * "Sketch → product". A big centered headline with a small card floating under
 * it. One face of the card is the design drawing, the other is the finished
 * piece. On desktop the pointer's horizontal position turns the card (Eduard
 * Bodak's price card: rotationY = offset * 200deg, tilt eases from +6 to -6deg
 * as it turns); click or tap flips it half a turn. Each time the card shows its
 * finished side, the hidden drawing side moves on to the next project.
 */

type Project = {
  id: string;
  name: string;
  drawing: { src: string; style: CSSProperties; wide?: number };
  made: { src: string; style?: CSSProperties; wide?: number };
};

const byId = (id: string) => WORK.find((w) => w.id === id)!;

const PROJECTS: Project[] = [
  {
    id: 'crew',
    name: byId('crew').name,
    drawing: { src: '/photos/hero-drawing-crewneck.webp', wide: 1.25, style: { width: '100%', height: '100%', objectFit: 'cover' } },
    made: { src: '/photos/hero-selfie-striped-crew.webp', style: { objectPosition: '45% 62%' } },
  },
  {
    id: 'tote',
    name: byId('tote').name,
    drawing: { src: '/photos/hero-drawing-tote.webp', wide: 1.25, style: { width: '100%', height: '100%', objectFit: 'cover' } },
    made: { src: '/photos/hero-chai-tote-door.webp', style: { objectPosition: '45% 78%' } },
  },
];

/**
 * About how wide the photo is drawn, for picking the right size of file: the card's own width on phones,
 * tablets and desktop, times `wide` for a photo that is drawn wider than the card and cropped.
 */
const sizes = (wide = 1) =>
  `(max-width: 640px) ${Math.ceil(48 * wide)}vw, (max-width: 1100px) ${Math.ceil(31.3 * wide)}vw, ${Math.ceil(12.2 * wide)}vw`;

const IDEA = 'Sketched';
const MADE = 'Stitched';

function Faces({ front, back, hidden }: { front: Project; back: Project; hidden?: boolean }) {
  return (
    <>
      <div className={`${s.face} ${s.front}`}>
        <div className={`${s.window} ${s.paperWindow}`}>
          <Image src={front.drawing.src} alt={hidden ? '' : `Design drawing for ${front.name}`} style={front.drawing.style} width={800} height={1000} sizes={sizes(front.drawing.wide)} loading="eager" draggable={false} />
        </div>
        <div className={s.strip}>
          <span>{IDEA}</span>
          <span className={s.stripName}>{front.name}</span>
        </div>
      </div>
      <div className={`${s.face} ${s.back}`}>
        <div className={s.window}>
          <Image src={back.made.src} alt={hidden ? '' : `The finished pieces for ${back.name}`} style={back.made.style} width={800} height={1000} sizes={sizes(back.made.wide)} loading="eager" draggable={false} />
        </div>
        <div className={s.strip}>
          <span>{MADE}</span>
          <span className={s.stripName}>{back.name}</span>
        </div>
      </div>
    </>
  );
}

export default function SketchCard() {
  const root = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const mirrorRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<() => void>(() => {});

  // Which project each face shows, and which face is turned toward us.
  const [front, setFront] = useState(0);
  const [back, setBack] = useState(0);
  const [showingBack, setShowingBack] = useState(false);
  // The card's focus ring shows only when Tab brought focus there. Chrome's own
  // :focus-visible guess sometimes fires on a click, which drew a flat box around
  // the turning card.
  const [kbdFocus, setKbdFocus] = useState(false);
  const tabbed = useRef(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Tab') tabbed.current = true; };
    const onPointer = () => { tabbed.current = false; };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onPointer, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('pointerdown', onPointer, true);
    };
  }, []);
  const frontRef = useRef(0);
  const sideRef = useRef(false);

  useEffect(() => {
    const section = root.current as HTMLElement | null;
    const card = cardRef.current;
    const mirror = mirrorRef.current;
    if (!section || !card || !mirror) return;
    const el: HTMLElement = section;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Called whenever the card's turn changes: detect which side faces us and
    // swap the hidden side's project so every turn has something new on it.
    const checkSide = () => {
      const y = Number(gsap.getProperty(card, 'rotationY')) || 0;
      const n = ((y % 360) + 360) % 360;
      const isBack = n > 90 && n < 270;
      if (isBack === sideRef.current) return;
      sideRef.current = isBack;
      setShowingBack(isBack);
      if (isBack) {
        // Drawing side is now hidden: queue the next project's drawing on it.
        const next = (frontRef.current + 1) % PROJECTS.length;
        frontRef.current = next;
        setFront(next);
      } else {
        // Finished side is hidden: match it to the drawing now in view.
        setBack(frontRef.current);
      }
    };

    gsap.set(card, { rotationZ: 6 });
    gsap.set(mirror, { scaleY: -1, rotationZ: -6 });

    let flips = 0; // half turns added by click / tap
    const tilt = (yDeg: number) => {
      const fromFront = Math.abs((((yDeg + 180) % 360) + 360) % 360 - 180);
      return 6 - 12 * Math.min(fromFront / 180, 1);
    };

    const ctx = gsap.context(() => {});
    const cleanups: (() => void)[] = [];

    if (reduced) {
      flipRef.current = () => {
        flips += 1;
        gsap.set(card, { rotationY: flips * 180, rotationZ: tilt(flips * 180) });
        gsap.set(mirror, { rotationY: flips * 180, rotationZ: -tilt(flips * 180) });
        checkSide();
      };
      return () => { flipRef.current = () => {}; };
    }

    ctx.add(() => {
      // Intro: the card swings in from edge-on (source: rotationY -90 -> 0,
      // y -4em -> 0, elastic.out(1,0.75), 1s).
      const tl = gsap.timeline({ delay: 0.55 });
      tl.fromTo(card, { rotationY: -90, rotationZ: 0, y: '-4em', opacity: 0 }, { rotationY: 0, rotationZ: 6, y: '0em', opacity: 1, duration: 1.1, ease: 'elastic.out(1,0.75)', onComplete: start });
      tl.fromTo(mirror, { rotationY: -90, rotationZ: 0, y: '2em', opacity: 0 }, { rotationY: 0, rotationZ: -6, y: '1em', opacity: 1, duration: 1.1, ease: 'elastic.out(1,0.75)' }, '<');
    });

    function start() {
      if (fine) {
        // Pointer mapping, lerped like the source's mouse store (0.15 / frame).
        const m = { x: window.innerWidth / 2, y: window.innerHeight / 2, sx: window.innerWidth / 2, sy: window.innerHeight / 2 };
        let hovering = false;
        const onMove = (e: PointerEvent) => { m.x = e.clientX; m.y = e.clientY; hovering = true; };
        const onLeave = () => {
          hovering = false;
          const rest = flips * 180;
          gsap.to(card, { rotationX: 0, rotationY: rest, rotationZ: tilt(rest), duration: 1.5, ease: 'elastic.out(1,0.75)', overwrite: 'auto', onUpdate: checkSide });
          gsap.to(mirror, { rotationX: 0, rotationY: rest, rotationZ: -tilt(rest), duration: 1.5, ease: 'elastic.out(1,0.75)', overwrite: 'auto' });
        };
        const tick = () => {
          m.sx += (m.x - m.sx) * 0.15;
          m.sy += (m.y - m.sy) * 0.15;
          if (!hovering) return;
          const cx = window.innerWidth / 2;
          const cy = window.innerHeight / 2;
          const ry = ((m.sx - cx) / cx) * 200 + flips * 180;
          const rx = -((m.sy - cy) / cy) * 10;
          const rz = tilt(ry);
          gsap.to(card, { rotationY: ry, rotationX: rx, rotationZ: rz, duration: 0.5, ease: 'power2.out', overwrite: 'auto', onUpdate: checkSide });
          gsap.to(mirror, { rotationY: ry, rotationX: -rx, rotationZ: -rz, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        gsap.ticker.add(tick);
        flipRef.current = () => { flips += 1; if (!hovering) onLeave(); };
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
          gsap.ticker.remove(tick);
        });
      } else {
        // Touch: float gently, tap flips, and it turns on its own every few seconds.
        ctx.add(() => {
          gsap.to(card, { y: '-0.35em', duration: 1.75, ease: 'sine.inOut', yoyo: true, repeat: -1 });
          gsap.to(mirror, { y: '1.35em', duration: 1.75, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        });
        let timer = 0;
        const turn = () => {
          flips += 1;
          const ry = flips * 180;
          gsap.to(card, { rotationY: ry, rotationZ: tilt(ry), duration: 1.4, ease: 'elastic.out(1,0.75)', overwrite: 'auto', onUpdate: checkSide });
          gsap.to(mirror, { rotationY: ry, rotationZ: -tilt(ry), duration: 1.4, ease: 'elastic.out(1,0.75)', overwrite: 'auto' });
          window.clearTimeout(timer);
          timer = window.setTimeout(turn, 4200);
        };
        timer = window.setTimeout(turn, 3200);
        flipRef.current = turn;
        cleanups.push(() => window.clearTimeout(timer));
      }
    }

    return () => {
      cleanups.forEach((f) => f());
      ctx.revert();
      gsap.killTweensOf([card, mirror]);
      flipRef.current = () => {};
    };
  }, []);

  const pick = (i: number) => {
    frontRef.current = i;
    setFront(i);
    setBack(i);
  };

  const visible = showingBack ? back : front;
  const [t0, t1] = HERO.title;

  return (
    <section ref={root} className={s.hero} aria-labelledby="h04-title">
      {/* Heavy grotesk with one italic serif word, a hand-drawn loop and a sparkle:
          the Truus headline treatment (Details), in Member Threads' words and colours. */}
      <h1 id="h04-title" className={s.title} aria-label={`${t0} ${t1}`}>
        <span className={s.sticker} aria-hidden><span className={s.stickerMark} /></span>
        <span className="mask"><span className="hero-rise" style={{ ['--d' as string]: '0.1s' }}>{t0}</span></span>
        <span className={s.line2}>
          <span className="mask"><span className="hero-rise" style={{ ['--d' as string]: '0.18s' }}><em className={s.serif}>actually</em>&nbsp;</span></span>
          <span className={s.ringWord}>
            <span className="mask"><span className="hero-rise" style={{ ['--d' as string]: '0.24s' }}>wear.</span></span>
            <svg className={s.ring} viewBox="0 0 600 160" preserveAspectRatio="none" aria-hidden>
              <path pathLength={1} d="M520 22 C 430 4, 150 8, 60 40 C -10 66, 20 132, 210 146 C 380 158, 590 136, 586 80 C 583 38, 470 18, 300 20 C 230 21, 170 26, 130 34" />
            </svg>
            <svg className={s.sparkle} viewBox="0 0 40 40" aria-hidden>
              <path d="M20 0 C 21.5 13, 27 18.5, 40 20 C 27 21.5, 21.5 27, 20 40 C 18.5 27, 13 21.5, 0 20 C 13 18.5, 18.5 13, 20 0 Z" />
            </svg>
          </span>
        </span>
      </h1>

      <div className={s.stage}>
        <button
          type="button"
          className={kbdFocus ? `${s.cardBtn} ${s.kbd}` : s.cardBtn}
          onClick={() => flipRef.current()}
          onFocus={() => setKbdFocus(tabbed.current)}
          onBlur={() => setKbdFocus(false)}
          aria-label={`Flip the card. Showing ${showingBack ? MADE.toLowerCase() : IDEA.toLowerCase()} for ${PROJECTS[visible].name}.`}
        >
          <div ref={cardRef} className={s.card}>
            <Faces front={PROJECTS[front]} back={PROJECTS[back]} />
          </div>
        </button>
        <div className={s.mirrorWrap} aria-hidden>
          <div ref={mirrorRef} className={`${s.card} ${s.mirror}`}>
            <Faces front={PROJECTS[front]} back={PROJECTS[back]} hidden />
          </div>
        </div>
      </div>

      <div className={s.caption}>
        {/* The card's own strip names the side; this only announces the flip to screen readers. */}
        <p className="sr-only" aria-live="polite">{showingBack ? MADE : IDEA}, {PROJECTS[visible].name}</p>
        <div className={s.tabs}>
          {PROJECTS.map((p, i) => (
            <button key={p.id} type="button" className={i === visible ? s.tabOn : s.tab} aria-pressed={i === visible} onClick={() => pick(i)}>
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className={`hero-foot wrap ${s.foot}`}>
        <p className="hero-line">
          <span className="mask"><span className="hero-rise" style={{ ['--d' as string]: '0.5s' }}>{HERO.line}</span></span>
        </p>
        <p className="hero-meta">
          <span className="mask"><span className="hero-rise" style={{ ['--d' as string]: '0.5s' }}>{HERO.meta}</span></span>
          <span className="mask hero-div"><span className="hero-rise" style={{ ['--d' as string]: '0.6s' }}>|</span></span>
          <span className="mask"><span className="hero-rise" style={{ ['--d' as string]: '0.65s' }}>Scroll to explore ↓</span></span>
        </p>
      </div>
    </section>
  );
}
