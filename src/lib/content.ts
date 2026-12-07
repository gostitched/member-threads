/**
 * Everything the site says. All of it is carried over from the existing
 * gostitched.com copy; nothing here is new claims. Keep it that way: never
 * state something that isn't already true of the business.
 */
export const ORDER_URL = 'https://app.gostitched.com/request';
/** Origin of the dashboard app that serves the intake form (override for local dashboards). */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.gostitched.com';
/** The framed intake form itself (embed contract v1), the same document gostitched.com frames. */
export const REQUEST_FORM_URL = `${APP_URL}/embed/v1/form?embed=true&key=emb_live_NGvIwbuofqui3d54tGp97zcJ`;
export const EMAIL = 'hello@themitzvahstudio.com';
export const INSTAGRAM = 'https://www.instagram.com/gostitched/';

export const NAV = [
  { href: '/#process', label: 'How It Works' },
  { href: '/catalog', label: 'The Goods' },
  { href: '/#faq', label: 'FAQ' },
];

export const HERO = {
  line: 'Custom collections for Bar, Bat and B’nai Mitzvahs, designed around the kid and made to wear long after the party.',
  meta: 'Made from scratch',
  /** Hero headline, one entry per line. */
  title: ['Your party.', 'Your collection.'],
};

export const ABOUT = {
  title: ['One price.', 'Everything', 'included.'],
  body: [
    'Custom apparel used to mean picking a blank and paying extra for every change.',
    'Stitched builds each piece from scratch instead, so the fit, fabric, color, trims, and decoration are all yours to shape, at the price we quote up front.',
  ],
};

export const SERVICES = {
  intro: 'If you can describe it, sketch it, screenshot it or dream it up, we’ll figure out how to make it. Decoration included, like everything else.',
  garments: ['Tees', 'Hoodies', 'Crewnecks', 'Quarter-zips', 'Polos', 'Jackets', 'Varsity jackets', 'Caps', 'Totes'],
  decoration: ['Embroidery', '3D puff embroidery', 'Screen printing', 'Chenille patches', 'Appliqué', 'Woven patches', 'Foil', 'Rhinestones'],
};

export const DESIGN = {
  title: 'Design included.',
  body: 'One designer on our team owns the collection from first sketch to final proof, at no additional cost.',
  steps: [
    { title: 'Tell us about the kid', body: 'Their colors, what they wear, the venue, the vibe. A planner’s deck or a few screenshots is plenty.' },
    { title: 'Meet your designer', body: 'One designer on our team owns the collection from first sketch to final proof.' },
    { title: 'Revise together', body: 'Change the colors, the pieces, the artwork. Design is part of the collection, never billed by the hour.' },
  ],
};

export const PROCESS = [
  { title: 'Tell us about the kid', body: 'Their colors, what they wear, the venue, the vibe. A planner’s deck or a few screenshots is plenty.' },
  { title: 'Meet your designer', body: 'One designer on our team owns the collection from first sketch to final proof.' },
  { title: 'Revise together', body: 'Change the colors, the pieces, the artwork. Design is part of the collection, never billed by the hour.' },
  { title: 'Approve it', body: 'You sign off on every piece and the full collection price before anything is made.' },
  { title: 'We make it', body: 'We cut, sew and finish every piece from scratch, then deliver the collection ready for the weekend.' },
];

export const WORK = [
  { id: 'rachel', name: 'Game-day jersey', sector: 'Bat Mitzvah', note: 'A mesh football jersey with her name in script across the back.' },
  { id: 'ava', name: 'Bouquet hoodie', sector: 'Bat Mitzvah', note: 'A cream hoodie with an embroidered bouquet across the back.' },
];

export const FOUNDER = {
  hi: 'hi, I’m Ethan',
  body: [
    'I started Stitched in 2023 making apparel for my own college clubs.',
    'Now we make it for other people’s clubs, and for companies, events, weddings and b’nai mitzvahs. Same idea as the first batch: you tell us what you want, and we make it.',
  ],
};

export const FAQ = [
  { q: 'What can you make?', a: 'Heavyweight hoodies, sweatpants, pajama pants, baby tees, jerseys, hats, matching sets, totes and more, finished with chenille, puff print, embroidery, satin script and more.' },
  { q: 'What does a collection cost?', a: 'Cost comes down to the pieces you choose and how many of each. You can price any product in our catalog, and most collections land between $5k and $10k.' },
  { q: 'Does customizing cost extra?', a: 'No. Embroidery, extra print spots, custom colors and design are all built into one clear price, quoted up front.' },
  { q: 'Is design included?', a: 'Yes. One designer on our team owns the collection from first sketch to final proof. Design is never billed by the hour.' },
  { q: 'How far out should we start?', a: '8 to 12 weeks. Tighter dates are sometimes possible. Tell us yours and we check it first.' },
  { q: 'Is there a minimum?', a: 'It depends on the piece. Each product in the catalog lists its own minimum. Under it? Reach out anyway and we’ll see what we can do.' },
  { q: 'What do I need to get started?', a: 'Their colors, what they wear, the venue, the vibe. A planner’s deck or a few screenshots is plenty.' },
  { q: 'Who actually makes it?', a: 'We do. Made by Stitched, our own design and production team. No blanks with a logo pressed on.' },
];

