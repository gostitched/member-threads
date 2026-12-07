/**
 * The catalog's view of products: the style groups the live site files products
 * under, and the few readings a card or style page needs. Pure, safe on both sides.
 */
import type { CatalogProduct } from '@/lib/catalog/types';
import { entryPrice, formatMoney, includedDecoration, leadTimeLabel } from '@/lib/catalog/util';

/** The live site's grouping (CollectionBuilder.tsx GROUPS), reused as is. */
export const GROUPS: { label: string; cats: string[] }[] = [
  { label: 'Hoodies & Crewnecks', cats: ['Hoodies', 'Zip Hoodies', 'Crewnecks', 'Quarter Zips', 'Mock Necks', 'Track Jackets'] },
  { label: 'Tees & Tanks', cats: ['T-Shirts', 'Baby Tees', 'Long Sleeve T-Shirts', 'Tank Tops', 'Crop Tops'] },
  { label: 'Jerseys & Polos', cats: ['Jerseys', 'Polos'] },
  { label: 'Sweats & Leggings', cats: ['Sweatpants', 'Track Pants', 'Leggings'] },
  { label: 'Shorts & Skirts', cats: ['Athletic Shorts', 'Sweatshorts', 'Skirts'] },
  { label: 'Sleep & Lounge', cats: ['Loungewear', 'Pajamas', 'Sleepwear', 'Robes'] },
  { label: 'Hats & Accessories', cats: ['Hats', 'Beanies', 'Totes', 'Bags', 'Accessories', 'Socks'] },
];
const OTHER = 'More Styles';

export interface Group { label: string; slug: string; items: CatalogProduct[] }

export const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function groupsOf(products: CatalogProduct[]): Group[] {
  const known = new Set(GROUPS.flatMap((g) => g.cats));
  const out = GROUPS.map((g) => ({ label: g.label, slug: slugify(g.label), items: products.filter((p) => g.cats.includes(p.category ?? '')) }));
  out.push({ label: OTHER, slug: slugify(OTHER), items: products.filter((p) => !known.has(p.category ?? '')) });
  return out.filter((g) => g.items.length > 0);
}

/** Front is the primary image; back is the next one, when there is one. */
export function views(p: CatalogProduct): { front: CatalogProduct['images'][number] | null; back: CatalogProduct['images'][number] | null } {
  const front = p.images.find((i) => i.isPrimary) ?? p.images[0] ?? null;
  const back = p.images.find((i) => i !== front) ?? null;
  return { front, back };
}

export function fromPrice(p: CatalogProduct): string | null {
  const e = entryPrice(p);
  return e ? formatMoney(e.cents, e.currency) : null;
}

const SIZE_LADDER = ['2XS', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL', '6XL'];

/** An unbroken run of standard sizes collapses to its ends ("2XS–4XL"); anything else is listed. */
export function sizesLabel(p: CatalogProduct): string | null {
  if (p.sizeMode === 'one_size') return 'One size';
  if (p.sizes.length === 0) return null;
  const codes = p.sizes.map((s) => s.code.toUpperCase().replace(/^XXS$/, '2XS').replace(/^XXL$/, '2XL'));
  const at = codes.map((c) => SIZE_LADDER.indexOf(c));
  const unbroken = codes.length > 2 && at.every((n, i) => n >= 0 && (i === 0 || n === at[i - 1] + 1));
  return unbroken ? `${codes[0]}–${codes[codes.length - 1]}` : p.sizes.map((s) => s.code).join(', ');
}

const ozPerSqYd = (gsm: number) => (gsm * 0.0295).toFixed(1);

/** The spec table: only the rows this style has an answer for. */
export function specRows(p: CatalogProduct, minimum: number | null): Array<[string, string]> {
  const rows: Array<[string, string | null]> = [
    ['Sizes', sizesLabel(p)],
    ['Fabric', p.fabric],
    ['Weight', p.gsm ? `${p.gsm} gsm, ${ozPerSqYd(p.gsm)} oz/yd²` : null],
    ['Fit', p.fit],
    ['Minimum', minimum ? `${minimum} pieces` : null],
    ['Delivery time', leadTimeLabel(p) && `~${leadTimeLabel(p)}`],
    ['Decoration', includedDecoration(p.decorationMethods).length ? decorationLabel(includedDecoration(p.decorationMethods)) : null],
    ['Made in', p.countryOfOrigin],
    ['Care', p.careInstructions],
  ];
  return rows.filter((r): r is [string, string] => Boolean(r[1]));
}

/** Twelve methods is a paragraph, not a cell: name the common ones and count the rest. */
export function decorationLabel(methods: string[]): string {
  const clean = methods.map((m) => m.replace(/\s*\(.*\)$/, ''));
  if (clean.length <= 4) return clean.join(', ');
  return `${clean.slice(0, 3).join(', ')} and ${clean.length - 3} more`;
}

/** Where a quote for these styles goes. */
export const quoteHref = (slugs: string[]) => `/order?items=${encodeURIComponent(slugs.join(','))}`;

/** The homepage's four: featured styles first, then a hoodie, a tee, a jersey and sweats, then one per group. */
export function homePicks(products: CatalogProduct[]): CatalogProduct[] {
  const out = products.filter((p) => p.isFeatured && p.images.length > 0);
  for (const slug of ['signature-hoodie', 'heavyweight-hoodie', 'leo-t-shirt', 'eddie-football-jersey', 'levi-sweatpants']) {
    const p = products.find((x) => x.slug === slug);
    if (p && !out.includes(p)) out.push(p);
  }
  for (const g of groupsOf(products)) {
    const p = g.items.find((x) => x.images.length > 1 && !out.includes(x));
    if (p) out.push(p);
  }
  return out.slice(0, 4);
}
