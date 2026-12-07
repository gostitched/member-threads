/**
 * Everything the site says. All of it is carried over from the existing
 * gostitched.com copy; nothing here is new claims. Keep it that way: never
 * state something that isn't already true of the business.
 */
/** Start Order: this site's order page, which frames the intake form and carries the visitor's picks. */
export const ORDER_URL = '/order';
/** Origin of the dashboard app that serves the intake form (override for local dashboards). */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.gostitched.com';
/** The framed intake form itself (embed contract v1), the same document gostitched.com frames. */
export const REQUEST_FORM_URL = `${APP_URL}/embed/v1/form?embed=true&key=emb_live_NGvIwbuofqui3d54tGp97zcJ`;
export const EMAIL = 'hello@themitzvahstudio.com';
export const INSTAGRAM = 'https://www.instagram.com/themitzvahstudio/';

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/catalog', label: 'Catalog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/inspiration', label: 'Inspiration' },
];

export const HERO = {
  line: 'Custom apparel collections for Bar, Bat and B’nai Mitzvahs, designed around the kid and made to wear long after the party.',
  meta: 'Made from scratch',
  /** Hero headline, one entry per line. */
  title: ['Mitzvah apparel,', 'with no limitations.'],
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
    'Now we make it for other people’s clubs, and for companies, events and weddings. Same idea as the first batch: you tell us what you want, and we make it.',
  ],
};

/**
 * The FAQ, after gostitched.com's, rewritten for The Mitzvah Studio. Each answer is a
 * list of paragraphs. Mitzvah facts: per-piece minimums, 8 to 12 weeks, most
 * collections $5k–$10k, one designer per family, made by Stitched (the parent company),
 * labels/tags/bags/packaging quoted separately, US delivery.
 */
export const FAQ: { q: string; a: string[] }[] = [
  {
    q: 'What can you make?',
    a: [
      'Anything that belongs in the weekend’s collection: heavyweight hoodies, sweatpants, pajama pants, baby tees, jerseys, crewnecks, shorts, matching sets, hats, totes and more, finished with chenille, puff print, embroidery, satin script and more.',
      'We don’t decorate pre-made blanks. Every piece is made from scratch by Stitched, our parent company, so the fabric, color, fit, stitching and every finishing detail can be designed around the kid.',
      'Our concept sets are there for ideas, not as a menu. Bring something you’ve seen, something you’ve imagined, or nothing at all, and we’ll design it with you.',
    ],
  },
  {
    q: 'Is design included?',
    a: [
      'Always. One designer on our team owns the collection from first sketch to final proof, at no additional cost. Design is never billed by the hour.',
      'You don’t need a finished design, a vector file or any design experience. Their colors, what they wear, the venue, the vibe: a planner’s deck or a few screenshots is plenty.',
      'We revise with you until every piece is right, and you approve the full collection before anything is made.',
    ],
  },
  {
    q: 'What does a collection cost?',
    a: [
      'Cost comes down to the pieces you choose and how many of each, not how many embroidery placements, print colors or techniques you use.',
      'You can price any product in our catalog, and most collections land between $5k and $10k.',
      'You see the full collection price before you approve anything, so you can design without worrying about surprise fees.',
    ],
  },
  {
    q: 'What costs extra?',
    a: [
      'Customizing doesn’t. Extra embroidery placements, oversized prints, custom colors, appliqué and mixing techniques are all included in the price per piece.',
      'Custom labels, tags, bags, branded packaging and boxes are optional add-ons, always quoted up front.',
      'One price per piece. Every standard customization included.',
    ],
  },
  {
    q: 'Is there a minimum?',
    a: [
      'It depends on the piece. Each product in the catalog lists its own minimum, because we make every garment from scratch and the fabric and production set the floor.',
      'Each style page lists its sizes, and you can mix sizes within a style, so the whole family, the friends and the grown-ups can wear the same piece.',
      'Under the minimum? Reach out anyway. Depending on the piece, we may be able to make fewer or suggest one that works.',
    ],
  },
  {
    q: 'How far out should we start?',
    a: [
      '8 to 12 weeks before the date. Every piece is made to order, so the time covers design, approval, production and delivery.',
      'Tighter dates are sometimes possible. Tell us your date first and we’ll check it before anything else, and plan the whole timeline back from it.',
    ],
  },
  {
    q: 'What do I need to get started?',
    a: [
      'Just the kid.',
      'Their colors, what they wear, the venue, the vibe. A planner’s deck, a Pinterest board or a few screenshots is plenty, and so is no idea at all.',
      'It helps to know roughly which pieces you’re thinking about, how many people they’re for and the date. If you haven’t figured that out yet, that’s what your designer is for.',
    ],
  },
  {
    q: 'Do you work with planners?',
    a: [
      'Yes. Send the deck or the mood board and we design to the event’s palette and look, not around it.',
      'We work back from the date, and proofs can go to you and the family together, so nobody is chasing approvals.',
    ],
  },
  {
    q: 'Where do you deliver?',
    a: [
      'Throughout the United States: to the venue, the hotel or the family’s door.',
      'We handle the whole process, from production and quality control to delivery, so there are no factories or freight companies for you to coordinate.',
      'For delivery outside the US, reach out before you order and we’ll talk through the options.',
    ],
  },
  {
    q: 'Can you match their colors?',
    a: [
      'Yes. Because every piece is made from scratch, we aren’t limited to the colors in a blank catalog.',
      'Send Pantone references, the invitation, the décor or a photo, and we’ll match as closely as the fabric and process allow.',
    ],
  },
  {
    q: 'Can we mix decoration methods?',
    a: [
      'Absolutely. Chenille, embroidery, puff print, screen printing, appliqué, patches and more can all go on the same piece, with no extra decoration fees.',
      'Your designer will help you choose what works best for each piece, its fabric and the look of the weekend.',
    ],
  },
  {
    q: 'Who actually makes it?',
    a: [
      'We do. The Mitzvah Studio is part of Stitched, our parent company, and Stitched’s own design and production team makes every piece.',
      'No blanks with a logo pressed on. The result is a collection made for this kid and this weekend, worth wearing long after the party.',
    ],
  },
];