export const LABELS = [
  { name: 'Celebration Collective', url: 'https://www.wearcelebration.com', blurb: 'Matching sets for bachelorettes, birthdays and every group trip.' },
  { name: 'The Mitzvah Studio', url: 'https://themitzvahstudio.com', blurb: 'Favors and party pieces, ready for the date.' },
  { name: 'Altar Atelier', url: 'https://www.altaratelier.com', blurb: 'Robes, gifts and pieces for your welcome bags.' },
  { name: 'Member Threads', url: 'https://www.memberthreads.com', blurb: 'Sized for each member and shipped to each one.' },
];

export const CLOSING = { big: ['got a club?', 'a company?', 'a wedding?'], line: 'Anything you can imagine. Everything included.' };

/**
 * About section copy. Everything here comes from gostitched.com (founder note,
 * "How it works" steps, the custom-vs-catalog lines); nothing new is claimed.
 */
export const ABOUT_PAGE = {
  label: 'About',
  kicker: 'who makes it',
  since: 'Since 2023',
  statement: 'Custom apparel used to mean picking a blank and paying extra for every change. Stitched builds each piece from scratch instead.',
  founder: {
    name: 'Ethan Scher',
    role: 'Founder',
    photo: '/photos/ethan-scher.jpg',
    photoAlt: 'Ethan Scher, founder of Stitched, at his graduation',
    hi: 'hi, I’m Ethan',
    body: [
      'I started Stitched in 2023 making apparel for my own college clubs.',
      'Now we make it for other people’s clubs, and for companies, events, weddings and b’nai mitzvahs. Same idea as the first batch: you tell us what you want, and we make it.',
    ],
  },
  /** Who Stitched makes for, as the live site lists it. */
  forWho: ['College clubs', 'Companies', 'Events', 'Weddings', 'B’nai mitzvahs'],
  /** What makes it different, from the live site's "How it works" and custom lines. */
  pillars: [
    { n: '01', title: 'Made from scratch', body: 'Pattern, fabric, fit and construction. Every last detail.' },
    { n: '02', title: 'Design included', body: 'Our in-house design team develops your concept from scratch. Revisions are included until it’s exactly right.' },
    { n: '03', title: 'One flat rate', body: 'Your quote covers design, development, and all decoration at one flat price per piece. No decoration upcharges.' },
  ],
  idea: 'A screenshot, sketch, reference, or just a rough idea. Whatever you have, we’ll take it from there.',
  labelsIntro: 'The Stitched family',
};

/**
 * The About page story, told in Ethan's voice, top to bottom. Built only from
 * what gostitched.com already says (founder note, the from-scratch line, the
 * "How it works" steps); the order is the story the user asked for:
 * Ethan first, why he started it, what Stitched is now, how it works.
 */
export const ABOUT_STORY = {
  title: 'Our story',
  /** The owner's own text, verbatim. `lead` marks the short line set apart. */
  story: [
    'Stitched was founded by Ethan Scher, who got his start in the apparel industry as his fraternity’s apparel chair at the University of Arizona. What started as ordering merchandise for his own fraternity eventually led him to launch Chapter Clothing Co. in 2023.',
    'Over the next few years, Ethan built an international manufacturing network and a team specializing in custom apparel design, development, and production.',
    'Through building Chapter, he recognized how outdated much of the custom apparel industry was. Customers were limited to existing blanks, charged extra for different decoration methods, and often forced to compromise on the quality and design of their merchandise.',
    'Stitched was created to change that.',
    'Rather than purchasing pre-made garments and decorating them, we manufacture our apparel from scratch. This gives our customers control over everything from fabric weight and fit to custom colors, embroidery, stitching, and labels.',
    'We also wanted to simplify the way custom apparel is priced. Every garment has one all-inclusive price, regardless of how many design elements or decoration methods are incorporated. Our design services are complimentary, and our minimums start at just 36 pieces.',
    'Today, Stitched brings the manufacturing capabilities typically reserved for established clothing brands to businesses, celebrations, organizations, and individuals.',
    'Our goal is simple: to make truly custom, high-quality apparel accessible without the complexity, limitations, and unnecessary costs that have traditionally come with it.',
  ],
  lead: 3,
  /** Sidebar facts, each taken from the story above. */
  facts: [
    { title: 'How we work', items: ['Made from scratch', 'One all-inclusive price', 'Design included', 'Minimums from 36 pieces'] },
    { title: 'Who we make for', items: ['Businesses', 'Celebrations', 'Organizations', 'Individuals'] },
  ],
  familyTitle: 'The Stitched family',
  sign: { name: 'Ethan Scher', role: 'Founder' },
  photo: { src: '/photos/ethan-scher.jpg', alt: 'Ethan Scher, founder of Stitched, at his graduation' },
  /** More cards down the photo column, under the portrait. */
  more: [
    {
      src: '/photos/ethan-cutting-floor.jpg',
      alt: 'Ethan Scher smiling at a cutting table on a factory floor, his hand on an upright fabric cutter, while a worker beside him stacks striped fabric.',
      position: '38% 62%',
      sign: { name: 'On the cutting floor', role: 'Production' },
    },
  ],
};

