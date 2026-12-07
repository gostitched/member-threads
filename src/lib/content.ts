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
  title: ['Custom apparel,', 'Made without limitations.'],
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
    { title: 'Work with a designer', body: 'A designer on our team draws up your idea and revises it until you love it. None of it is billed by the hour.' },
    { title: 'Get exactly what you designed', body: 'What you approve is what we make, stitch for stitch. Every color, fabric and detail matches the design you signed off on.' },
  ],
};

export const PROCESS = [
  { title: 'Send us your idea', body: 'A screenshot, sketch, or rough idea is plenty. Your account manager takes it from there and stays with you the whole way.' },
  { title: 'We design it with you', body: 'Our in-house design team develops your concept from scratch. Revisions are included until it’s exactly right.' },
  { title: 'One price, all included', body: 'Your quote covers design, development, all decoration, and shipping at one flat price per piece. No decoration upcharges.' },
  { title: 'We make it', body: 'Your collection goes into production with premium materials, custom details, and strict quality control.' },
  { title: 'Delivered to you', body: 'Finished, packed, and delivered wherever you need it, whether that’s your office, your event, or your front door. Ready to wear.' },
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
    'Now we make it for other people’s clubs, and for companies, events and weddings. Same idea as the first batch: you tell us what you want, and we make it.',
  ],
};

