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
export const TITLE = ['Design included.', 'From sketch to final artwork.'] as const;
export const BODY = DESIGN.body;

type Photo = { note?: true; src: string; alt: string; fit: 'cover' | 'contain'; ground: string; position?: string };

const PHOTOS: Photo[] = [
  // Drawn by IdeaNote; src/alt unused.
  { note: true, src: '', alt: '', fit: 'contain', ground: '#ECE8DF' },
  {
    src: '/photos/chai-tech-crewneck.webp',
    alt: 'A design drawing of the Chai Society crewneck, with handwritten notes on the collar, cuffs and embroidery.',
    fit: 'contain',
    ground: '#ffffff',
  },
  {
    src: '/photos/chai-hero-phone.webp',
    alt: 'The finished Chai Society crewneck: sage stripes, white collar and cuffs, CHAI in appliqué and society in script.',
    fit: 'cover',
    ground: '#e9e8e4',
    position: '50% 40%',
  },
];

export const STEPS = DESIGN.steps.map((s, i) => ({ ...s, n: i + 1, photo: PHOTOS[i] }));
export type Step = (typeof STEPS)[number];
