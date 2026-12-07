/**
 * Category landing pages: one per thing people search for ("custom hoodies").
 * Copy states only what the site already states (made from scratch, decoration and
 * design included, from 50 pieces, timing varies by product and order, 2XS–4XL, labels/tags/bags extra,
 * US delivery). No Greek-life targeting anywhere.
 */
export interface Category {
  slug: string;
  /** H1, two parts: the search term, then the muted second half. */
  title: [string, string];
  /** <title> and description for search results. */
  metaTitle: string;
  description: string;
  lede: string;
  /** Dashboard product categories shown on the page. */
  cats: string[];
  /** Extra products by slug, from other categories. */
  include?: string[];
  /** Ruled panels: heading left, text right. */
  panels: { h: string; p: string[] }[];
  faq: { q: string; a: string[] }[];
  /** Short name for links from other category pages. */
  short: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: 'custom-hoodies',
    short: 'Hoodies & sweatshirts',
    title: ['Custom hoodies', '& sweatshirts.'],
    metaTitle: 'Custom Hoodies & Sweatshirts, Embroidered and Made from Scratch | Stitched',
    description: 'Custom hoodies, crewnecks, quarter-zips and zip-ups made from scratch for your company, team or event. Embroidery and design included. From 50 pieces.',
    lede: 'Hoodies, crewnecks, quarter-zips and zip-ups, made from scratch for your company, team, club or event. Embroidery, printing and design are in the price.',
    cats: ['Hoodies', 'Zip Hoodies', 'Crewnecks', 'Quarter Zips', 'Mock Necks'],
    panels: [
      {
        h: 'Made from scratch, not printed on a blank.',
        p: [
          'Most custom sweatshirts start as a stock blank with a logo added. Ours start as fabric. We cut and sew each hoodie and sweatshirt for your order, so the fleece weight, fit, color, ribbing, hood and pocket are yours to choose.',
          'Want a boxy fit, a heavier fleece, a dyed-to-match drawcord or a contrast hood lining? Those are design choices, not upgrades.',
        ],
      },
      {
        h: 'Embroidery, included.',
        p: [
          'Embroidered hoodies are what we make most. Flat embroidery, 3D puff, chenille patches, appliqué, woven patches and screen printing are all in the price per piece, and you can combine them on one garment.',
          'There are no per-placement fees. A left-chest logo, a sleeve hit and a full back design cost the same as a single logo. Custom labels, tags and bags are optional extras, quoted up front.',
        ],
      },
      {
        h: 'Design included.',
        p: [
          'You don’t need finished artwork. Send a sketch, a screenshot or a sentence, and our in-house designers draw it up and revise it with you until it’s right, at no extra cost.',
          'Personalized sweatshirts work too: names, numbers or roles on each piece, planned with you before production.',
        ],
      },
      {
        h: 'Minimums, sizes and timing.',
        p: [
          'Minimums start at 50 pieces per style, and each style below lists its own. Sizes run from 2XS to 4XL, and you can mix sizes across your order.',
          'Timing depends on the product and the order, and we confirm it on your call. We deliver anywhere in the United States. Have an event date? Tell us up front and we’ll plan back from it.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much do custom hoodies cost?',
        a: [
          'Each style lists its price per piece, and the price drops as your quantity goes up. That price includes the hoodie, all decoration and design. Nothing is charged per logo or per placement.',
        ],
      },
      {
        q: 'What’s the minimum order for custom sweatshirts?',
        a: ['Minimums start at 50 pieces per style. Some styles start at 100. Each style page lists its own minimum, and you can mix sizes within it.'],
      },
      {
        q: 'Can you embroider my logo on a hoodie?',
        a: [
          'Yes. Embroidery is included, along with 3D puff embroidery, chenille, appliqué, patches and screen printing. Send any version of your logo and our designers will prepare it for stitching.',
        ],
      },
      {
        q: 'Can I choose the color and fit?',
        a: [
          'Yes. Because each hoodie is made from scratch, you choose the fabric color, fleece weight, fit and trims, and we can match brand colors from Pantone references.',
        ],
      },
      {
        q: 'How long does it take?',
        a: ['It depends on the product and the order. We confirm your timeline on your call, before you pay.'],
      },
    ],
  },
];

