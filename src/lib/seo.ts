import type { Metadata } from 'next';
import { SITE_NAME } from './site';

/** The Open Graph fields every page shares. Next replaces `openGraph` whole when a
 *  page sets its own (dropping inherited images too), so each page spreads these back in. */
export const OG_BASE = { type: 'website', siteName: SITE_NAME, locale: 'en_US' } as const;

/** The default share image: hero-field-trio from the live site (Woody Kelly, Unsplash License; see its public/photos/CREDITS.md), cropped to 1200x630. */
export const OG_IMAGE = { url: '/og.jpg', width: 1200, height: 630, alt: 'Three people in soft pastel hoodies standing in a golden field below the mountains.' };

/**
 * A page's title, description and canonical, with matching Open Graph and
 * Twitter fields, so link previews show the page itself rather than the home
 * page. The share image is OG_IMAGE unless `images` is given.
 */
/** A description cut to about 155 characters at a word, for search snippets. */
export function clip(text: string, max = 155): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '')}…`;
}

export function pageMeta(path: string, title: string, description: string, images?: { url: string; alt?: string }[]): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...OG_BASE, url: path, title, description, images: images ?? [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: (images ?? [OG_IMAGE]).map(({ url, alt }) => ({ url, alt })) },
  };
}
