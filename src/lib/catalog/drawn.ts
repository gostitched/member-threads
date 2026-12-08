/**
 * Flat drawings of Member Threads' styles, as SVG text. Server-side and pure.
 *
 * Member Threads' own catalog (`local.ts`, served when there is no embed key) has no
 * photographs yet, so each style is drawn front-on in its colourways instead (ported
 * from the live site's GarmentArt). `/api/drawn/[kind]/[hex]` serves these as images,
 * so the cards, style pages and order page treat a drawing exactly like a photo.
 *
 * Every shape is drawn in a 400x400 box, centred, so any two drawings share a grid.
 */
import { inkOn, type GarmentKind } from './util';

export type Part =
  /** The garment's own cloth: painted in the colourway. */
  | { t: 'body'; d: string }
  /** A contrast panel in a second material (varsity sleeves, jersey trim). */
  | { t: 'accent'; d: string }
  /** A panel a shade darker (pockets, cuffs, inside of a hood). */
  | { t: 'shade'; d: string }
  /** A running stitch along a seam. */
  | { t: 'stitch'; d: string }
  /** A hairline construction line (rib, fold). */
  | { t: 'line'; d: string; w?: number }
  /** Hardware: buttons, snaps, eyelets. */
  | { t: 'dot'; cx: number; cy: number; r: number };