/** The FAQ. Each answer is a list of paragraphs. */
export const FAQ: { q: string; a: string[] }[] = [
  {
    q: 'What can you make?',
    a: [
      'From heavyweight hoodies and vintage-inspired tees to sweat sets, jerseys, polos, hats, and more, we create fully custom apparel for businesses, brands, organizations, events, and celebrations.',
      'Unlike traditional apparel companies that decorate pre-made blanks, we manufacture your garments from scratch. You have control over the fabric, color, fit, stitching, embroidery, printing, washes, and finishing details.',
      'Whether you’re recreating something you’ve seen or developing something entirely original, our team will work with you to bring it to life. You’re not limited to what’s available in a catalog.',
    ],
  },
  {
    q: 'Is design included?',
    a: [
      'Always. Our in-house design team works with you to bring your vision to life at no additional cost.',
      'You don’t need a finished design, vector file, or any design experience. Send us your inspiration, brand guidelines, Pinterest board, or even a rough idea, and we’ll take it from there.',
      'We’ll work with you to refine your design, explore different creative directions, and make sure you’re happy with every detail before your order enters production.',
    ],
  },
  {
    q: 'What costs extra?',
    a: [
      'All standard garment customization is included in your price. Multiple embroidery placements, oversized prints, custom garment colors, appliqué, and combinations of decoration techniques won’t cost you extra.',
      'Custom labels, tags, bags, branded packaging and custom boxes are not included. They’re optional add-ons at an additional cost, always quoted upfront.',
      'We believe your creative decisions should be driven by what looks best, not by how much each additional decoration costs. No per-placement fees, embroidery upcharges, or complicated decoration pricing.',
      'One price. All standard garment customization included.',
    ],
  },
  {
    q: 'Where do I see prices?',
    a: [
      'We believe pricing should be straightforward and transparent. Your price is determined by the product you choose and the quantity you order, not by how many embroidery placements, print colors, or decoration techniques you incorporate into your design.',
      'Explore our product collection or connect with our team for pricing based on your specific project and estimated quantities.',
      'You’ll know exactly what you’re paying before committing to an order, giving you the freedom to design without worrying about unexpected customization fees.',
    ],
  },
  {
    q: 'What’s the minimum?',
    a: [
      'Minimums start at 50 pieces per style. Some styles start higher, and each catalog page lists its own minimum. Because we manufacture our apparel from scratch rather than decorating existing blanks, minimums depend on the garment, materials, and production requirements.',
      'Sizes run from 2XS to 4XL, and you’re welcome to mix sizes within your order to accommodate your entire group.',
      'If you’re looking to order fewer pieces, please don’t hesitate to reach out. Depending on the product and scope of your project, we may be able to accommodate smaller quantities or recommend an alternative that works for you.',
      'We review every project individually and will always do our best to find a solution that fits your needs.',
    ],
  },
  {
    q: 'What do I need to get started?',
    a: [
      'Just an idea.',
      'Whether you have a complete creative direction or absolutely no idea where to begin, our team will guide you through the entire process.',
      'It’s helpful to have a general idea of the products you’re interested in, your estimated quantity, your desired delivery date, and any design inspiration you may have. But don’t worry if you haven’t figured everything out yet. That’s what we’re here for.',
      'From creative direction and garment development to manufacturing, quality control, and delivery, we handle the entire process so you don’t have to.',
    ],
  },
  {
    q: 'How long does it take?',
    a: [
      'Every Stitched garment is made to order, which means we’re manufacturing your apparel specifically for you rather than decorating existing inventory.',
      'Timing depends on the product, order size, and shipping method. Each catalog page gives an estimate, and we confirm your timeline on your call.',
      'If you’re ordering for a specific event, celebration, launch, or campaign, let us know your required delivery date upfront. Our team will work with you to establish a production and delivery timeline before you place your order.',
    ],
  },
  {
    q: 'Where do you deliver?',
    a: [
      'We deliver throughout the United States, working with everyone from small businesses and private events to national organizations and established brands.',
      'Our team manages the entire logistics process, from manufacturing and quality control through final delivery. You don’t have to worry about coordinating with factories, freight providers, or overseas production partners.',
      'For international orders or projects with special delivery requirements, reach out to our team to discuss available options.',
    ],
  },
  {
    q: 'What makes Stitched different?',
    a: [
      'Most custom apparel companies start with a blank garment and decorate it. We start with fabric.',
      'By manufacturing our garments from scratch, we’re able to customize the actual product, not just what’s printed on it. From the weight of the fabric to the fit of the sleeves, every detail can be made yours.',
      'We’ve combined the creative freedom of custom apparel manufacturing with the simplicity of transparent pricing, complimentary design services, and accessible order minimums.',
      'The result is apparel that feels like it was made specifically for your brand, organization, or event. Because it was.',
    ],
  },
  {
    q: 'Who do you work with?',
    a: [
      'Anyone looking to create something better than traditional merchandise.',
      'We work with businesses, corporate teams, hospitality groups, private clubs, schools, summer camps, event planners, weddings, clothing brands, and organizations of all sizes.',
      'Whether you’re creating employee apparel, merchandise to sell, gifts for an event, or something entirely unique, we’ll help you develop a product that people genuinely want to wear.',
    ],
  },
  {
    q: 'Can you match a specific color?',
    a: [
      'Yes. Because we manufacture our garments from scratch, we’re not limited to the colors available in a traditional blank apparel catalog.',
      'We can work with Pantone references, brand guidelines, physical color references, and other inspiration to match your desired color as closely as possible, subject to fabric and manufacturing limitations.',
    ],
  },
  {
    q: 'Can I use multiple decoration methods?',
    a: [
      'Absolutely. You can combine embroidery, screen printing, appliqué, puff printing, patches, and other available decoration techniques on the same garment without additional decoration fees.',
      'You’re not limited to a single logo, placement, or decoration method. Our design team will help you explore different techniques and determine what works best for your vision, fabric, and garment.',
      'We want you to create the product you actually want, without having to compromise because of traditional decoration pricing.',
    ],
  },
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
    'Rather than purchasing pre-made garments and decorating them, we manufacture our apparel from scratch. This gives our customers control over everything from fabric weight and fit to custom colors, embroidery, trims, and stitching.',
    'We also wanted to simplify the way custom apparel is priced. Every garment has one all-inclusive price, regardless of how many design elements or decoration methods are incorporated. Our design services are complimentary, and our minimums start at just 50 pieces.',
    'Today, Stitched brings the manufacturing capabilities typically reserved for established clothing brands to businesses, celebrations, organizations, and individuals.',
    'Our goal is simple: to make truly custom, high-quality apparel accessible without the complexity, limitations, and unnecessary costs that have traditionally come with it.',
  ],
  lead: 3,
  /** Names in the story that link out. */
  links: { 'Chapter Clothing Co.': 'https://chapterclothing.co' } as Record<string, string>,
  /** Sidebar facts, each taken from the story above. */
  facts: [
    { title: 'How we work', items: ['Made from scratch', 'One all-inclusive price', 'Design included', 'Minimums from 50 pieces'] },
    { title: 'Who we make for', items: ['Businesses', 'Celebrations', 'Organizations', 'Individuals'] },
  ],
  familyTitle: 'The Stitched family',
  sign: { name: 'Ethan Scher', role: 'Founder' },
  photo: { src: '/photos/ethan-scher.jpg', alt: 'Ethan Scher, founder of Stitched, at his graduation' },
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

