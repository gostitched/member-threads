'use client';

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hoodie from './Hoodie';
import DyePicker from './DyePicker';
import Slip from './Slip';
import { VIEW } from './geometry';
import { BLANK, CALLOUTS, COLORWAYS, COPY, colorwayOf, luminance, LINER_PRINTS, PANEL_SETS, panelSetOf, isOn, lineOf, linerPrintOf, type Callout, type Custom, type Look } from './data';
import s from './Included.module.css';

/**
 * "One price. Everything included." The visitor builds the hoodie: each detail
 * (a round control in the list, or its "+" on the garment) changes the drawing
 * and prints a line on the development slip, whose upcharge never moves off $0.
 *
 * Layout and motion are the Quechua MH500 product section (Details
 * JGe9LDi3hImI3zRq8797gn): centered two-tone title whose lines rise
 * (yPercent 100 → 0, stagger 0.15, 0.8s), the garment centered, a card to its
 * left that scales in (0.8 → 1, expo.out 0.8s at 0.4s), and round controls
 * that pop in (scale 0 → 1, expo.out, stagger -0.08 from 0.4s).
 */

type Leader = { id: Custom; d: string; x: number; y: number; w: number; h: number };

export default function Included() {
  const uid = useId().replace(/:/g, '');
  const [look, setLook] = useState<Look>(BLANK);
  const [order, setOrder] = useState<Custom[]>([]);
  const [focus, setFocus] = useState<Custom | null>(null);
  const [said, setSaid] = useState('');
  const [touch, setTouch] = useState(false);
  const [leader, setLeader] = useState<Leader | null>(null);

  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const garment = useRef<HTMLDivElement>(null);
  const slip = useRef<HTMLDivElement>(null);
  const icons = useRef<Partial<Record<Custom, HTMLSpanElement | null>>>({});
  const spots = useRef<Partial<Record<Custom, HTMLButtonElement | null>>>({});

  // The latest look, so presses in quick succession each build on the last.
  const lookRef = useRef<Look>(BLANK);
  const [dyeing, setDyeing] = useState(false);
  const press = useCallback((id: Custom) => {
    const look = lookRef.current;
    const c = CALLOUTS.find((x) => x.id === id)!;
    let next: Look;
    if (id === 'color') {
      // Colour steps through the four colourways, then back to undyed.
      // From a dyed colour it picks up the presets again at the first.
      next = look.dye
        ? { ...look, dye: null, colorSet: true, color: 0 }
        : !look.colorSet
        ? { ...look, colorSet: true, color: 0 }
        : look.color < COLORWAYS.length - 1
          ? { ...look, color: look.color + 1 }
          : { ...look, colorSet: false, color: 0 };
    } else if (id === 'liner') {
      // The liner steps through its prints (solid, rugby stripe, pinstripe, check, stars), then comes off.
      const i = LINER_PRINTS.findIndex((p) => p.id === look.linerPrint);
      next = !look.liner
        ? { ...look, liner: true, linerPrint: LINER_PRINTS[0].id }
        : i < LINER_PRINTS.length - 1
          ? { ...look, linerPrint: LINER_PRINTS[i + 1].id }
          : { ...look, liner: false, linerPrint: LINER_PRINTS[0].id };
    } else if (id === 'panels') {
      // Colour blocking steps through sleeves, pocket, both, then back to the body colour.
      const i = PANEL_SETS.findIndex((p) => p.id === look.panelSet);
      next = !look.panels
        ? { ...look, panels: true, panelSet: PANEL_SETS[0].id }
        : i < PANEL_SETS.length - 1
          ? { ...look, panelSet: PANEL_SETS[i + 1].id }
          : { ...look, panels: false, panelSet: PANEL_SETS[0].id };
    } else {
      next = { ...look, [id]: !look[id] };
    }
    const on = isOn(next, id);
    lookRef.current = next;
    setLook(next);
    setOrder((o) => (on ? (o.includes(id) ? o : [...o, id]) : o.filter((x) => x !== id)));
    setSaid(on ? `${lineOf(c, next)}: included. Decoration upcharge still $0.` : `${c.word} removed.`);
  }, []);

  // A colour from the dye wheel: the trims pick their own match (see trimFor).
  const dye = useCallback((hex: string) => {
    const next = { ...lookRef.current, dye: hex, colorSet: true };
    lookRef.current = next;
    setLook(next);
    setOrder((o) => (o.includes('color') ? o : [...o, 'color']));
    setSaid(`Dyed ${hex}: included. Decoration upcharge still $0.`);
  }, []);
  const closeDye = useCallback(() => setDyeing(false), []);

  const reset = useCallback(() => {
    setDyeing(false);
    lookRef.current = BLANK;
    setLook(BLANK);
    setOrder([]);
    setSaid('Back to the blank hoodie.');
  }, []);

  useEffect(() => {
    setTouch(!window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  }, []);

  // The leader line, from the pointed-at detail in the list to its hotspot.
  useLayoutEffect(() => {
    const st = stage.current;
    if (!focus || !st || !window.matchMedia('(width > 640px)').matches) { setLeader(null); return; }
    const icon = icons.current[focus];
    const spot = spots.current[focus];
    if (!icon || !spot) { setLeader(null); return; }
    const S = st.getBoundingClientRect();
    const I = icon.getBoundingClientRect();
    const P = spot.getBoundingClientRect();
    const gap = I.width * 0.35;
    const x1 = I.left - S.left - gap;
    const y1 = I.top + I.height / 2 - S.top;
    const cx = P.left + P.width / 2 - S.left;
    const cy = P.top + P.height / 2 - S.top;
    const ex = x1 + (cx - x1) * 0.3;
    // Stop at the hotspot's rim, not its centre.
    const dx = cx - ex, dy = cy - y1;
    const len = Math.hypot(dx, dy) || 1;
    const r = P.width / 2 + gap * 0.6;
    const x2 = cx - (dx / len) * r;
    const y2 = cy - (dy / len) * r;
    setLeader({ id: focus, d: `M${x1} ${y1}L${ex} ${y1}L${x2} ${y2}`, x: x1, y: y1, w: S.width, h: S.height });
  }, [focus]);

  useEffect(() => {
    const clear = () => setFocus(null);
    window.addEventListener('resize', clear);
    return () => window.removeEventListener('resize', clear);
  }, []);

  // Entrance, once, when the stage comes into view (Quechua appearAnimation).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    gsap.registerPlugin(ScrollTrigger);
    const q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      const lines = q('[data-rise]');
      const lede = q('[data-fade="head"]');
      const status = q('[data-fade="stage"]');
      const pops = [...q('[data-pop]')];
      gsap.set(lines, { yPercent: 100 });
      gsap.set([...lede, ...status], { autoAlpha: 0 });
      gsap.set(garment.current, { autoAlpha: 0, y: '2vw' });
      gsap.set(slip.current, { autoAlpha: 0, scale: 0.8 });
      gsap.set(pops, { scale: 0 });

      // Title: lines rise, then the paragraph.
      const head = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 0.8 } });
      head.to(lines, { yPercent: 0, stagger: 0.15 }, 0)
        .to(lede, { autoAlpha: 1, duration: 0.6, ease: 'power2.out' }, 0.3);

      // Stage: garment settles, the card scales in, the round controls pop.
      const table = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 0.8 } });
      table.to(garment.current, { autoAlpha: 1, y: 0, duration: 1.1 }, 0)
        .to(slip.current, { autoAlpha: 1, scale: 1, clearProps: 'transform' }, 0.4)
        .to(pops, { scale: 1, stagger: -0.08, clearProps: 'transform' }, 0.4)
        .to(status, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.8);

      ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => head.play() });
      ScrollTrigger.create({ trigger: stage.current, start: 'top 80%', once: true, onEnter: () => table.play() });
    }, el);
    return () => ctx.revert();
  }, []);

  const hover = (id: Custom | null) => (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') setFocus(id);
  };
  const focusIn = (id: Custom) => (e: React.FocusEvent<HTMLElement>) => {
    if (e.currentTarget.matches(':focus-visible')) setFocus(id);
  };

  const done = order.length;
  const cw = colorwayOf(look);
  const swatch = (c: Callout): CSSProperties | undefined =>
    c.id === 'color' && look.colorSet
      ? ({ '--swatch': cw.body, '--swatch-ink': luminance(cw.body) > 0.4 ? '#133327' : '#EEE6D9' } as CSSProperties)
      : undefined;
  const subOf = (c: Callout) => {
    if (c.id === 'color') return look.colorSet ? `${cw.name} · next color` : c.add;
    if (c.id === 'liner' && look.liner) return `${linerPrintOf(look.linerPrint).name} · next print`;
    if (c.id === 'panels' && look.panels) return `${panelSetOf(look.panelSet).name} · next`;
    return isOn(look, c.id) ? 'Added' : c.add;
  };

  return (
    <section ref={root} className={s.included} aria-labelledby={`${uid}-title`}>
      <header className={s.head}>
        <h2 id={`${uid}-title`} className={s.title}>
          <span className="mask"><span data-rise>{COPY.title[0]}</span></span>
          <span className="sr-only">{' '}</span>
          <span className={`mask ${s.titleMuted}`}><span data-rise>{COPY.title[1]}</span></span>
        </h2>
        <p className={s.lede} data-fade="head">{COPY.body}</p>
      </header>

      <div ref={stage} className={s.stage}>
        <div className={s.slipCol}>
          <div ref={slip} className={s.slip}>
            <Slip look={look} order={order} focus={focus} />
          </div>
        </div>

        <div className={s.garmentCol}>
          <div ref={garment} className={s.garment} data-fresh={done === 0 || undefined}>
            <Hoodie look={look} focus={focus} uid={`${uid}-h`} />
            {CALLOUTS.map((c, i) => {
              const [px, py] = c.pin;
              const on = isOn(look, c.id);
              return (
                <button
                  key={c.id}
                  ref={(n) => { spots.current[c.id] = n; }}
                  type="button"
                  tabIndex={-1}
                  aria-hidden
                  data-pop
                  className={s.spot}
                  data-on={on || undefined}
                  data-swatch={(c.id === 'color' && on) || undefined}
                  data-active={focus === c.id || undefined}
                  onPointerEnter={hover(c.id)}
                  onPointerLeave={hover(null)}
                  onClick={() => press(c.id)}
                  style={{
                    left: `${((px - VIEW.x) / VIEW.size) * 100}%`,
                    top: `${((py - VIEW.y) / VIEW.size) * 100}%`,
                    ['--ping' as string]: `${i * 0.4}s`,
                    ...swatch(c),
                  }}
                >
                  <span className={s.plus} />
                </button>
              );
            })}
          </div>
        </div>

        <div className={s.listCol}>
          <ul className={s.list} aria-label="Details">
            {CALLOUTS.map((c) => {
              const on = isOn(look, c.id);
              const color = c.id === 'color';
              return (
                <li key={c.id} className={color ? s.colorItem : undefined}>
                  <button
                    type="button"
                    className={s.item}
                    aria-pressed={on}
                    aria-label={color && on ? `Color: ${cw.name}. Change color.` : `${c.word}: ${c.add}. ${on ? 'Remove' : 'Add'}.`}
                    data-on={(on && !color) || undefined}
                    data-swatch={(on && color) || undefined}
                    data-active={focus === c.id || undefined}
                    onPointerEnter={hover(c.id)}
                    onPointerLeave={hover(null)}
                    onFocus={focusIn(c.id)}
                    onBlur={() => setFocus(null)}
                    onClick={() => press(c.id)}
                    style={swatch(c)}
                  >
                    <span ref={(n) => { icons.current[c.id] = n; }} className={s.icon} data-pop>
                      <span className={s.plus} />
                    </span>
                    <span className={s.text}>
                      <span className={s.word}>{c.word}</span>
                      <span className={s.sub}>{subOf(c)}</span>
                    </span>
                  </button>
                  {color && (
                    <button
                      type="button"
                      className={s.dyeToggle}
                      data-dye-toggle
                      aria-label="Dye it any color"
                      aria-expanded={dyeing}
                      title="Dye it any color"
                      onClick={() => setDyeing((d) => !d)}
                    />
                  )}
                  {color && dyeing && <DyePicker start={cw.body} onPick={dye} onClose={closeDye} />}
                </li>
              );
            })}
          </ul>
          <div className={s.status} data-fade="stage">
            {done === 0 && <p>{touch ? COPY.hintTouch : COPY.hint}</p>}
            {done > 0 && done < CALLOUTS.length && <p>{done} added. The upcharge is still $0.</p>}
            {done === CALLOUTS.length && <p className={s.statusStrong}>{COPY.payoff}</p>}
            {done > 0 && (
              <button type="button" className={s.reset} onClick={reset}>{COPY.reset}</button>
            )}
          </div>
        </div>

        {leader && (
          <svg className={s.leaders} viewBox={`0 0 ${leader.w} ${leader.h}`} aria-hidden>
            <path key={leader.id} className={s.lead} d={leader.d} pathLength={1} />
            <circle className={s.leadDot} cx={leader.x} cy={leader.y} r={2.5} />
          </svg>
        )}
      </div>

      <p className="sr-only" aria-live="polite">{said}</p>
    </section>
  );
}
