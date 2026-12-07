'use client';

import { useMemo } from 'react';
import { hoodie, AXIS, VIEW, type HoodieGeometry } from './geometry';
import { colorwayOf, linerPrintOf, type Colorway, type Custom, type Look } from './data';
import s from './Included.module.css';

/**
 * The hoodie, drawn from its pieces and finished like cloth. Ported from the
 * gostitched.com chapter (components/chapter/Hoodie.tsx): same geometry, same
 * paint order (sleeves → body → pocket → rib → hood → liner → neck →
 * decoration), same colourways. Changes for this site: the chest embroidery is
 * the Stitched logo in satin rather than a script face, the pocket print is set
 * in the site's sans, and the focus marks are line-only (no small-caps labels).
 *
 * `look` is what the visitor has built; `focus` is the detail being pointed at,
 * drawn as a quiet blue preview of where it goes.
 */

const BLUE = '#000EEF';
/** The Signature Hoodie mockup: black line art on white, 1:1 with the geometry's units. */
const MOCKUP = '/garments/signature-hoodie.webp';
/** Its silhouette, cut from the mockup itself, so colour never spills past its lines. */
const SHAPE = '/garments/signature-hoodie-mask.png';
/** The hood opening, flood-filled from the mockup's own line art (and grown 3px to sit under the line),
    so the liner colour meets the drawn edge exactly instead of following a hand-traced path. */
const LINER_SHAPE = '/garments/signature-hoodie-liner-mask.png';
/** A box round the hood opening, in geometry units; the liner mask trims it to the opening. */
const LINER_BOX = { x: 660, y: 200, width: 640, height: 380 };
const LOGO = { src: '/logos/stitched-logo.png', x: 1205, y: 800, w: 262, h: 62 };
const PATCH = { src: '/logos/stitched-mark.png', r: 80, mark: 92 };
const PATCH_AT = (g: HoodieGeometry) => `translate(${g.marks.sleeveL[0] + 16} ${g.marks.sleeveL[1] - 40}) rotate(-12)`;
/** Set like a screen print: bold capitals in the wordmark's face, level, low on the pocket. */
const PRINT = { text: 'EST. 2026', x: 1272, y: 1600, size: 38, r: 0 };
const CUT = { w: 0, l: 0, band: 100 };
/** A five-point star centred on 0,0, for the liner's star print. */
const star = (r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.45 : r;
    return `${i ? 'L' : 'M'}${(Math.cos(a) * d).toFixed(2)} ${(Math.sin(a) * d).toFixed(2)}`;
  }).join('') + 'Z';
const STAR = star(15);
const STAR_SM = star(9);

export function describe(look: Look) {
  const c = colorwayOf(look);
  const bits = [
    look.liner && `a contrast ${linerPrintOf(look.linerPrint).desc} hood liner`,
    look.rib && 'contrast 2×2 rib',
    look.embroidery && 'the Stitched logo embroidered in satin on the left chest',
    look.print && 'Est. 2026 printed small at the corner of the pocket',
    look.patch && 'a round Stitched patch on the sleeve',
    look.construction && 'contrast topstitching',
  ].filter(Boolean);
  const body = look.dye ? `heavyweight fleece dyed ${look.dye}` : `${c.name.toLowerCase()} heavyweight fleece`;
  return `Oversized hoodie in ${body}` + (bits.length ? `, with ${bits.join(', ')}` : '') + '.';
}

