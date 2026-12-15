/**
 * Everything the site says. All of it is carried over from the live Member
 * Threads site (memberthreads.com) and Stitched's confirmed facts; nothing here
 * is a new claim. Keep it that way: never state something that isn't already
 * true of the business. Member Threads facts: 36 pieces per style (sizes mixed),
 * start 6 to 8 weeks out, one price per piece with customizing and design
 * included, labels/tags/bags extra, reorders on file, US delivery, made by
 * Stitched Group (sourcing, production, QC, logistics).
 */
/** Start Order: this site's order page, which frames the intake form and carries the visitor's picks. */
export const ORDER_URL = '/order';
/** Origin of the dashboard app that serves the intake form (override for local dashboards). */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.gostitched.com';
/**
 * Member Threads's embed key (Stitched dashboard → Embed sites): it tells the dashboard
 * which brand a request belongs to. Set NEXT_PUBLIC_EMBED_KEY before launch. There is
 * deliberately no fallback: another brand's key would file Member Threads requests
 * under that brand, so without a key the form simply doesn't open.
 */
const EMBED_KEY = process.env.NEXT_PUBLIC_EMBED_KEY?.trim() || '';
/** False until Member Threads's key is set: /order then offers email instead of a frame. */
export const HAS_EMBED_KEY = EMBED_KEY !== '';
/** The framed intake form itself (embed contract v1), the same document gostitched.com frames. */
export const REQUEST_FORM_URL = `${APP_URL}/embed/v1/form?embed=true&key=${encodeURIComponent(EMBED_KEY)}`;
export const EMAIL = 'hello@memberthreads.com';
export const INSTAGRAM = 'https://www.instagram.com/memberthreads/';

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/catalog', label: 'Catalog' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/inspiration', label: 'Inspiration' },
];

export const HERO = {
  line: 'Custom apparel collections for clubs, companies, nonprofits and teams, made like the brands your members already buy.',
  meta: 'Made from the fabric up',
  /** Hero headline, one entry per line ("actually" is set in the serif italic, "wear." gets the ring). */
  title: ['apparel your members', 'actually wear.'],
};

export const ABOUT = {
  title: ['One price.', 'Everything', 'included.'],
  body: [
    'Club merch used to mean picking a blank and paying extra for every change.',
    'We build each piece properly instead, so the fit, fabric, color and decoration are all yours to shape, at the price we quote up front.',
  ],
};

export const SERVICES = {
  intro: 'If you can describe it, sketch it, screenshot it or dream it up, we’ll figure out how to make it. Decoration included, like everything else.',
  garments: ['Hoodies', 'Crewnecks', 'Tees', 'Quarter-zips', 'Polos', 'Rugbys', 'Varsity jackets', 'Hats', 'Totes'],
  decoration: ['Embroidery', '3D puff embroidery', 'Screen printing', 'Chenille appliqué', 'Tackle twill', 'Woven patches', 'Puff print', 'Garment dye'],
};

export const DESIGN = {
  title: 'Design included.',
  body: 'One designer on our team owns the collection from first sketch to final proof, at no additional cost.',
  steps: [
    { title: 'Tell us about your organization', body: 'Your logo, your colors, who it’s for and when you need it. A brand guide or a few screenshots is plenty.' },
    { title: 'Meet your designer', body: 'One designer on our team owns the collection from first sketch to final proof.' },
    { title: 'Revise together', body: 'Change the colors, the pieces, the artwork. Design is part of the collection, never billed by the hour.' },
  ],
};

export const PROCESS = [
  { title: 'Tell us about your organization', body: 'Your logo, your colors, who it’s for and when you need it. A brand guide or a few screenshots is plenty.' },
  { title: 'Meet your designer', body: 'One designer on our team owns the collection from first sketch to final proof.' },
  { title: 'Revise together', body: 'Change the colors, the pieces, the artwork. Design is part of the collection, never billed by the hour.' },
  { title: 'Approve it', body: 'You sign off on every piece and the full collection price before anything is made.' },
  { title: 'We make it', body: 'Stitched Group sources, sews and finishes every piece, then delivers the collection packed by size.' },
];

export const WORK = [
  { id: 'crew', name: 'Striped Mockneck', sector: 'Social club', note: 'A green-striped mockneck with CHAI in varsity appliqué and “society” embroidered in script.' },
  { id: 'tote', name: 'Boat Tote', sector: 'Social club', note: 'A cream canvas tote with green handles and base, “chai society” embroidered in script.' },
];

export const FOUNDER = {
  hi: 'hi, I’m Ethan',
  body: [
    'I started Stitched in 2023 making apparel for my own college clubs.',
    'Member Threads brings the same idea to every kind of organization: you tell us what your members would wear, and we make it properly.',
  ],
};