export const SHAPES: Record<GarmentKind, Part[]> = {
  tee: [
    { t: 'body', d: 'M165 88C177 104 223 104 235 88L292 108L346 160L312 197L286 177L286 330Q200 338 114 330L114 177L88 197L54 160L108 108Z' },
    { t: 'line', d: 'M165 88C177 104 223 104 235 88', w: 7 },
    { t: 'stitch', d: 'M108 108L114 177M292 108L286 177' },
    { t: 'stitch', d: 'M116 318Q200 326 284 318' },
    { t: 'stitch', d: 'M62 168L95 190M338 168L305 190' },
  ],
  longsleeve: [
    { t: 'body', d: 'M165 88C177 104 223 104 235 88L292 108Q320 150 333 210L351 318L320 327L296 222L286 202L286 330Q200 338 114 330L114 202L104 222L80 327L49 318L67 210Q80 150 108 108Z' },
    { t: 'line', d: 'M165 88C177 104 223 104 235 88', w: 7 },
    { t: 'stitch', d: 'M108 108L114 202M292 108L286 202' },
    { t: 'stitch', d: 'M116 318Q200 326 284 318M52 305L82 313M348 305L318 313' },
  ],
  hoodie: [
    { t: 'body', d: 'M146 98C140 44 260 44 254 98Z' },
    { t: 'body', d: 'M150 92L108 110Q80 152 66 212L48 318L79 327L103 224L112 206L112 338Q200 346 288 338L288 206L297 224L321 327L352 318L334 212Q320 152 292 110L250 92C236 114 164 114 150 92Z' },
    { t: 'shade', d: 'M170 100C170 66 230 66 230 100C220 112 180 112 170 100Z' },
    { t: 'shade', d: 'M148 262L252 262L270 318L130 318Z' },
    { t: 'line', d: 'M186 112L183 164M214 112L217 164', w: 3 },
    { t: 'stitch', d: 'M148 262L252 262M114 324Q200 332 286 324M50 304L81 312M350 304L319 312' },
    { t: 'stitch', d: 'M160 92L112 206M240 92L288 206' },
  ],
  crewneck: [
    { t: 'body', d: 'M160 88C174 106 226 106 240 88L292 108Q320 150 333 210L351 318L320 327L296 222L288 204L288 336Q200 344 112 336L112 204L104 222L80 327L49 318L67 210Q80 150 108 108Z' },
    { t: 'line', d: 'M160 88C174 106 226 106 240 88', w: 10 },
    { t: 'stitch', d: 'M160 92L112 204M240 92L288 204' },
    { t: 'shade', d: 'M112 318Q200 326 288 318L288 336Q200 344 112 336Z' },
    { t: 'stitch', d: 'M52 305L82 313M348 305L318 313' },
  ],
  polo: [
    { t: 'body', d: 'M165 88L200 100L235 88L292 108L346 160L312 197L286 177L286 330Q200 338 114 330L114 177L88 197L54 160L108 108Z' },
    { t: 'shade', d: 'M165 86L186 124L200 100Z' },
    { t: 'shade', d: 'M235 86L214 124L200 100Z' },
    { t: 'line', d: 'M194 104L194 170L206 170L206 104', w: 2 },
    { t: 'dot', cx: 200, cy: 128, r: 3.5 },
    { t: 'dot', cx: 200, cy: 152, r: 3.5 },
    { t: 'stitch', d: 'M108 108L114 177M292 108L286 177M116 318Q200 326 284 318' },
  ],
  quarterzip: [
    { t: 'body', d: 'M156 84L108 108Q80 150 67 210L49 318L80 327L104 222L112 204L112 336Q200 344 288 336L288 204L296 222L320 327L351 318L333 210Q320 150 292 108L244 84C232 98 168 98 156 84Z' },
    { t: 'shade', d: 'M156 84L154 58Q200 50 246 58L244 84C232 98 168 98 156 84Z' },
    { t: 'line', d: 'M200 58L200 168', w: 3 },
    { t: 'dot', cx: 200, cy: 172, r: 4.5 },
    { t: 'stitch', d: 'M156 90L112 204M244 90L288 204' },
    { t: 'shade', d: 'M112 318Q200 326 288 318L288 336Q200 344 112 336Z' },
    { t: 'stitch', d: 'M52 305L82 313M348 305L318 313' },
  ],
  // A long-sleeve jersey with a broad collar, a three-button placket and a chest hoop.
  rugby: [
    { t: 'body', d: 'M163 86L200 100L237 86L292 106Q320 150 333 210L351 318L320 327L296 222L286 202L286 334Q200 342 114 334L114 202L104 222L80 327L49 318L67 210Q80 150 108 106Z' },
    { t: 'shade', d: 'M114 206L286 206L286 246L114 246Z' },
    { t: 'shade', d: 'M161 82L178 134L200 100Z' },
    { t: 'shade', d: 'M239 82L222 134L200 100Z' },
    { t: 'line', d: 'M193 104L193 186L207 186L207 104', w: 2 },
    { t: 'dot', cx: 200, cy: 126, r: 3.5 },
    { t: 'dot', cx: 200, cy: 150, r: 3.5 },
    { t: 'dot', cx: 200, cy: 174, r: 3.5 },
    { t: 'stitch', d: 'M108 106L114 202M292 106L286 202M116 322Q200 330 284 322M52 305L82 313M348 305L318 313' },
  ],
  // Sleeveless, quilted in channels, with a stand collar and a full zip.
  vest: [
    { t: 'body', d: 'M156 80Q200 72 244 80L252 98Q264 100 266 104Q272 152 288 194L290 338Q200 348 110 338L112 194Q128 152 134 104Q136 100 148 98Z' },
    { t: 'shade', d: 'M156 80Q200 72 244 80L248 102Q200 94 152 102Z' },
    { t: 'line', d: 'M132 146Q200 152 268 146M113 190Q200 196 287 190M112 234Q200 240 288 234M112 278Q200 284 288 278', w: 1.5 },
    { t: 'line', d: 'M200 78L200 342', w: 2.5 },
    { t: 'dot', cx: 200, cy: 112, r: 4.5 },
    { t: 'line', d: 'M132 252L148 298M268 252L252 298', w: 2.5 },
    { t: 'stitch', d: 'M114 324Q200 334 286 324' },
  ],
  jacket: [
    { t: 'body', d: 'M165 84L200 96L235 84L292 106Q322 150 335 210L352 316L321 326L297 222L288 204L288 340L112 340L112 204L103 222L79 326L48 316L65 210Q78 150 108 106Z' },
    { t: 'shade', d: 'M165 82L146 124L194 112Z' },
    { t: 'shade', d: 'M235 82L254 124L206 112Z' },
    { t: 'line', d: 'M200 100L200 340', w: 2.5 },
    { t: 'dot', cx: 208, cy: 140, r: 3.5 },
    { t: 'dot', cx: 208, cy: 190, r: 3.5 },
    { t: 'dot', cx: 208, cy: 240, r: 3.5 },
    { t: 'dot', cx: 208, cy: 290, r: 3.5 },
    { t: 'line', d: 'M132 250L162 268M268 250L238 268', w: 3 },
    { t: 'stitch', d: 'M108 106L112 204M292 106L288 204M114 328L286 328' },
  ],
  // Three-quarter view from the front left: the crown, and the visor reaching out
  // towards the viewer's right.
  cap: [
    { t: 'body', d: 'M92 256C88 150 150 118 206 118C268 118 306 162 306 248C262 262 144 266 92 256Z' },
    { t: 'shade', d: 'M190 250C236 244 290 238 326 244C356 250 364 272 338 284C298 300 232 294 186 276C176 268 178 254 190 250Z' },
    { t: 'stitch', d: 'M206 122C178 160 168 206 170 256M206 122C236 160 252 204 256 252M206 122C156 150 126 200 120 254' },
    { t: 'stitch', d: 'M196 262C240 256 296 252 334 258' },
    { t: 'line', d: 'M92 256C144 266 262 262 306 248', w: 2 },
    { t: 'dot', cx: 206, cy: 120, r: 7 },
    { t: 'dot', cx: 184, cy: 176, r: 2.5 },
    { t: 'dot', cx: 238, cy: 178, r: 2.5 },
  ],
  // A five-panel camp cap: a taller, squarer crown with one wide front panel (room
  // for a woven label) and a flat bill.
  fivepanel: [
    { t: 'body', d: 'M98 254C94 156 148 120 206 120C268 120 306 160 306 246C262 258 146 262 98 254Z' },
    { t: 'shade', d: 'M182 250L330 240Q350 240 352 252L354 262L198 276Q184 270 182 250Z' },
    { t: 'stitch', d: 'M170 126C156 166 152 212 154 254M246 128C262 166 268 208 268 248M206 120C176 140 148 180 140 254' },
    { t: 'shade', d: 'M184 186L236 184L237 212L185 214Z' },
    { t: 'line', d: 'M98 254C146 262 262 258 306 246', w: 2 },
    { t: 'dot', cx: 160, cy: 168, r: 2.5 },
    { t: 'dot', cx: 262, cy: 170, r: 2.5 },
  ],
  beanie: [
    { t: 'body', d: 'M126 236C126 110 274 110 274 236Z' },
    { t: 'body', d: 'M116 226Q200 214 284 226L288 300Q200 312 112 300Z' },
    { t: 'line', d: 'M150 232L148 300M175 228L174 305M200 227L200 306M225 228L226 305M250 232L252 300', w: 1.5 },
    { t: 'stitch', d: 'M162 150L150 226M200 126L200 222M238 150L250 226' },
    { t: 'shade', d: 'M184 250L216 250L216 276L184 276Z' },
  ],
  tote: [
    { t: 'line', d: 'M150 162C150 70 192 70 192 162M208 162C208 70 250 70 250 162', w: 12 },
    { t: 'body', d: 'M108 158L292 158L304 340L96 340Z' },
    { t: 'stitch', d: 'M110 176L290 176' },
    { t: 'stitch', d: 'M150 158L150 200M192 158L192 200M208 158L208 200M250 158L250 200' },
    { t: 'stitch', d: 'M100 326L300 326' },
  ],
  pants: [
    { t: 'body', d: 'M128 70L272 70L275 96L288 330L294 356L216 356L212 330L200 150L188 330L184 356L106 356L112 330L125 96Z' },
    { t: 'shade', d: 'M128 70L272 70L275 96L125 96Z' },
    { t: 'shade', d: 'M112 330L188 330L184 356L106 356Z' },
    { t: 'shade', d: 'M212 330L288 330L294 356L216 356Z' },
    { t: 'line', d: 'M190 96L186 130M210 96L214 130', w: 3 },
    { t: 'stitch', d: 'M142 104L152 164M258 104L248 164' },
  ],
  shorts: [
    { t: 'body', d: 'M118 110L282 110L284 134L306 280L212 292L200 196L188 292L94 280L116 134Z' },
    { t: 'shade', d: 'M118 110L282 110L284 134L116 134Z' },
    { t: 'line', d: 'M190 134L186 164M210 134L214 164', w: 3 },
    { t: 'stitch', d: 'M98 266L186 277M302 266L214 277M136 142L146 198M264 142L254 198' },
  ],
  generic: [
    { t: 'body', d: 'M92 108L308 108L308 300L92 300Z' },
    { t: 'stitch', d: 'M106 122L294 122L294 286L106 286Z' },
    { t: 'shade', d: 'M92 300L308 300L292 318L108 318Z' },
  ],
};