/** The rest of the Stitched family (this site left out). */
export const LABELS = [
  { name: 'Stitched', url: 'https://www.gostitched.com', blurb: 'Custom apparel made from scratch, decoration and design included.' },
  { name: 'Celebration Collective', url: 'https://www.wearcelebration.com', blurb: 'Matching sets for bachelorettes, birthdays and every group trip.' },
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
    photoAlt: 'Ethan Scher, founder of Stitched and The Mitzvah Studio, at his graduation',
    hi: 'hi, I’m Ethan',
    body: [
      'I started Stitched in 2023 making apparel for my own college clubs.',
      'Now we make it for other people’s clubs, and for companies, events and weddings. Same idea as the first batch: you tell us what you want, and we make it.',
    ],
  },
  /** Who Stitched makes for, as the live site lists it. */
  forWho: ['College clubs', 'Companies', 'Events', 'Weddings'],
  /** What makes it different, from the live site's "How it works" and custom lines. */
  pillars: [
    { n: '01', title: 'Made from scratch', body: 'Pattern, fabric, fit and construction. Every last detail.' },
    { n: '02', title: 'Design included', body: 'Our in-house design team develops your concept from scratch. Revisions are included until it’s exactly right.' },
    { n: '03', title: 'One flat rate', body: 'Your quote covers design, development, all decoration, and shipping at one flat price per piece. No decoration upcharges.' },
  ],
  idea: 'A screenshot, sketch, reference, or just a rough idea. Whatever you have, we’ll take it from there.',
  labelsIntro: 'The Stitched Family',
};

/**
 * The About page story, told in Ethan's voice, top to bottom. Built only from
 * what gostitched.com already says (founder note, the from-scratch line, the
 * "How it works" steps); the order is the story the user asked for:
 * Ethan first, why he started it, what Stitched is now, how it works.
 */
export const ABOUT_STORY = {
  title: 'Our story',
  /** From themitzvahstudio.com's About copy (still marked [CONFIRM] there). `lead` marks the short line set apart. */
  story: [
    'The Mitzvah Studio is part of Stitched, our parent company: a custom apparel studio that designs and makes clothes from the fabric up. Families and planners kept asking Stitched for Mitzvah apparel that didn’t look like a giveaway, so we gave it a studio of its own.',
    'Ethan started Stitched in 2023, making apparel for his college clubs. Instead of picking blanks from a catalog, he worked directly with manufacturers to build garments from scratch: the fabric, the fit, the color, the label inside the neck.',
    'Then the Bar and Bat Mitzvah requests started. Not giveaways, but pieces that matched the rest of a very designed weekend, the kind a 13-year-old would actually keep wearing. What was out there was mostly wholesale hoodies with a logo pressed on.',
    'So The Mitzvah Studio designs the collection around the kid, and Stitched makes every piece.',
    'One designer per family, our own production team, and one price per piece with decoration and design included. You sign off on every piece and the full collection price before anything is made.',
  ],
  lead: 3,
  /** Names in the story that link out. */
  links: { 'Stitched': 'https://www.gostitched.com' } as Record<string, string>,
  /** Sidebar facts, each taken from the story above. */
  facts: [
    { title: 'How we work', items: ['Made from scratch', 'One designer per family', 'Design included', 'One price per piece'] },
    { title: 'Who we make for', items: ['Bar Mitzvahs', 'Bat Mitzvahs', 'B’nai Mitzvahs', 'Planners'] },
  ],
  familyTitle: 'The Stitched Family',
  sign: { name: 'Ethan Scher', role: 'Founder' },
  photo: { src: '/photos/ethan-scher.jpg', alt: 'Ethan Scher, founder of Stitched and The Mitzvah Studio, at his graduation' },
  /** More cards down the photo column, under the portrait. */
  more: [
    {
      src: '/photos/ethan-embroidery-floor.jpg',
      alt: 'Ethan Scher smiling beside a row of multi-head embroidery machines loaded with thread cones, shelves of thread behind him.',
      position: '50% 80%',
      sign: { name: 'On the Embroidery Floor', role: 'Production' },
    },
    {
      src: '/photos/ethan-color-swatches.jpg',
      alt: 'Ethan Scher sourcing fabrics at a mill showroom, working through a fold-out book of fabric color swatches beside a white tee.',
      position: '40% 50%',
      sign: { name: 'Sourcing Fabrics', role: 'Development' },
    },
  ],
};

