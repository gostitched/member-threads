'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BODY, STEPS, TITLE } from './data';
import { useReveal } from './reveal';
import IdeaNote from './IdeaNote';
import s from './DesignBoard.module.css';

/**
 * Option 2, "Board". Unseen's gridded drawing paper (Details b8927af9) as a
 * designer's board: the order's three stages laid on it as prints, each
 * tilted like the hero card and set down in turn (hero card ease,
 * elastic.out(1,0.75)). They stay put on hover.
 */
const TILT = [-3.5, 2, -1.5];

export default function DesignBoard() {
  const root = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  useReveal(root);

  useEffect(() => {
    const el = board.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const prints = el.querySelectorAll('[data-print]');
      const copy = el.querySelectorAll('[data-step-copy]');
      gsap.set(prints, { autoAlpha: 0, y: '3vw', rotation: (i) => TILT[i] + 7 });
      gsap.set(copy, { autoAlpha: 0, y: '1vw' });
      ScrollTrigger.create({
        trigger: el, start: 'top 75%', once: true,
        onEnter: () => {
          gsap.to(prints, { autoAlpha: 1, y: 0, rotation: (i) => TILT[i], duration: 1.1, stagger: 0.14, ease: 'elastic.out(1,0.75)', clearProps: 'transform' });
          gsap.to(copy, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.14, delay: 0.25, ease: 'expo.out' });
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className={s.section} aria-labelledby="design-board-title">
      <header className={s.head}>
        <h2 id="design-board-title" className={s.title}>
          <span className="mask"><span data-rise>{TITLE[0]}</span></span>
          <span className="sr-only">{' '}</span>
          <span className={`mask ${s.muted}`}><span data-rise>{TITLE[1]}</span></span>
        </h2>
        <p className={s.lede} data-lines>{BODY}</p>
      </header>

      <div ref={board} className={s.board}>
        <ol className={s.steps}>
          {STEPS.map((st, i) => (
            <li key={st.n} className={s.step}>
              <div className={s.printWrap}>
                {st.photo.note ? (
                  <div className={s.noteWrap} data-print style={{ ['--tilt' as string]: `${TILT[i]}deg` }}>
                    <div className={s.window} aria-hidden />
                    <IdeaNote />
                  </div>
                ) : (
                  <div className={s.print} data-print style={{ ['--tilt' as string]: `${TILT[i]}deg` }}>
                    <div className={s.window} style={{ background: st.photo.ground }}>
                      <Image
                        src={st.photo.src}
                        alt={st.photo.alt}
                        width={800}
                        height={1000}
                        sizes={st.photo.sizes}
                        data-fit={st.photo.fit}
                        style={{ objectFit: st.photo.fit, objectPosition: st.photo.position }}
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className={s.copy} data-step-copy>
                <span className={s.num} aria-hidden>{st.n}</span>
                <h3 className={s.stepTitle}>{st.title}</h3>
                <p className={s.body}>{st.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
