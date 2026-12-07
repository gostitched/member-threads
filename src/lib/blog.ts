import { ABOUT, DESIGN, FAQ, PROCESS, SERVICES } from './content';

/**
 * Blog posts. Like content.ts, every sentence here is something gostitched.com
 * already says; most are read straight from content.ts so they stay in step.
 * Never state anything that isn't already true of the business.
 */
export type Block = { h?: string; p?: string[]; list?: string[] };
export type Post = { slug: string; title: string; description: string; date: string; blocks: Block[] };

const faq = (q: string) => FAQ.find((f) => f.q === q)?.a ?? [];
const step = (title: string) => PROCESS.find((p) => p.title === title)?.body ?? '';

export const POSTS: Post[] = [
  {
    slug: 'whats-included-in-the-price',
    title: 'What’s included in the price of custom apparel',
    description: 'Design, development and every decoration come in one flat price per piece. Here’s what that covers, and the few things quoted separately.',
    date: '2026-12-03',
    blocks: [
      { p: ABOUT.body },
      { h: 'One price per piece', p: [step('One price, all included'), faq('What costs extra?')[0]] },
      { h: 'Design is included', p: faq('Is design included?') },
      { h: 'What’s quoted separately', p: [faq('What costs extra?')[1]] },
      { h: 'Where to see prices', p: [...faq('Where do I see prices?'), ...faq('What’s the minimum?')] },
    ],
  },
  {
    slug: 'how-a-custom-apparel-order-works',
    title: 'How a custom apparel order works, from idea to delivery',
    description: 'Five steps from a rough idea to finished apparel at your door, and what you need to get started.',
    date: '2026-12-03',
    blocks: [
      ...PROCESS.map((s, i) => ({ h: `${i + 1}. ${s.title}`, p: [s.body] })),
      { h: 'How long it takes', p: faq('How long does it take?') },
    ],
  },
  {
    slug: 'custom-apparel-garments-and-decoration',
    title: 'Garments and decoration options for custom apparel',
    description: 'The garments Stitched makes and the ways it decorates them, with every decoration included in the price.',
    date: '2026-12-03',
    blocks: [
      { p: [SERVICES.intro] },
      { h: 'Garments', list: SERVICES.garments },
      { h: 'Decoration', list: SERVICES.decoration },
      { h: 'Included, like everything else', p: [step('One price, all included'), DESIGN.body] },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

/** "3 December 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Minutes to read at about 220 words a minute. */
export function readTime(post: Post) {
  const words = post.blocks.flatMap((b) => [b.h ?? '', ...(b.p ?? []), ...(b.list ?? [])]).join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
