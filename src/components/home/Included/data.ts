/**
 * Copy and data for "One price. Everything included." Carried over from the
 * Member Threads hoodie chapter (`src/lib/chapter.ts` there). The hoodie is
 * dressed for Harbor Run Club, the sample organization the Design board's
 * working drawing follows too; nothing here claims a real client.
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

export type Custom = 'color' | 'rib' | 'liner' | 'embroidery' | 'patch' | 'construction';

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
  { id: 'embroidery', word: 'Embroidery', add: 'Club name, left chest', line: 'Satin-stitch club name', pin: [1205, 690] },
  { id: 'color', word: 'Color', add: 'Dyed in your colors', line: 'Custom color, {color}', pin: [700, 930] },
  { id: 'patch', word: 'Chenille', add: 'Club letter, sleeve', line: 'Chenille letter patch', pin: [455, 1200] },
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

/** `linerPrint` only counts while `liner` is on. */
export type Look = Record<Exclude<Custom, 'color'>, boolean> & { color: number; colorSet: boolean; linerPrint: LinerPrint };

export const BLANK: Look = {
  color: 0, colorSet: false, rib: false, liner: false, linerPrint: 'solid',
  embroidery: false, patch: false, construction: false,
};

export const isOn = (look: Look, id: Custom) => (id === 'color' ? look.colorSet : look[id]);

export const lineOf = (c: Callout, look: Look) =>
  c.id === 'liner' ? linerPrintOf(look.linerPrint).line : c.line.replace('{color}', COLORWAYS[look.color].name);

export const SLIP = {
  title: 'Upcharge summary',
  item: 'Item',
  upcharge: 'Upcharge',
  included: 'Included',
  always: 'Professional design',
  totalLabel: 'Decoration upcharge',
  total: '$0',
};
