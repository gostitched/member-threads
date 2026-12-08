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

/** `linerPrint` only counts while `liner` is on, `panelSet` while `panels` is. */
export type Look = Record<Exclude<Custom, 'color'>, boolean> & { color: number; colorSet: boolean; linerPrint: LinerPrint; panelSet: PanelSet };

export const BLANK: Look = {
  color: 0, colorSet: false, rib: false, liner: false, linerPrint: 'solid',
  panels: false, panelSet: 'sleeves',
  embroidery: false, patch: false, construction: false,
};

export const isOn = (look: Look, id: Custom) => (id === 'color' ? look.colorSet : look[id]);

export const lineOf = (c: Callout, look: Look) =>
  c.id === 'liner' ? linerPrintOf(look.linerPrint).line
  : c.id === 'panels' ? panelSetOf(look.panelSet).line
  : c.line.replace('{color}', COLORWAYS[look.color].name);

export const SLIP = {
  title: 'Upcharge summary',
  item: 'Item',
  upcharge: 'Upcharge',
  included: 'Included',
  always: 'Professional design',
  totalLabel: 'Decoration upcharge',
  total: '$0',
};
