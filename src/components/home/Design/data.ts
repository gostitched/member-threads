/**
 * "Design included." The section under "One price. Everything included."
 * Copy is Member Threads' own (DESIGN_STEPS in the live site's lib/site.ts);
 * the second title line restates "from first sketch to final proof".
 *
 * The prints follow one real collection, Blossoms, from idea to finished piece:
 * the rough idea on a legal pad (IdeaNote, an illustration, not the club's
 * actual message), the annotated working drawing, then the finished set, worn.
 */
export const TITLE = ['Design included.', 'From first sketch to final proof.'] as const;
export const BODY = 'One designer on our team owns your collection from first sketch to final proof, at no additional cost.';

type Photo = { note?: true; src: string; alt: string; fit: 'cover' | 'contain'; ground: string; position?: string; /** About how wide the photo is drawn, cropped edges included. */ sizes?: string };

// Each step speaks to the print above it (note, working drawing, finished
// piece), so the board doesn't repeat the Process steps below word for word.
const STEP_COPY = [
  { title: 'Introduce your organization', body: 'A rough idea is enough: a few words, a sketch, a screenshot of something your members already wear.' },
  { title: 'Meet your designer', body: 'Your designer turns it into a working drawing, with every color, placement and size marked.' },
  { title: 'Revise together', body: 'Change anything until it’s right. Revisions are part of the collection, never billed by the hour.' },
];

const PHOTOS: Photo[] = [
  // Drawn by IdeaNote; src/alt unused.
  { note: true, src: '', alt: '', fit: 'contain', ground: '#EEE6D9' },
  {
    src: '/photos/blossoms-working-drawing.svg',
    alt: 'The working drawing of the Blossoms striped mockneck: a blue and white stripe, white collar, cuffs and bottom band, BLOSSOMS embroidered across the chest and “est. 2014” on the cuff.',
    fit: 'contain',
    ground: '#ffffff',
  },
  {
    src: '/photos/blossoms-set.webp',
    sizes: '(max-width: 640px) 59vw, 23vw',
    alt: 'Three members in the finished Blossoms set: striped crewnecks with BLOSSOMS embroidered in blue, a tank and matching shorts with the name in script.',
    fit: 'cover',
    ground: '#E9E4DC',
    position: '50% 38%',
  },
];

export const STEPS = STEP_COPY.map((s, i) => ({ ...s, n: i + 1, photo: PHOTOS[i] }));
export type Step = (typeof STEPS)[number];
