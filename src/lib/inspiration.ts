import { LOOKBOOK_KIND_LABELS, type LookbookPiece, type LookbookPieceKind, type LookbookSet } from './catalog/types';

/** Get Inspired: the piece filters. The sets are the dashboard's lookbook. */

export type PieceGroup = 'hoodies' | 'tops' | 'bottoms' | 'hats' | 'extras';

export const PIECE_GROUPS: { id: PieceGroup; label: string }[] = [
  { id: 'hoodies', label: 'Hoodies & Crewnecks' },
  { id: 'tops', label: 'Tops' },
  { id: 'bottoms', label: 'Bottoms' },
  { id: 'hats', label: 'Hats' },
  { id: 'extras', label: 'Totes & Robes' },
];

export const GROUP_OF: Record<LookbookPieceKind, PieceGroup> = {
  hoodie: 'hoodies', zip_hoodie: 'hoodies', crewneck: 'hoodies', quarter_zip: 'hoodies',
  jersey: 'tops', polo: 'tops', tee: 'tops', baby_tee: 'tops', tank: 'tops', crop_top: 'tops',
  sweatpant: 'bottoms', jogger: 'bottoms', legging: 'bottoms', pj_pant: 'bottoms', short: 'bottoms', skirt: 'bottoms',
  hat: 'hats',
  tote: 'extras', other: 'extras',
};

export const pieceName = (p: LookbookPiece) => p.label ?? LOOKBOOK_KIND_LABELS[p.kind];
export const setName = (s: LookbookSet) => s.pieces.map(pieceName).join(' + ');
