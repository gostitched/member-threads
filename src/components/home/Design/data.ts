import { DESIGN } from '@/lib/content';

/**
 * "Design included." The section under "One price. Everything included."
 * Copy is Stitched's own (DESIGN in lib/content); the second title line only
 * restates "from concept through final artwork".
 *
 * The prints follow one real order, Chai Society, from idea to finished piece:
 * the rough idea on a legal pad (IdeaNote), the annotated design drawing, then
 * the crewneck on.
 */
export const TITLE = ['Design included.', 'From first sketch to final proof.'] as const;
export const BODY = DESIGN.body;

type Photo = { note?: true; src: string; alt: string; fit: 'cover' | 'contain'; ground: string; position?: string };

const PHOTOS: Photo[] = [
  // Drawn by IdeaNote; src/alt unused.
  { note: true, src: '', alt: '', fit: 'contain', ground: '#ECE8DF' },
  {
    src: '/photos/sophie-working-drawing.svg',
    alt: 'The working drawing of Sophie’s hoodie.',
    fit: 'contain',
    ground: '#ffffff',
  },
  {
    src: '/photos/sophie-piece-sweatset.webp',
    alt: 'Sophie’s finished sweat set.',
    fit: 'cover',
    ground: '#e9e8e4',
    position: '50% 40%',
  },
];

export const STEPS = DESIGN.steps.map((s, i) => ({ ...s, n: i + 1, photo: PHOTOS[i] }));
export type Step = (typeof STEPS)[number];