export const isGarmentKind = (k: string): k is GarmentKind => Object.prototype.hasOwnProperty.call(SHAPES, k);

const INK = '19,51,39'; // Member Threads green, #133327

/** A decoration on a drawn piece: a club name, in varsity caps or a script. */
export type Mark = { text: string; color: string; style: 'varsity' | 'script' };

/**
 * Where a mark sits on each shape (centre x, baseline y, font size, widest it may
 * run). Full-chest on the plain tops, a left-chest hit where a zip or placket
 * runs down the middle, a leg hit on bottoms.
 */
const MARK_AT: Record<GarmentKind, { x: number; y: number; size: number; max: number; rotate?: number }> = {
  tee: { x: 200, y: 186, size: 34, max: 140 },
  longsleeve: { x: 200, y: 186, size: 34, max: 140 },
  crewneck: { x: 200, y: 188, size: 36, max: 150 },
  hoodie: { x: 200, y: 214, size: 36, max: 150 },
  rugby: { x: 200, y: 236, size: 26, max: 150 },
  polo: { x: 252, y: 152, size: 13, max: 50 },
  quarterzip: { x: 250, y: 150, size: 14, max: 54 },
  jacket: { x: 252, y: 168, size: 14, max: 54 },
  vest: { x: 244, y: 136, size: 13, max: 50 },
  cap: { x: 202, y: 218, size: 24, max: 104 },
  fivepanel: { x: 210, y: 204, size: 11, max: 44 },
  beanie: { x: 200, y: 268, size: 10, max: 30 },
  tote: { x: 200, y: 262, size: 34, max: 150 },
  pants: { x: 250, y: 150, size: 14, max: 50, rotate: -84 },
  shorts: { x: 252, y: 252, size: 14, max: 56 },
  generic: { x: 200, y: 214, size: 30, max: 160 },
};