const MIN = 'Minimums start at 50 pieces per style, and each style above lists its own. You can mix sizes across your order.';
const WHEN = 'Timing depends on the product and the order, and we confirm it on your call. We deliver anywhere in the United States. Have an event date? Tell us up front and we’ll plan back from it.';
const DESIGN_FAQ = { q: 'Do I need a finished design?', a: ['No. Send a sketch, a screenshot or a sentence. Our in-house designers draw it up and revise it with you until it’s right, at no extra cost.'] };
const TIME_FAQ = { q: 'How long does it take?', a: ['It depends on the product and the order. We confirm your timeline on your call, before you pay.'] };

CATEGORIES.push(
  {
    slug: 'custom-quarter-zips',
    short: 'Quarter-zips',
    title: ['Custom quarter-zips', 'made from scratch.'],
    metaTitle: 'Custom Quarter-Zips, Embroidered for Your Team | Stitched',
    description: 'Custom quarter-zip pullovers made from scratch, with embroidery and design included. Choose the fleece, color, zip and fit. From 50 pieces.',
    lede: 'The quarter-zip your team will actually wear to work. Fleece, color, zip and fit chosen by you, with embroidery and design in the price.',
    cats: ['Quarter Zips'],
    panels: [
      { h: 'Built around your details.', p: ['A quarter-zip is mostly collar, zip and fabric, so those are where we start. Pick the fleece and its weight, the body color, the zip finish and whether the collar stands tall or folds soft.', 'Because each one is cut and sewn for your order, a contrast collar, a matching pull or a pocket placement are design choices, not add-ons.'] },
      { h: 'Embroidery on the chest, included.', p: ['A clean left-chest logo is the classic. Add a sleeve mark, a back yoke or a woven patch at no extra cost: embroidery, 3D puff, patches and printing are all in the price per piece, with no per-placement fees.', 'Custom labels, tags and bags are optional extras, quoted up front.'] },
      { h: 'Minimums, sizes and timing.', p: ['Sizes run from 2XS to 4XL. ' + MIN, WHEN] },
    ],
    faq: [
      { q: 'What’s the minimum for custom quarter-zips?', a: ['Minimums start at 50 pieces per style. Each style lists its own minimum, and you can mix sizes within it.'] },
      { q: 'Can you match our brand colors?', a: ['Yes. Each quarter-zip is made from scratch, so we can match the body, collar and zip pull to Pantone references or your brand guidelines, as closely as the fabric allows.'] },
      DESIGN_FAQ,
      TIME_FAQ,
    ],
  },
  {
    slug: 'custom-crewnecks',
    short: 'Crewnecks',
    title: ['Custom crewneck', 'sweatshirts.'],
    metaTitle: 'Custom Crewneck Sweatshirts, Made from Scratch | Stitched',
    description: 'Custom crewneck sweatshirts made from scratch: your fleece, color and fit, with embroidery, printing and design included. From 50 pieces.',
    lede: 'Classic crews, mocknecks, V-necks and off-the-shoulder cuts, made from scratch with embroidery, printing and design in the price.',
    cats: ['Crewnecks', 'Mock Necks'],
    panels: [
      { h: 'More than one kind of crew.', p: ['The range runs from a relaxed signature crewneck to a mockneck, a V-neck, a button-up and an off-the-shoulder cut. Each is a starting point: fleece weight, color, rib width and fit are yours to change.', 'Because nothing starts as a stock blank, a striped body, a contrast collar or a cropped length is part of the design.'] },
      { h: 'Decoration, included.', p: ['Embroidered crewneck sweatshirts are a favourite, and so are arched chest graphics, chenille letters and appliqué. Every method is in the price per piece, and you can combine them on one garment.', 'Custom labels, tags and bags are optional extras, quoted up front.'] },
      { h: 'Minimums, sizes and timing.', p: ['Sizes run from 2XS to 4XL. ' + MIN, WHEN] },
    ],
    faq: [
      { q: 'How much do custom crewnecks cost?', a: ['Each style lists its price per piece, which drops as quantity rises. That price includes the sweatshirt, all decoration and design.'] },
      { q: 'Can you make matching sets?', a: ['Yes. Crewnecks pair with our sweatpants and shorts, and because everything is made from scratch, we match the fabric and color across the set.'] },
      DESIGN_FAQ,
      TIME_FAQ,
    ],
  },
  {
    slug: 'custom-sweatpants',
    short: 'Sweatpants',
    title: ['Custom sweatpants', '& track pants.'],
    metaTitle: 'Custom Sweatpants & Track Pants, Made from Scratch | Stitched',
    description: 'Custom sweatpants, wide-leg sweats, foldover pants and track pants made from scratch, with embroidery, printing and design included. From 50 pieces.',
    lede: 'Joggers, wide legs, foldover waists and track pants, made from scratch with decoration and design in the price.',
    cats: ['Sweatpants', 'Track Pants'],
    panels: [
      { h: 'The cut is yours.', p: ['Sweatpants live or die by fit. Choose a classic jogger, a straight or wide leg, a foldover waist or a cropped capri, then the fleece weight, color, cuffs and drawcord.', 'Each pair is cut and sewn for your order, so pockets, side stripes and hem finishes are part of the design, not extras.'] },
      { h: 'Decoration that sits right.', p: ['A small embroidered mark on the hip, a printed leg stripe or a puff logo down the side: every decoration method is in the price per piece, with no per-placement fees.', 'Pair them with a matching hoodie or crewneck in the same fabric and color. Custom labels, tags and bags are optional extras.'] },
      { h: 'Minimums, sizes and timing.', p: ['Sizes run from 2XS to 4XL. ' + MIN, WHEN] },
    ],
    faq: [
      { q: 'Can you make sweatpants to match our hoodies?', a: ['Yes. We match fabric and color across a set, so sweatpants, hoodies and crewnecks come out as one collection.'] },
      { q: 'What’s the minimum for custom sweatpants?', a: ['Minimums start at 50 pieces per style, and you can mix sizes within it. Each style lists its own minimum.'] },
      DESIGN_FAQ,
      TIME_FAQ,
    ],
  },
  {
    slug: 'custom-pajamas',
    short: 'Pajamas',
    title: ['Custom pajamas', '& loungewear.'],
    metaTitle: 'Custom Pajama Sets & Loungewear, Made from Scratch | Stitched',
    description: 'Custom pajama sets made from scratch: long or short tops and bottoms in your fabric, color and print, with embroidery and design included. From 50 pieces.',
    lede: 'Matching pajama sets for a wedding party, a team retreat or a brand drop, made from scratch with your colors, print and monogram.',
    cats: ['Loungewear', 'Pajamas', 'Sleepwear'],
    panels: [
      { h: 'Sets, made to match.', p: ['Mix long and short pajama tops and bottoms into the set you want. Choose the fabric, color and piping, or send a pattern and we’ll print it across the whole set.', 'Everything is cut and sewn for your order, so contrast trims and pocket details are design choices, not upgrades.'] },
      { h: 'Monograms and prints, included.', p: ['Embroidered initials on the pocket, a name on the sleeve or an all-over print are all in the price per piece, and you can combine them.', 'Personalized sets work too: a different name on each piece, planned with you before production. Bags and custom labels are optional extras, quoted up front.'] },
      { h: 'Minimums, sizes and timing.', p: ['Sizes run from 2XS to 4XL. ' + MIN, WHEN] },
    ],
    faq: [
      { q: 'Can each pajama set have a different name?', a: ['Yes. Names, initials or roles can change from piece to piece. We plan the list with you before production.'] },
      { q: 'Can you print our own pattern?', a: ['Yes. Send the pattern or an idea for one, and our designers prepare it as an all-over print for the set.'] },
      DESIGN_FAQ,
      TIME_FAQ,
    ],
  },
  {
    slug: 'custom-tank-tops',
    short: 'Tank tops',
    title: ['Custom tank tops', '& crop tops.'],
    metaTitle: 'Custom Tank Tops & Crop Tops, Made from Scratch | Stitched',
    description: 'Custom tank tops, halters, tube tops and crop tops made from scratch, with printing, embroidery and design included. From 50 pieces.',
    lede: 'Twelve silhouettes, from boat necks and halters to tube tops and double-layer crops, made from scratch with decoration and design included.',
    cats: ['Tank Tops', 'Crop Tops'],
    panels: [
      { h: 'Pick the silhouette.', p: ['Spaghetti straps, a boat neck, a halter, a tube top, a double-layer tank or a sports-bra top: start from the shape and we make it in your fabric, color and length.', 'Because each piece is cut for your order, a cropped hem, a ribbed fabric or a contrast binding is part of the design.'] },
      { h: 'Printing and embroidery, included.', p: ['Screen printing, puff print, embroidery and appliqué are all in the price per piece. Put a small mark on the chest or a full graphic on the back at no extra cost.', 'Custom labels, tags and bags are optional extras, quoted up front.'] },
      { h: 'Minimums, sizes and timing.', p: [MIN, WHEN] },
    ],
    faq: [
      { q: 'What’s the minimum for custom tank tops?', a: ['Minimums start at 50 pieces per style, and you can mix sizes within it. Each style lists its own minimum.'] },
      { q: 'Can we mix styles in one order?', a: ['Yes. Each style has its own minimum, so a group can order a halter and a tank in the same design.'] },
      DESIGN_FAQ,
      TIME_FAQ,
    ],
  },
  {
    slug: 'custom-baby-tees',
    short: 'Baby tees',
    title: ['Custom baby tees', 'made from scratch.'],
    metaTitle: 'Custom Baby Tees, Fitted and Made from Scratch | Stitched',
    description: 'Custom baby tees made from scratch: fitted, cropped and raglan cuts in your fabric and color, with printing, embroidery and design included. From 50 pieces.',
    lede: 'Fitted, cropped, raglan and off-the-shoulder baby tees, made from scratch with printing, embroidery and design in the price.',
    cats: ['Baby Tees'],
    include: ['blaine-off-the-shoulder-baby-tee'],
    panels: [
      { h: 'Small tee, exact fit.', p: ['A baby tee is all about proportion: the length, the sleeve and how close it sits. Choose the cut, then the rib or jersey fabric, the color and the trim.', 'A contrast raglan sleeve or ringer neckline is a design choice, because each tee is cut and sewn for your order.'] },
      { h: 'Decoration, included.', p: ['Screen print, puff print, embroidery and appliqué are all in the price per piece, with no per-placement fees.', 'Custom labels, tags and bags are optional extras, quoted up front.'] },
      { h: 'Minimums, sizes and timing.', p: ['Sizes run from 2XS to 4XL. ' + MIN, WHEN] },
    ],
    faq: [
      { q: 'What’s the difference between a baby tee and a regular tee?', a: ['A baby tee is shorter and closer-fitting, with a smaller sleeve. Ours are made from scratch, so we can set the exact length and fit you want.'] },
      { q: 'What’s the minimum for custom baby tees?', a: ['Minimums start at 50 pieces per style, and you can mix sizes within it.'] },
      DESIGN_FAQ,
      TIME_FAQ,
    ],
  },
  {
    slug: 'custom-jerseys',
    short: 'Jerseys & polos',
    title: ['Custom jerseys', '& polos.'],
    metaTitle: 'Custom Football Jerseys, Baseball Jerseys & Polos | Stitched',
    description: 'Custom football jerseys, baseball jerseys and polos made from scratch, with names, numbers, embroidery and design included. From 50 pieces.',
    lede: 'Football and baseball jerseys for your team, club or event, and polos for your staff, made from scratch with names, numbers and design included.',
    cats: ['Jerseys', 'Polos'],
    panels: [
      { h: 'Jerseys made for your team.', p: ['Custom football jerseys and baseball jerseys, cut and sewn for your order. Choose the mesh or knit, the colors, the stripes and the collar, rather than picking from a stock template.', 'Names and numbers can change on every piece, and we plan the roster with you before production.'] },
      { h: 'Polos for the people at the front.', p: ['A polo is the uniform people choose to wear: pick the knit, the color, the collar and the placket, then a left-chest logo in embroidery.'] },
      { h: 'Decoration, included.', p: ['Appliqué, embroidery, screen printing and patches are all in the price per piece, with no per-placement fees. Custom labels, tags and bags are optional extras, quoted up front.'] },
      { h: 'Minimums, sizes and timing.', p: ['Sizes run from 2XS to 4XL. ' + MIN, WHEN] },
    ],
    faq: [
      { q: 'Can every jersey have a different name and number?', a: ['Yes. Names and numbers are included and can change on every piece. Send the roster and we’ll lay it out with you.'] },
      { q: 'What’s the minimum for custom jerseys?', a: ['Minimums start at 50 pieces per style, and you can mix sizes within it.'] },
      DESIGN_FAQ,
      TIME_FAQ,
    ],
  },
  {
    slug: 'custom-company-apparel',
    short: 'Company apparel',
    title: ['Custom company apparel', 'your team will wear.'],
    metaTitle: 'Custom Company Apparel: Hoodies, Quarter-Zips & Polos for Your Team | Stitched',
    description: 'Custom company hoodies, quarter-zips, polos and tees made from scratch in your brand colors, with embroidery and design included. From 50 pieces.',
    lede: 'Hoodies, quarter-zips, polos and tees for your staff, clients and events, made from scratch in your brand colors, with embroidery and design included.',
    cats: ['Hoodies', 'Zip Hoodies', 'Quarter Zips', 'Polos'],
    include: ['signature-crewneck', 'signature-boxy-tee', 'leo-t-shirt', 'pocket-leo-crew-tee'],
    panels: [
      { h: 'Merch people keep.', p: ['Most corporate apparel ends up in a drawer because it looks like corporate apparel. We make yours from scratch, so the fit, fabric and color feel like something people chose, with your brand where it belongs.', 'Onboarding kits, team offsites, client gifts, conferences and staff uniforms all start the same way: tell us who it’s for and what you have in mind.'] },
      { h: 'Your brand, matched.', p: ['Send your brand guidelines and we match the garment colors to your Pantone references, as closely as the fabric allows. Embroidery, printing and patches are all in the price per piece, with no per-placement fees.', 'Custom labels, tags, bags and branded packaging are optional extras, quoted up front.'] },
      { h: 'One price, one point of contact.', p: ['You get a quote with one price per piece that covers design, development, decoration and shipping. An account manager takes it from your first message to delivery.', 'Design is included: our in-house designers develop your concept and revise it until it’s right.'] },
      { h: 'Minimums, sizes and timing.', p: ['Sizes run from 2XS to 4XL. ' + MIN, WHEN] },
    ],
    faq: [
      { q: 'How much do custom company hoodies cost?', a: ['Each style lists its price per piece, which drops as quantity rises. That price covers the garment, all decoration and design, so there are no per-logo fees.'] },
      { q: 'Can you ship to more than one office?', a: ['We deliver anywhere in the United States. Tell us where things need to go when you request a quote and we’ll plan the delivery with you.'] },
      { q: 'Can you match our brand colors?', a: ['Yes. Because each garment is made from scratch, we match garment colors to your Pantone references or brand guidelines, as closely as the fabric allows.'] },
      DESIGN_FAQ,
      TIME_FAQ,
    ],
  },
);

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug)!;