/**
 * The FAQ, after gostitched.com's, rewritten for Member Threads. Each answer is a
 * list of paragraphs. Member Threads facts: 36 pieces per style with sizes mixed,
 * 6 to 8 weeks, one price per piece with customizing and design included, labels,
 * tags and bags quoted separately, one designer per collection, reorders on file,
 * made by Stitched Group (the parent company), US delivery.
 */
export const FAQ: { q: string; a: string[] }[] = [
  {
    q: 'What can you make?',
    a: [
      'Anything that belongs in your collection: heavyweight hoodies, crewnecks, tees, quarter-zips, polos, rugbys, varsity and coach jackets, shorts, hats, totes and more, finished with embroidery, chenille, tackle twill, puff print and more.',
      'Every piece is made by Stitched Group, our parent company, so the fabric, color, fit, stitching and finishing details can be designed around your organization, not pulled from a promo catalog.',
      'Our catalog and inspiration sets are there for ideas, not as a menu. Bring something you’ve seen, something you’ve imagined, or nothing at all, and we’ll design it with you.',
    ],
  },
  {
    q: 'Is design included?',
    a: [
      'Always. One designer on our team owns the collection from first sketch to final proof, at no additional cost. Design is never billed by the hour.',
      'You don’t need a finished design, a vector file or any design experience. Your logo, your colors, who it’s for: a brand guide or a few screenshots is plenty.',
      'We revise with you until every piece is right, and you approve the full collection before anything is made.',
    ],
  },
  {
    q: 'What does a collection cost?',
    a: [
      'Cost comes down to the pieces you choose and how many of each, not how many embroidery placements, print colors or techniques you use.',
      'Every catalog piece shows a starting price, so you can price a collection before you talk to us.',
      'You see the full collection price before you approve anything, so you can design without worrying about surprise fees.',
    ],
  },
  {
    q: 'What costs extra?',
    a: [
      'Customizing doesn’t. Extra embroidery placements, oversized prints, custom colors, appliqué and mixing techniques are all included in the price per piece. No setup fees.',
      'Custom labels, hang tags, bags and branded packaging are optional add-ons, always quoted up front.',
      'One price per piece. Every standard customization included.',
    ],
  },
  {
    q: 'Is there a minimum?',
    a: [
      '36 pieces per style.',
      'You can mix sizes within a style, so the whole team, the board and the new members can all wear the same piece.',
      'Under 36? Reach out anyway. Depending on the piece, we may be able to make fewer or suggest one that works.',
    ],
  },
  {
    q: 'How far out should we start?',
    a: [
      '6 to 8 weeks before you need it. That covers design, sampling and production.',
      'Have a hard date, like a kickoff, a conference or a season opener? Tell us first. We’ll check it before anything else and plan the whole timeline back from it.',
    ],
  },
  {
    q: 'What do I need to get started?',
    a: [
      'Just your logo.',
      'Your colors, who it’s for, when you need it. A brand guide, a Pinterest board or a few screenshots is plenty, and so is no idea at all.',
      'It helps to know roughly which pieces you’re thinking about, how many people they’re for and the date. If you haven’t figured that out yet, that’s what your designer is for.',
    ],
  },
  {
    q: 'Can you work to our brand guidelines?',
    a: [
      'Yes. Send the brand guide, the logo files or the colors and we design to them, not around them.',
      'Proofs can go to everyone who signs off, from the club president to the marketing team, so nobody is chasing approvals.',
    ],
  },
  {
    q: 'Where do you deliver?',
    a: [
      'Throughout the United States, packed by size: to your office, your campus or your clubhouse.',
      'We handle the whole process, from production and quality control to delivery, so there are no factories or freight companies for you to coordinate.',
      'For delivery outside the US, reach out before you order and we’ll talk through the options.',
    ],
  },
  {
    q: 'Can you match our colors?',
    a: [
      'Yes. Because every piece is made to order, we aren’t limited to the colors in a blank catalog.',
      'Send Pantone references, your brand guide or a photo, and we’ll match as closely as the fabric and process allow.',
    ],
  },
  {
    q: 'Can we mix decoration methods?',
    a: [
      'Absolutely. Embroidery, chenille, tackle twill, puff print, screen printing, appliqué, patches and more can all go on the same piece, with no extra decoration fees.',
      'Your designer will help you choose what works best for each piece, its fabric and the look of the collection.',
    ],
  },
  {
    q: 'Who actually makes it?',
    a: [
      'We do. Member Threads is part of Stitched Group, our parent company, which runs our sourcing, production, quality control and logistics.',
      'Every approved piece is saved to your organization, so the next run starts where the last one ended. No blanks with a logo pressed on: a collection your members reach for on their own.',
    ],
  },
];

/** The rest of the Stitched family (this site left out). */
export const LABELS = [
  { name: 'Stitched', url: 'https://www.gostitched.com', blurb: 'Custom apparel made from scratch, decoration and design included.' },
  { name: 'Celebration Collective', url: 'https://www.wearcelebration.com', blurb: 'Matching sets for bachelorettes, birthdays and every group trip.' },
  { name: 'The Mitzvah Studio', url: 'https://themitzvahstudio.com', blurb: 'Favors and party pieces, ready for the date.' },
  { name: 'Altar Atelier', url: 'https://www.altaratelier.com', blurb: 'Robes, gifts and pieces for your welcome bags.' },
];

