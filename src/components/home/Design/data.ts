/**
 * "Design included." The section under "One price. Everything included."
 * Copy is Member Threads' own (DESIGN_STEPS in the live site's lib/site.ts);
 * the second title line restates "from first sketch to final proof".
 *
 * The prints follow one sample order, Harbor Run Club (the club on the hoodie
 * above), from idea to finished piece: the rough idea on a legal pad
 * (IdeaNote), the annotated working drawing, then a finished set, worn. The
 * last is licensed stock (Unsplash, see public/photos/CREDITS.md in the live
 * site), not a client's piece.
 */
export const TITLE = ['Design included.', 'From first sketch to final proof.'] as const;
export const BODY = 'One designer on our team owns your collection from first sketch to final proof, at no additional cost.';

type Photo = { note?: true; src: string; alt: string; fit: 'cover' | 'contain'; ground: string; position?: string };

// Each step speaks to the print above it (note, working drawing, finished
// piece), so the board doesn't repeat the Process steps below word for word.
const STEP_COPY = [
  { title: 'Tell us about your organization', body: 'A rough idea is enough: a few words, a sketch, a screenshot of something your members already wear.' },
  { title: 'Meet your designer', body: 'Your designer turns it into a working drawing, with every color, placement and size marked.' },
  { title: 'Revise together', body: 'Change anything until it’s right. Revisions are part of the collection, never billed by the hour.' },
];

const PHOTOS: Photo[] = [
  // Drawn by IdeaNote; src/alt unused.
  { note: true, src: '', alt: '', fit: 'contain', ground: '#EEE6D9' },
  {
    src: '/photos/harbor-working-drawing.svg',
    alt: 'The working drawing of a club hoodie, annotated by the designer.',
    fit: 'contain',
    ground: '#ffffff',
  },
  {
    src: '/photos/lifestyle-sweatsuit-portrait.webp',
    alt: 'A finished heavyweight hoodie and sweatpant set, worn.',
    fit: 'cover',
    ground: '#E4DDD0',
    position: '50% 40%',
  },
];

export const STEPS = STEP_COPY.map((s, i) => ({ ...s, n: i + 1, photo: PHOTOS[i] }));
export type Step = (typeof STEPS)[number];
