/**
 * Copy and data for "One price. Everything included." Carried over from the
 * gostitched.com hoodie chapter (`src/lib/chapter.ts` there): Stitched's own
 * words. Rules from the business, not taste:
 *  - Only decoration is shown as included. Custom labels, tags and packaging
 *    cost extra, so none of them is a detail or a line on the slip.
 *  - The claim is "no decoration upcharge", never "every choice costs the same".
 */

export const COPY = {
  title: ['One price.', 'Everything included.'],
  body: 'Custom apparel used to mean picking a blank and paying extra for every change. Stitched builds each piece from scratch instead, so the fit, fabric, color, trims, and decoration are all yours to shape, at the price we quote up front.',
  hint: 'Click a detail to add it. Still $0.',
  hintTouch: 'Tap a detail to add it. Still $0.',
  reset: 'Start over',
  payoff: 'All added. The upcharge is still $0.',
};

export type Custom = 'color' | 'rib' | 'liner' | 'embroidery' | 'print' | 'patch' | 'construction';

export type Callout = {
  id: Custom;
  word: string;
  /** What pressing it does, before it's done. */
  add: string;
  /** The slip line it prints. `{color}` is filled in. */
  line: string;
  /** Where its hotspot sits on the drawing, in drawing units (see ./geometry). */
  pin: [number, number];
};

/** In the drawing's reading order: hood, chest, sleeve, body, hem. */
export const CALLOUTS: Callout[] = [
  { id: 'liner', word: 'Hood liner', add: 'Contrast jersey inside', line: 'Contrast hood liner', pin: [1100, 300] },
  { id: 'embroidery', word: 'Embroidery', add: 'Satin logo, left chest', line: 'Satin embroidery', pin: [1205, 690] },
  { id: 'color', word: 'Color', add: 'Custom-dyed body', line: 'Custom color, {color}', pin: [700, 930] },
  { id: 'patch', word: 'Patch', add: 'Submark patch, sleeve', line: 'Custom patch', pin: [455, 1200] },
  { id: 'construction', word: 'Construction', add: 'Contrast topstitching', line: 'Contrast topstitch', pin: [1262, 1330] },
  { id: 'print', word: 'Print', add: 'Est. 2026, pocket corner', line: 'Pocket print', pin: [1000, 1500] },
  { id: 'rib', word: 'Rib', add: 'Contrast 2×2 heavy rib', line: '2×2 heavy rib', pin: [300, 1690] },
];

export type Colorway = { id: string; name: string; body: string; accent: string; edge: string; heather?: boolean };

const CREAM = '#ECE5D4';

/** Heather grey is the stock fleece the hoodie starts in; Color steps through the rest. */
export const COLORWAYS: Colorway[] = [
  { id: 'heather', name: 'Heather grey', body: '#DDDDDA', accent: '#1F2B45', edge: CREAM, heather: true },
  { id: 'black', name: 'Black', body: '#1D1D1F', accent: CREAM, edge: '#1D1D1F' },
  { id: 'navy', name: 'Navy', body: '#1F2B45', accent: CREAM, edge: '#1F2B45' },
  { id: 'forest', name: 'Forest', body: '#2E3F33', accent: CREAM, edge: '#2E3F33' },
  { id: 'burgundy', name: 'Burgundy', body: '#5B2230', accent: CREAM, edge: '#5B2230' },
  { id: 'sage', name: 'Sage', body: '#A4AE96', accent: '#2E3F33', edge: CREAM },
  { id: 'dusty-blue', name: 'Dusty blue', body: '#93A6BA', accent: '#1F2B45', edge: CREAM },
  { id: 'cream', name: 'Cream', body: '#E6DECB', accent: '#2E3F33', edge: '#E6DECB' },
];

/**
 * The hood liner's prints, in the order presses step through them; after the
 * last one the liner comes off. `name` is the label under the callout, `line`
 * the slip line, `desc` the words in the hoodie's description.
 */
export const LINER_PRINTS = [
  { id: 'solid', name: 'Solid', line: 'Contrast hood liner', desc: 'jersey' },
  { id: 'stars', name: 'Stars', line: 'Star-print hood liner', desc: 'star-print' },
  { id: 'stripes', name: 'Stripes', line: 'Striped hood liner', desc: 'striped' },
  { id: 'dots', name: 'Polka dots', line: 'Polka-dot hood liner', desc: 'polka-dot' },
  { id: 'checks', name: 'Checks', line: 'Checkerboard hood liner', desc: 'checkerboard' },
] as const;
export type LinerPrint = (typeof LINER_PRINTS)[number]['id'];
export const linerPrintOf = (id: LinerPrint) => LINER_PRINTS.find((p) => p.id === id) ?? LINER_PRINTS[0];

/** `dye` is a colour picked on the wheel; it wins over the preset `color`. `linerPrint` only counts while `liner` is on. */
export type Look = Record<Exclude<Custom, 'color'>, boolean> & { color: number; colorSet: boolean; dye: string | null; linerPrint: LinerPrint };

export const BLANK: Look = {
  color: 0, colorSet: false, dye: null, rib: false, liner: false, linerPrint: 'solid',
  embroidery: false, print: false, patch: false, construction: false,
};

export const isOn = (look: Look, id: Custom) => (id === 'color' ? look.colorSet : look[id]);

/* ── Colour maths for the dye wheel ─────────────────────────────────────── */

const toRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
const toHex = (rgb: number[]) => '#' + rgb.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();

/** Relative luminance (WCAG). */
export function luminance(hex: string) {
  const [r, g, b] = toRgb(hex).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

/** h in degrees, s and v from 0 to 1. */
export function hsvToHex(h: number, s: number, v: number) {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return toHex([f(5), f(3), f(1)]);
}

export function hexToHsv(hex: string): [number, number, number] {
  const [r, g, b] = toRgb(hex);
  const v = Math.max(r, g, b), d = v - Math.min(r, g, b);
  const h = d === 0 ? 0 : v === r ? ((g - b) / d) % 6 : v === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [((h * 60) + 360) % 360, v === 0 ? 0 : d / v, v];
}

function hexToHsl(hex: string): [number, number, number] {
  const [r, g, b] = toRgb(hex);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  const [h] = hexToHsv(hex);
  return [h, s, l];
}
function hslToHex(h: number, s: number, l: number) {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return toHex([f(0), f(8), f(4)]);
}

/**
 * The trim colour (rib, hood liner, print, patch, topstitch) for a dyed body:
 * cream on dark bodies, a deep shade of the body's own hue on light ones,
 * whichever stands out more against it.
 */
export function trimFor(body: string) {
  const [h, s] = hexToHsl(body);
  const deep = hslToHex(h, Math.min(s, 0.45), 0.2);
  return contrast(body, CREAM) >= contrast(body, deep) ? CREAM : deep;
}

/** The colourway the hoodie is drawn in: the dyed colour if there is one. */
export function colorwayOf(look: Look): Colorway {
  if (!look.dye) return COLORWAYS[look.color];
  const accent = trimFor(look.dye);
  return { id: 'dye', name: `Dyed ${look.dye}`, body: look.dye, accent, edge: accent === CREAM ? look.dye : CREAM };
}

export const lineOf = (c: Callout, look: Look) =>
  c.id === 'liner' ? linerPrintOf(look.linerPrint).line : c.line.replace('{color}', colorwayOf(look).name);

export const SLIP = {
  title: 'Upcharge summary',
  item: 'Item',
  upcharge: 'Upcharge',
  included: 'Included',
  always: 'Professional design',
  totalLabel: 'Decoration upcharge',
  total: '$0',
};