function markSvg(kind: GarmentKind, m: Mark): string {
  const at = MARK_AT[kind];
  const varsity = m.style === 'varsity';
  const text = varsity ? m.text.toUpperCase() : m.text;
  const size = at.size;
  // Rough width of the set line; squeeze it to fit when it would run past `max`.
  const est = text.length * size * (varsity ? 0.72 : 0.5);
  const fit = est > at.max ? ` textLength="${at.max}" lengthAdjust="spacingAndGlyphs"` : '';
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const font = varsity
    ? `font-family="Rockwell, 'Georgia', serif" font-weight="700" letter-spacing="${(size * 0.04).toFixed(1)}"`
    : `font-family="'Snell Roundhand', 'Brush Script MT', 'Segoe Script', cursive" font-style="italic"`;
  const rot = at.rotate ? ` transform="rotate(${at.rotate} ${at.x} ${at.y})"` : '';
  return `<text x="${at.x}" y="${at.y}" text-anchor="middle" font-size="${size}" ${font} fill="${m.color}"${fit}${rot}>${esc}</text>`;
}

/**
 * The box every garment (and its shadow) fits inside, measured across all kinds.
 * `fit` crops to it, so a flat fills its frame the way a cropped mockup does, while
 * the garments keep their sizes relative to one another (a cap stays smaller than a hoodie).
 */
