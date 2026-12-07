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

export const COLORWAYS: Colorway[] = [
  { id: 'heather', name: 'Heather', body: '#C2C1BD', accent: '#1F2B45', edge: '#ECE5D4', heather: true },
  { id: 'forest', name: 'Forest', body: '#2E3F33', accent: '#ECE5D4', edge: '#2E3F33' },
  { id: 'navy', name: 'Navy', body: '#1F2B45', accent: '#ECE5D4', edge: '#1F2B45' },
  { id: 'cream', name: 'Cream', body: '#E6DECB', accent: '#2E3F33', edge: '#E6DECB' },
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
