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
  body: 'Embroidery, extra print spots, custom colors and design are all built into one clear price, quoted up front. What you see is what you pay, with no surprise fees added later.',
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
  { id: 'print', word: 'Print', add: 'Mazel tov, pocket corner', line: 'Pocket print', pin: [1000, 1500] },
  { id: 'rib', word: 'Rib', add: 'Contrast 2×2 heavy rib', line: '2×2 heavy rib', pin: [300, 1690] },
];

export type Colorway = { id: string; name: string; body: string; accent: string; edge: string; heather?: boolean };

export const COLORWAYS: Colorway[] = [
  { id: 'cream', name: 'Cream', body: '#F1EBDD', accent: '#C8346E', edge: '#F1EBDD' },
  { id: 'pink', name: 'Ballet', body: '#F4C9D7', accent: '#151C46', edge: '#F4C9D7' },
  { id: 'sky', name: 'Sky', body: '#C9DBF1', accent: '#151C46', edge: '#C9DBF1' },
  { id: 'navy', name: 'Navy', body: '#151C46', accent: '#FBDAE5', edge: '#151C46' },
];

export type Look = Record<Exclude<Custom, 'color'>, boolean> & { color: number; colorSet: boolean };

export const BLANK: Look = {
  color: 0, colorSet: false, rib: false, liner: false,
  embroidery: false, print: false, patch: false, construction: false,
};

export const isOn = (look: Look, id: Custom) => (id === 'color' ? look.colorSet : look[id]);

export const lineOf = (c: Callout, look: Look) => c.line.replace('{color}', COLORWAYS[look.color].name);

export const SLIP = {
  title: 'Upcharge summary',
  item: 'Item',
  upcharge: 'Upcharge',
  included: 'Included',
  always: 'Professional design',
  totalLabel: 'Decoration upcharge',
  total: '$0',
};