export const CLOSING = { big: ['got a club?', 'a team?', 'a company?'], line: 'Anything you can imagine. Everything included.' };

/**
 * About section copy. Everything here comes from memberthreads.com's About
 * (founder, origin, what you get, Stitched Group); nothing new is claimed.
 */
export const ABOUT_PAGE = {
  label: 'About',
  kicker: 'who makes it',
  since: 'Since 2023',
  statement: 'Most organizations want better merchandise. They just don’t know how to create it, or where to source it.',
  founder: {
    name: 'Ethan Scher',
    role: 'Founder',
    photo: '/photos/ethan-scher.jpg',
    photoAlt: 'Ethan Scher, founder of Stitched and Member Threads, at his graduation',
    hi: 'hi, I’m Ethan',
    body: [
      'I started Stitched in 2023 making apparel for my own college clubs.',
      'Member Threads brings the same idea to every kind of organization: you tell us what your members would wear, and we make it properly.',
    ],
  },
  /** Who Member Threads makes for, as the live site lists it. */
  forWho: ['University clubs', 'Companies', 'Nonprofits', 'Teams & fitness', 'Clubs & associations'],
  /** What every organization gets, from the live site's "What you get". */
  pillars: [
    { n: '01', title: 'A dedicated designer', body: 'One person owns your collection from first sketch to final proof.' },
    { n: '02', title: 'One clear price', body: 'Embroidery, custom colors and design in one per-piece price, quoted up front.' },
    { n: '03', title: 'Reorders on file', body: 'Every approved piece is saved, so the next run starts where the last ended.' },
  ],
  idea: 'A logo, a brand guide, a screenshot or just a rough idea. Whatever you have, we’ll take it from there.',
  labelsIntro: 'Stitched Group',
};

/**
 * The About page story, top to bottom. Built only from what memberthreads.com's
 * About already says (founder, origin, the "why", Stitched Group): Ethan first,
 * why he started it, why Member Threads exists, how it works.
 */
export const ABOUT_STORY = {
  title: 'Our story',
  /** A company About page: what this brand is, why it exists, how it works, then a short note on Stitched and its founder (facts from gostitched.com's About). `lead` marks the short line set apart. */
  story: [
    'Member Threads designs and makes custom apparel collections for organizations: university clubs, companies, nonprofits, teams and associations.',
    'Most organization merch comes from a promo catalog: a stock blank with a logo pressed on, extra charges for every decoration, and pieces that get worn once and end up in a drawer. The people who show up for your organization deserve better than that.',
    'So we build your collection from scratch. You start from our catalog, a dedicated designer shapes it around your organization, and every piece is made to order: the fabric, the fit, your colors, the embroidery.',
    'One price per piece, design included.',
    'No charges for extra decoration methods and no surprise fees. You approve every piece and the full price before anything is made.',
    'Member Threads is part of Stitched, our parent company, which makes apparel for a family of brands. Stitched was founded by Ethan Scher, who got his start as his fraternity’s apparel chair at the University of Arizona and launched Chapter Clothing Co. in 2023. That work grew into the international manufacturing network and design team that make every Member Threads piece today.',
  ],
  lead: 3,
  /** Names in the story that link out. */
  links: { 'Chapter Clothing Co.': 'https://chapterclothing.co', 'Stitched': 'https://www.gostitched.com' } as Record<string, string>,
  /** Sidebar facts, each taken from the story above. */
  facts: [
    { title: 'How we work', items: ['Made from scratch', 'One designer per collection', 'Design included', 'One price per piece'] },
    { title: 'Who we make for', items: ['University clubs', 'Companies', 'Nonprofits', 'Teams & fitness', 'Clubs & associations'] },
  ],
  familyTitle: 'The Stitched family',
  sign: { name: 'Ethan Scher', role: 'Founder' },
  photo: { src: '/photos/ethan-scher.jpg', alt: 'Ethan Scher, founder of Stitched and Member Threads, at his graduation' },
  /** More cards down the photo column, under the portrait. */
  more: [
    {
      src: '/photos/ethan-embroidery-floor.jpg',
      alt: 'Ethan Scher smiling beside a row of multi-head embroidery machines loaded with thread cones, shelves of thread behind him.',
      position: '50% 80%',
      sign: { name: 'Embroidery floor', role: 'Production' },
    },
    {
      src: '/photos/ethan-color-swatches.jpg',
      alt: 'Ethan Scher sourcing fabrics at a mill showroom, working through a fold-out book of fabric color swatches beside a white tee.',
      position: '40% 50%',
      sign: { name: 'Sourcing fabric', role: 'Development' },
    },
  ],
};
