import { Archivo, Newsreader } from 'next/font/google';

/**
 * Faces the home sections set themselves, so they hold whatever the root layout
 * loads. Both are Member Threads' (DESIGN.md: Type).
 *
 * `block`: Archivo at 900 and its widest (125), the logo's block face. Only for
 * numerals and names on garments.
 * `note`: Newsreader italic, the hand on the Design board's legal-pad page.
 */
export const block = Archivo({ subsets: ['latin'], axes: ['wdth'], display: 'swap' });
export const BLOCK = { fontFamily: block.style.fontFamily, fontWeight: 900, fontStretch: '125%' } as const;

export const note = Newsreader({ subsets: ['latin'], weight: '400', style: 'italic', display: 'swap' });