export default function Hoodie({ look, focus = null, uid }: { look: Look; focus?: Custom | null; uid: string }) {
  const g = useMemo(() => hoodie(CUT), []);
  // Always drawn in colour: heather grey to start, then a preset or a dyed colour.
  const c: Colorway = colorwayOf(look);
  const id = (x: string) => `${uid}-${x}`;
  const url = (x: string) => `url(#${id(x)})`;

  const rib = look.rib ? c.accent : c.body;
  const liner = look.liner ? c.accent : c.body;
  const cuffs = g.cuffs.split('Z').filter(Boolean).map((p) => p + 'Z');
  const stitch = look.construction
    ? ({ fill: 'none', stroke: c.accent, strokeWidth: 4.2, strokeDasharray: '12 8', strokeLinecap: 'round' } as const)
    : ({ fill: 'none', stroke: 'none' } as const);
  const ease = { transition: 'fill 0.5s cubic-bezier(0.16,1,0.3,1)' };

  const piece = (d: string, fill: string, shade?: string) => (
    <g>
      <path d={d} style={{ ...ease, fill }} />
      <path d={d} fill={url('surface')} style={{ mixBlendMode: 'overlay' }} />
      {c.heather && <path d={d} fill={url('heather')} />}
      {shade && <path d={d} fill={shade} />}
    </g>
  );

  return (
    <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.size} ${VIEW.size}`} role="img" aria-label={describe(look)}>
      <Defs uid={uid} c={c} g={g} />

      <g mask={url('shape')}>
        <rect x={0} y={0} width={AXIS} height={AXIS} style={{ ...ease, fill: c.body }} />
        {piece(g.sleeves[0], c.body, url('sleeveShadeL'))}
        {piece(g.sleeves[1], c.body, url('sleeveShadeR'))}
        {piece(g.body, c.body, url('sideShade'))}
        {piece(g.pocket, c.body)}

        <g clipPath={url('all')} fill="none" strokeLinecap="round" filter={url('soft')}>
          <g stroke="#000" strokeOpacity="0.1" strokeWidth="40">
            <path d="M300 1250C340 1290 380 1300 420 1290" />
            <path d="M1632 1250C1592 1290 1552 1300 1512 1290" />
            <path d={`M560 ${g.marks.hemTop - 30}C760 ${g.marks.hemTop - 10} 1170 ${g.marks.hemTop - 10} 1372 ${g.marks.hemTop - 30}`} />
          </g>
          <g stroke="#fff" strokeOpacity="0.1" strokeWidth="40">
            <path d="M600 520C560 560 520 640 490 720" />
            <path d="M1332 520C1372 560 1412 640 1442 720" />
          </g>
        </g>
        <path d={g.stitches} {...stitch} />

        <path d={g.hem} style={{ ...ease, fill: rib }} />
        <path d={g.hem} fill={url(look.rib ? 'rib2' : 'rib1')} />
        {look.construction && <path d={g.hemStitch} {...stitch} />}
        {cuffs.map((p, i) => (
          <g key={i}>
            <path d={p} style={{ ...ease, fill: rib }} />
            <path d={p} fill={url(`${look.rib ? 'rib2' : 'rib1'}${i ? 'R' : 'L'}`)} />
          </g>
        ))}

        {piece(g.hood, c.body, url('hoodShade'))}
        <g mask={url('linerShape')}>
          <rect {...LINER_BOX} style={{ ...ease, fill: liner }} />
          <rect {...LINER_BOX} fill={url(look.liner ? 'jersey' : 'surface')} style={look.liner ? undefined : { mixBlendMode: 'overlay' }} />
          {look.liner && look.linerPrint !== 'solid' && <rect key={look.linerPrint} {...LINER_BOX} fill={url(look.linerPrint)} className={s.printIn} />}
          <rect {...LINER_BOX} fill={url('linerDepth')} />
        </g>
        <path d={g.neckStitch} {...stitch} />
      </g>

      {/* The mockup's line art, over the colour and under the decoration. */}
      <image href={MOCKUP} x={0} y={0} width={AXIS} height={AXIS} filter={url('lineart')} />

      {look.print && (
        <g className={s.add}>
          <text
            x={PRINT.x}
            y={PRINT.y}
            textAnchor="end"
            style={{ fontFamily: 'var(--font-mark), sans-serif', fontWeight: 700, letterSpacing: '0.04em' }}
            fontSize={PRINT.size}
            fill={c.accent}
            fillOpacity="0.92"
          >
            {PRINT.text}
          </text>
        </g>
      )}
      {look.embroidery && (
        <g className={s.add}>
          <rect
            x={LOGO.x - LOGO.w / 2}
            y={LOGO.y - LOGO.h / 2}
            width={LOGO.w}
            height={LOGO.h}
            fill={url('satin')}
            mask={url('logo')}
            filter={url('raised')}
          />
        </g>
      )}
      {look.patch && (
        <g clipPath={url('sleeveL')}>
          <g className={s.add}>
            <g transform={PATCH_AT(g)} filter={url('raised')}>
              <circle r={PATCH.r} fill={c.accent} />
              <circle r={PATCH.r - 11} fill="none" stroke={c.edge} strokeWidth="3" strokeDasharray="8 6" />
              <rect x={-PATCH.mark / 2} y={-PATCH.mark / 2} width={PATCH.mark} height={PATCH.mark} fill={c.edge} mask={url('mark')} />
            </g>
          </g>
        </g>
      )}

      <Overlay focus={focus} g={g} />
    </svg>
  );
}

function Defs({ uid, c, g }: { uid: string; c: Colorway; g: HoodieGeometry }) {
  const id = (x: string) => `${uid}-${x}`;
  const url = (x: string) => `url(#${id(x)})`;
  return (
    <defs>
      <filter id={id('fibre')} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.55 0.09" numOctaves="2" seed="5" stitchTiles="stitch" />
        <feColorMatrix values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" />
      </filter>
      <filter id={id('drift')} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="2" seed="9" stitchTiles="stitch" />
        <feColorMatrix values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" />
      </filter>
      <pattern id={id('surface')} width="360" height="360" patternUnits="userSpaceOnUse">
        <rect width="360" height="360" filter={url('fibre')} opacity={c.heather ? 0.12 : 0.16} />
        {c.heather && <rect width="360" height="360" filter={url('drift')} opacity="0.16" />}
        <rect width="360" height="360" fill="#000" opacity="0.04" />
      </pattern>
      {/* Light heather: a pale grey knit of mixed fibres, so soft grey slubs run
          along the courses (horizontal) over a near-white ground, no hard specks. */}
      <filter id={id('fleck')} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.04 0.26" numOctaves="4" seed="3" stitchTiles="stitch" result="n" />
        <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="v" />
        <feComponentTransfer in="v" result="lo"><feFuncA type="table" tableValues="1 0.8 0.35 0 0 0 0" /></feComponentTransfer>
        <feComponentTransfer in="v" result="hi"><feFuncA type="table" tableValues="0 0 0 0 0.3 0.8 1" /></feComponentTransfer>
        <feFlood floodColor="#A6A6A3" result="dc" /><feComposite in="dc" in2="lo" operator="in" result="dark" />
        <feFlood floodColor="#F6F6F4" result="lc" /><feComposite in="lc" in2="hi" operator="in" result="light" />
        <feMerge><feMergeNode in="dark" /><feMergeNode in="light" /></feMerge>
      </filter>
      <pattern id={id('heather')} width="360" height="360" patternUnits="userSpaceOnUse">
        <rect width="360" height="360" filter={url('fleck')} opacity="0.6" />
      </pattern>
      <pattern id={id('jersey')} width="12" height="7" patternUnits="userSpaceOnUse">
        <rect width="12" height="2.2" fill="#fff" fillOpacity="0.07" />
      </pattern>

      <mask id={id('shape')} maskUnits="userSpaceOnUse" x={0} y={0} width={AXIS} height={AXIS}>
        <image href={SHAPE} x={0} y={0} width={AXIS} height={AXIS} />
      </mask>
      <filter id={id('lineart')} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feColorMatrix values="0 0 0 0 0.106  0 0 0 0 0.106  0 0 0 0 0.102  -0.333 -0.333 -0.333 0 1" />
      </filter>
      <filter id={id('soft')} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16" /></filter>
      <filter id={id('raised')} x="-10%" y="-20%" width="120%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#000" floodOpacity="0.4" />
      </filter>

      {(['', 'L', 'R'] as const).map((side) => {
        const t = side === 'L' ? 'rotate(20)' : side === 'R' ? 'rotate(-20)' : undefined;
        return (
          <g key={side}>
            <pattern id={id(`rib1${side}`)} width="9" height="10" patternUnits="userSpaceOnUse" patternTransform={t}>
              <rect width="3.5" height="10" fill="#000" fillOpacity="0.12" />
            </pattern>
            <pattern id={id(`rib2${side}`)} width="20" height="10" patternUnits="userSpaceOnUse" patternTransform={t}>
              <rect x="0" width="4" height="10" fill="#000" fillOpacity="0.2" />
              <rect x="7" width="4" height="10" fill="#000" fillOpacity="0.2" />
              <rect x="14" width="1.5" height="10" fill="#fff" fillOpacity="0.12" />
            </pattern>
          </g>
        );
      })}
      {/* The hood liner's prints, in the body colour on the contrast liner. */}
      <pattern id={id('stars')} width="96" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
        <path d={STAR} transform="translate(24 24)" fill={c.body} />
        <path d={STAR_SM} transform="translate(72 70) rotate(18)" fill={c.body} />
      </pattern>
      <pattern id={id('stripes')} width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
        <rect width="40" height="14" fill={c.body} />
      </pattern>
      <pattern id={id('dots')} width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
        <circle cx="14" cy="14" r="8" fill={c.body} />
        <circle cx="42" cy="42" r="8" fill={c.body} />
      </pattern>
      <pattern id={id('checks')} width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
        <rect width="30" height="30" fill={c.body} />
        <rect x="30" y="30" width="30" height="30" fill={c.body} />
      </pattern>
      <pattern id={id('satin')} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <rect width="7" height="7" fill={c.accent} />
        <rect width="2" height="7" fill="#fff" fillOpacity="0.16" />
      </pattern>

      <linearGradient id={id('sideShade')} x1="0" x2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0.32" />
        <stop offset="0.16" stopColor="#000" stopOpacity="0" />
        <stop offset="0.84" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.32" />
      </linearGradient>
      <linearGradient id={id('sleeveShadeL')} x1="0" x2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.08" />
        <stop offset="0.6" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.34" />
      </linearGradient>
      <linearGradient id={id('sleeveShadeR')} x1="1" x2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0.08" />
        <stop offset="0.6" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.34" />
      </linearGradient>
      <radialGradient id={id('hoodShade')} cx="0.5" cy="0.3" r="0.75">
        <stop offset="0.45" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.3" />
      </radialGradient>
      <linearGradient id={id('linerDepth')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0.04" />
        <stop offset="0.55" stopColor="#000" stopOpacity="0.14" />
        <stop offset="1" stopColor="#000" stopOpacity="0.38" />
      </linearGradient>
      <mask id={id('linerShape')} maskUnits="userSpaceOnUse" x={0} y={0} width={AXIS} height={AXIS} style={{ maskType: 'alpha' }}>
        <image href={LINER_SHAPE} x={0} y={0} width={AXIS} height={AXIS} />
      </mask>
      <clipPath id={id('all')}><path d={g.sleeves.join('') + g.body + g.hood + g.cuffs + g.hem} /></clipPath>
      <clipPath id={id('sleeveL')}><path d={g.sleeves[0]} /></clipPath>
      <mask id={id('mark')} style={{ maskType: 'alpha' }}>
        <image href={PATCH.src} x={-PATCH.mark / 2} y={-PATCH.mark / 2} width={PATCH.mark} height={PATCH.mark} />
      </mask>
      <mask id={id('logo')} style={{ maskType: 'alpha' }}>
        <image href={LOGO.src} x={LOGO.x - LOGO.w / 2} y={LOGO.y - LOGO.h / 2} width={LOGO.w} height={LOGO.h} />
      </mask>
    </defs>
  );
}

/** Quiet blue marks for the detail being pointed at: where it is, or where it would go. */
function Overlay({ focus, g }: { focus: Custom | null; g: HoodieGeometry }) {
  const trace = { stroke: BLUE, strokeWidth: 4, strokeDasharray: '14 10', fill: 'none', strokeLinejoin: 'round' } as const;
  switch (focus) {
    case 'liner':
      return <path className={s.draw} d={g.lining} {...trace} />;
    case 'rib':
      return (
        <g className={s.draw}>
          <path d={g.hem} {...trace} />
          <path d={g.cuffs} {...trace} />
        </g>
      );
    case 'color':
      return <path className={s.draw} d={g.body} {...trace} />;
    case 'embroidery':
      return <rect className={s.draw} x={LOGO.x - 165} y={LOGO.y - 62} width="330" height="124" rx="10" {...trace} />;
    case 'print':
      return <rect className={s.draw} x={PRINT.x - 240} y={PRINT.y - 70} width="270" height="100" rx="10" {...trace} />;
    case 'patch':
      return <circle className={s.draw} r={PATCH.r + 12} {...trace} transform={PATCH_AT(g)} />;
    case 'construction':
      return <path className={s.draw} d={g.stitches + g.neckStitch + g.hemStitch} {...trace} strokeWidth="3.5" strokeDasharray="10 8" />;
    default:
      return null;
  }
}
