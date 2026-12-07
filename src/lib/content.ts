/**
 * Everything the site says. All of it is carried over from the existing
 * gostitched.com copy; nothing here is new claims. Keep it that way: never
 * state something that isn't already true of the business.
 */
export const ORDER_URL = 'https://app.gostitched.com/request';
/** Origin of the dashboard app that serves the intake form (override for local dashboards). */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.gostitched.com';
/** The framed intake form itself (embed contract v1), the same document gostitched.com frames. */
export const REQUEST_FORM_URL = `${APP_URL}/embed/v1/form?embed=true`;
export const EMAIL = 'hello@gostitched.com';
export const INSTAGRAM = 'https://www.instagram.com/gostitched/';

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/#process', label: 'Process' },
  { href: '/catalog', label: 'Catalog' },
  { href: '/#faq', label: 'FAQ' },
];

export const HERO = {
  line: 'Apparel collections made from scratch for your brand. Decoration and design are included in one flat rate.',
  meta: 'Made to order',
  /** Hero headline, one entry per line. */
  title: ['Your imagination.', 'Down to the last stitch.'],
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
  body: 'Our in-house design team works with you from concept through final artwork, at no additional cost.',
  steps: [
    { title: 'Send us your idea', body: 'A sketch on a napkin, a reference photo or one sentence about what you want is enough to start.' },
    { title: 'Work with a designer', body: 'A graphic designer on our team takes your idea and draws up the design for your order.' },
    { title: 'Revise until you love it', body: 'Ask for changes until it’s right. None of it is billed by the hour.' },
  ],
};

export const PROCESS = [
  { title: 'Send us your idea', body: 'A screenshot, sketch, reference, or just a rough idea. Whatever you have, we’ll take it from there.' },
  { title: 'We design it with you', body: 'Our in-house design team develops your concept from scratch. Revisions are included until it’s exactly right.' },
  { title: 'One price, all included', body: 'Your quote covers design, development, and all decoration at one flat price per piece. No decoration upcharges.' },
  { title: 'We make it', body: 'Your collection goes into production with premium materials, custom details, and strict quality control.' },
  { title: 'Delivered to you', body: 'Finished, packed, and delivered to your chapter house, office, or event, ready to wear.' },
];

export const WORK = [
  {
    id: 'upstate', name: 'SUNY Upstate', sector: 'Medical school',
    note: 'A signature hoodie for SUNY Upstate Medical University’s Norton College of Medicine: the wordmark embroidered on the chest, the whole campus drawn across the back.',
  },
  {
    id: 'chai', name: 'Chai Society', sector: 'Apparel collection',
    note: 'An embroidered striped crewneck, matching shorts and a tote: a collection for Chai Society, the Scottsdale nonprofit for Jewish women in their 20s and 30s.',
  },
];

export const FOUNDER = {
  hi: 'hi, I’m Ethan',
  body: [
    'I started Stitched in 2023 making apparel for my own college clubs.',
    'Now we make it for other people’s clubs, and for companies, events, weddings and b’nai mitzvahs. Same idea as the first batch: you tell us what you want, and we make it.',
  ],
};

export const FAQ = [
  { q: 'What can you make?', a: 'Tees, hoodies, crewnecks, quarter-zips, polos, jackets, caps and totes, decorated with embroidery, screen printing, chenille patches, appliqué and more. If you can describe it, we’ll figure out how to make it.' },
  { q: 'Is design included?', a: 'Yes. Our in-house design team works with you from concept through final artwork, with revisions until it’s exactly right, at no additional cost.' },
  { q: 'What costs extra?', a: 'Custom tags, labels, bags and packaging are quoted separately. Embroidery, extra decoration, extra locations, setup and design are all in the garment price.' },
  { q: 'Where do I see prices?', a: 'Every catalog style lists its price per piece, with decoration included. The more you order, the lower it goes. Custom-made pieces are priced on your quote.' },
  { q: 'What’s the minimum?', a: 'It depends on the garment. Each catalog style lists its minimum, and a custom quote states the exact number.' },
  { q: 'What do I need to get started?', a: 'A screenshot, sketch, reference, or just a rough idea. Whatever you have, we’ll take it from there.' },
  { q: 'How long does it take?', a: '6–8 weeks for delivery. Some styles can be expedited for an additional cost.' },
  { q: 'Where do you deliver?', a: 'Finished, packed, and delivered to your chapter house, office, or event, ready to wear.' },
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

