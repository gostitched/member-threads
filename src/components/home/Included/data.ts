/**
 * Copy and data for "One price. Everything included." Carried over from the
 * Member Threads hoodie chapter (`src/lib/chapter.ts` there). The hoodie is
 * dressed in Member Threads' own name (the Design board follows a sample club,
 * Harbor Run Club); nothing here claims a real client.
 * Rules from the business, not taste:
 *  - Only decoration is shown as included. Custom labels, tags and packaging
 *    cost extra, so none of them is a detail or a line on the slip.
 *  - The claim is "no decoration upcharge", never "every choice costs the same".
 */

export const COPY = {
  title: ['One price.', 'Everything included.'],
  body: 'Embroidery, chenille, custom colors and design are built into one clear price per piece, quoted up front. No setup fees, and nothing added later.',
  hint: 'Click a detail to add it. Still $0.',
  hintTouch: 'Tap a detail to add it. Still $0.',
  reset: 'Start over',
  payoff: 'All added. The upcharge is still $0.',
};

export type Custom = 'color' | 'panels' | 'rib' | 'liner' | 'embroidery' | 'patch' | 'construction';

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
  { id: 'embroidery', word: 'Embroidery', add: 'Your logo, left chest', line: 'Satin-stitch chest logo', pin: [1205, 690] },
  { id: 'color', word: 'Color', add: 'Dyed in your colors', line: 'Custom color, {color}', pin: [700, 930] },
  { id: 'panels', word: 'Color blocking', add: 'Contrast sleeves & pocket', line: 'Contrast sleeves', pin: [1585, 1040] },
  { id: 'patch', word: 'Chenille', add: 'Your mark, sleeve', line: 'Chenille logo patch', pin: [455, 1200] },
  { id: 'construction', word: 'Construction', add: 'Contrast topstitching', line: 'Contrast topstitch', pin: [1262, 1330] },
  { id: 'rib', word: 'Rib', add: 'Contrast 2×2 heavy rib', line: '2×2 heavy rib', pin: [300, 1690] },
];

export type Colorway = { id: string; name: string; body: string; accent: string; edge: string; heather?: boolean };

/** Member Threads' palette. `accent` is the thread: rib, liner, satin, patch felt. */
export const COLORWAYS: Colorway[] = [
  { id: 'cream', name: 'Cream', body: '#EEE6D9', accent: '#133327', edge: '#EEE6D9' },
  { id: 'forest', name: 'Forest', body: '#133327', accent: '#EEE6D9', edge: '#133327' },
  { id: 'sand', name: 'Sand', body: '#C4B19A', accent: '#133327', edge: '#C4B19A' },
  { id: 'navy', name: 'Navy', body: '#223041', accent: '#C4B19A', edge: '#223041' },
];

/** Bodies dark enough to take light marks and light text on their swatch. */
export const DARK = ['forest', 'navy'];

/**
 * The hood liner's prints, in the order presses step through them; after the
 * last one the liner comes off. `name` is the label under the callout, `line`
 * the slip line, `desc` the words in the hoodie's description.
 */
export const LINER_PRINTS = [
  { id: 'solid', name: 'Solid', line: 'Contrast hood liner', desc: 'jersey' },
  { id: 'stripes', name: 'Rugby stripe', line: 'Rugby-stripe hood liner', desc: 'rugby-stripe' },
  { id: 'pinstripe', name: 'Pinstripe', line: 'Pinstripe hood liner', desc: 'pinstripe' },
  { id: 'checks', name: 'Check', line: 'Check hood liner', desc: 'check' },
  { id: 'stars', name: 'Varsity stars', line: 'Star-print hood liner', desc: 'star-print' },
] as const;
export type LinerPrint = (typeof LINER_PRINTS)[number]['id'];
export const linerPrintOf = (id: LinerPrint) => LINER_PRINTS.find((p) => p.id === id) ?? LINER_PRINTS[0];

/**
 * Colour blocking: which pieces take the contrast colour, in the order presses
 * step through them; after the last one the panels go back to the body colour.
 */
export const PANEL_SETS = [
  { id: 'sleeves', name: 'Sleeves', line: 'Contrast sleeves', desc: 'contrast sleeves', sleeves: true, pocket: false },
  { id: 'pocket', name: 'Pocket', line: 'Contrast pocket', desc: 'a contrast pocket', sleeves: false, pocket: true },
  { id: 'both', name: 'Sleeves + pocket', line: 'Contrast sleeves & pocket', desc: 'contrast sleeves and pocket', sleeves: true, pocket: true },
] as const;
export type PanelSet = (typeof PANEL_SETS)[number]['id'];
export const panelSetOf = (id: PanelSet) => PANEL_SETS.find((p) => p.id === id) ?? PANEL_SETS[0];

/** `dye` is a colour picked on the wheel; it wins over the preset `color`. `linerPrint` only counts while `liner` is on, `panelSet` while `panels` is. */
export type Look = Record<Exclude<Custom, 'color'>, boolean> & { color: number; colorSet: boolean; dye: string | null; linerPrint: LinerPrint; panelSet: PanelSet };

export const BLANK: Look = {
  color: 0, colorSet: false, dye: null, rib: false, liner: false, linerPrint: 'solid',
  panels: false, panelSet: 'sleeves',
  embroidery: false, patch: false, construction: false,
};

export const isOn = (look: Look, id: Custom) => (id === 'color' ? look.colorSet : look[id]);

/** Cream trim for dyed bodies: this site's lightest colourway. */
const CREAM = '#EEE6D9';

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
  c.id === 'liner' ? linerPrintOf(look.linerPrint).line
  : c.id === 'panels' ? panelSetOf(look.panelSet).line
  : c.line.replace('{color}', colorwayOf(look).name);

export const SLIP = {
  title: 'Upcharge summary',
  item: 'Item',
  upcharge: 'Upcharge',
  included: 'Included',
  always: 'Professional design',
  totalLabel: 'Decoration upcharge',
  total: '$0',
};
