/** Case studies: only what the photos and the existing site copy show. No quantities, quotes or timelines are claimed. */
export interface CaseStudy {
  slug: string;
  name: string;
  sector: string;
  title: [string, string];
  description: string;
  lede: string;
  cover: { src: string; alt: string; w: number; h: number };
  /** drawing: a design sheet, shown whole rather than cropped. */
  photos: { src: string; alt: string; w: number; h: number; drawing?: boolean }[];
  panels: { h: string; p: string[] }[];
  /** Category pages this project belongs with. */
  related: { href: string; label: string }[];
}

export const CASES: CaseStudy[] = [
  {
    slug: 'suny-upstate',
    name: 'SUNY Upstate',
    sector: 'Medical school',
    title: ['SUNY Upstate', 'Norton College of Medicine.'],
    description: 'A custom navy hoodie for SUNY Upstate Medical University’s Norton College of Medicine: the Upstate wordmark embroidered on the chest and the whole campus drawn across the back.',
    lede: 'A signature hoodie for SUNY Upstate Medical University’s Norton College of Medicine: the wordmark embroidered on the chest, the whole campus drawn across the back.',
    cover: { src: '/photos/upstate-flat-lay.webp', alt: 'Navy SUNY Upstate hoodies laid flat, some showing the embroidered chest wordmark and some the illustrated back', w: 1312, h: 1199 },
    photos: [
      { src: '/photos/upstate-back-art.webp', alt: 'The back artwork: SUNY Upstate Medical University above drawings of Upstate University Hospital, Weiskotten Hall, the Upstate Cancer Center, Golisano Children’s Hospital, anatomy sketches and NCOM', w: 1400, h: 1813 },
      { src: '/photos/upstate-drawing.webp', alt: 'The design drawing of the hoodie, front and back, before production', w: 2800, h: 1400, drawing: true },
      { src: '/photos/upstate-back.webp', alt: 'The finished hoodie from the back, showing the campus illustration in white', w: 2000, h: 1978 },
      { src: '/photos/upstate-left-chest.webp', alt: 'Close-up of the Upstate wordmark embroidered on the left chest', w: 520, h: 390 },
    ],
    panels: [
      { h: 'The idea.', p: ['A hoodie for the College of Medicine that felt like the place itself, not a stock sweatshirt with a logo on it.'] },
      { h: 'The design.', p: ['Our designers drew the campus by hand: Upstate University Hospital, Weiskotten Hall, the Upstate Cancer Center and Golisano Children’s Hospital, set among anatomy sketches, the Irving Ave sign and the college’s NCOM mark.', 'The front stays quiet, with the Upstate wordmark embroidered on the left chest. The drawing was revised with the school until it was right, at no extra cost.'] },
      { h: 'What we made.', p: ['A navy heavyweight hoodie, made from scratch, with the embroidered wordmark and the full campus illustration across the back. Decoration and design were included in the price per piece.'] },
    ],
    related: [{ href: '/custom-hoodies', label: 'Custom hoodies & sweatshirts' }],
  },
  {
    slug: 'chai-society',
    name: 'Chai Society',
    sector: 'Apparel collection',
    title: ['Chai Society', 'a matching collection.'],
    description: 'An embroidered striped crewneck, matching shorts and a tote: a custom apparel collection for Chai Society, the Scottsdale nonprofit for Jewish women in their 20s and 30s.',
    lede: 'An embroidered striped crewneck, matching shorts and a tote: a collection for Chai Society, the Scottsdale nonprofit for Jewish women in their 20s and 30s.',
    cover: { src: '/photos/chai-front-back.webp', alt: 'Two women in sage-striped Chai Society crewnecks and matching shorts, one facing forward and one showing the back', w: 768, h: 1024 },
    photos: [
      { src: '/photos/chai-model-tote.webp', alt: 'A woman wearing the striped Chai Society crewneck, carrying the cream and green tote', w: 768, h: 1024 },
      { src: '/photos/chai-tech-crewneck.webp', alt: 'The design drawing of the striped crewneck before production', w: 2400, h: 2400, drawing: true },
      { src: '/photos/chai-studio-tote.webp', alt: 'The full look in the studio: striped crewneck, jeans and the Chai Society tote', w: 768, h: 1024 },
      { src: '/photos/chai-embroidery-macro.webp', alt: 'Close-up of the script embroidery on the crewneck', w: 236, h: 178 },
    ],
    panels: [
      { h: 'The idea.', p: ['A collection members would wear outside of events: something that looked like a brand, not a giveaway.'] },
      { h: 'The design.', p: ['A sage-and-white striped fleece with a white collar and hem, arched CHAI lettering with a stitched script underneath, and the same mark on the back. Shorts in the matching stripe, and a cream tote with a green base and the name in script.'] },
      { h: 'What we made.', p: ['Three pieces made from scratch as one collection, with the stripe and colors matched across them. Embroidery and design were included in the price per piece.'] },
    ],
    related: [{ href: '/custom-crewnecks', label: 'Custom crewnecks' }, { href: '/custom-company-apparel', label: 'Collections for your organization' }],
  },
];

export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);
