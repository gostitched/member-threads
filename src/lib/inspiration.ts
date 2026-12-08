import { LOOKBOOK_KIND_LABELS, type LookbookPiece, type LookbookPieceKind, type LookbookSet } from './catalog/types';

/** Get Inspired: the piece filters. The sets are the dashboard's lookbook (or the local one). */

export type PieceGroup = 'hoodies' | 'tops' | 'outerwear' | 'bottoms' | 'hats' | 'extras';

/** In display order. A group with no sets on the wall isn't offered. */
export const PIECE_GROUPS: { id: PieceGroup; label: string }[] = [
  { id: 'hoodies', label: 'Hoodies & Crewnecks' },
  { id: 'tops', label: 'Tees, Polos & Rugbys' },
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'bottoms', label: 'Shorts & Sweats' },
  { id: 'hats', label: 'Hats' },
  { id: 'extras', label: 'Totes' },
];

export const GROUP_OF: Record<LookbookPieceKind, PieceGroup> = {
  hoodie: 'hoodies', zip_hoodie: 'hoodies', crewneck: 'hoodies', quarter_zip: 'hoodies',
  jersey: 'tops', polo: 'tops', tee: 'tops', baby_tee: 'tops', tank: 'tops', crop_top: 'tops',
  sweatpant: 'bottoms', jogger: 'bottoms', legging: 'bottoms', pj_pant: 'bottoms', short: 'bottoms', skirt: 'bottoms',
  hat: 'hats',
  tote: 'extras', other: 'extras',
};

/**
 * A piece's filter group. The dashboard has no outerwear or rugby kind yet, so an
 * 'other' piece is placed by its name: a jacket or vest is outerwear, a rugby a top.
 */
export function groupOf(p: LookbookPiece): PieceGroup {
  if (p.kind === 'other') {
    const name = (p.label ?? '').toLowerCase();
    if (/jacket|vest|coat|shell|anorak|gilet/.test(name)) return 'outerwear';
    if (/rugby|shirt/.test(name)) return 'tops';
  }
  return GROUP_OF[p.kind];
}

export const pieceName = (p: LookbookPiece) => p.label ?? LOOKBOOK_KIND_LABELS[p.kind];
export const setName = (s: LookbookSet) => s.pieces.map(pieceName).join(' + ');