export const DRAWN_FIT = { x: 42, y: 50, w: 316, h: 325 } as const;

/** One garment, painted in `color` (a #hex), as a standalone SVG document. */
export function drawnSvg(kind: GarmentKind, color: string, mark?: Mark, fit = false): string {
  const parts = SHAPES[kind];
  const onDark = inkOn(color) === '#FFFFFF';
  const stitch = onDark ? 'rgba(255,255,255,0.55)' : `rgba(${INK},0.35)`;
  const hairline = onDark ? 'rgba(255,255,255,0.28)' : `rgba(${INK},0.22)`;
  const shade = onDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
  const outline = onDark ? 'rgba(0,0,0,0.45)' : `rgba(${INK},0.3)`;
  const bodies = parts.filter((p): p is Extract<Part, { t: 'body' }> => p.t === 'body');

  const drawn = parts.map((p) => {
    switch (p.t) {
      case 'body':
        return `<path d="${p.d}" fill="${color}" stroke="${outline}" stroke-width="1.5" stroke-linejoin="round"/>`;
      case 'accent':
        return `<path d="${p.d}" fill="#133327" stroke="rgba(0,0,0,0.5)" stroke-width="1.5" stroke-linejoin="round"/>`;
      case 'shade':
        return `<path d="${p.d}" fill="${color}" stroke="${outline}" stroke-width="1.2" stroke-linejoin="round"/>` +
          `<path d="${p.d}" fill="${onDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.1)'}"/>`;
      case 'line': {
        const w = p.w ?? 2;
        // A thick line in the cloth colour is a rib or a strap: painted, then outlined.
        return w >= 6
          ? `<path d="${p.d}" fill="none" stroke="${outline}" stroke-width="${w + 2.5}" stroke-linecap="round"/>` +
            `<path d="${p.d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
            `<path d="${p.d}" fill="none" stroke="${shade}" stroke-width="${w}" stroke-linecap="round"/>`
          : `<path d="${p.d}" fill="none" stroke="${hairline}" stroke-width="${w}" stroke-linecap="round"/>`;
      }
      case 'stitch':
        return `<path d="${p.d}" fill="none" stroke="${stitch}" stroke-width="1.6" stroke-dasharray="5 5" stroke-linecap="round"/>`;
      case 'dot':
        return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" fill="${hairline}"/>`;
    }
  });

  return (
    (fit
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${DRAWN_FIT.x} ${DRAWN_FIT.y} ${DRAWN_FIT.w} ${DRAWN_FIT.h}" width="${DRAWN_FIT.w * 3}" height="${DRAWN_FIT.h * 3}">`
      : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="1200" height="1200">') +
    '<defs><linearGradient id="l" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#fff" stop-opacity="0.22"/><stop offset="0.55" stop-color="#fff" stop-opacity="0"/>' +
    '<stop offset="1" stop-color="#000" stop-opacity="0.2"/></linearGradient>' +
    `<clipPath id="c">${bodies.map((b) => `<path d="${b.d}"/>`).join('')}</clipPath></defs>` +
    '<ellipse cx="200" cy="362" rx="120" ry="9" fill="#000" opacity="0.07"/>' +
    drawn.join('') +
    (mark ? markSvg(kind, mark) : '') +
    '<rect width="400" height="400" fill="url(#l)" clip-path="url(#c)"/>' +
    '</svg>'
  );
}
