/**
 * Policy pages. DRAFTS adapted from gostitched.com's (Member Threads is a Stitched Group
 * company: same production, same order terms). Site facts used: made to order, design
 * included, labels/tags/bags extra, 36 pieces per style, 6 to 8 weeks, US delivery,
 * Arizona law, no cancellation once the deposit is paid, defects reported within 3 days.
 * The owner reviews these before launch; nothing here should promise more than that.
 */
import { EMAIL } from '@/lib/content';

export interface Policy { slug: string; title: string; description: string; updated: string; lede: string; blocks: { h: string; p: string[] }[] }

const UPDATED = '2026-12-03';

export const POLICIES: Policy[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    description: 'What information Member Threads collects when you request a quote or place an order, how we use it, and how to ask us to delete it.',
    updated: UPDATED,
    lede: 'We collect what we need to quote, design, make and deliver your order, and nothing we don’t.',
    blocks: [
      { h: 'What we collect', p: [
        'When you request a quote or place an order, you give us your name, email address and, if you choose, your phone number and organization. You also send us details of your project: the styles, quantities, sizes, deadline and any artwork or reference images you upload.',
        'When an order ships, we collect the delivery address and the name of the person receiving it.',
        'Like most websites, our hosting provider records basic technical information when you visit, such as your IP address, browser type and the pages you view, to keep the site running and secure.',
      ] },
      { h: 'How we use it', p: [
        'We use your information to reply to you, prepare your quote and designs, produce and ship your order, and send you updates about it.',
        'We don’t sell your personal information, and we don’t share it with anyone except the partners who help us make and deliver your order: Stitched Group, which produces every collection, plus our manufacturing partners, shipping carriers, payment processor and the service providers that host our website and order tools. Each receives only what it needs for its part of the work.',
      ] },
      { h: 'Your artwork', p: [
        'Logos, artwork and designs you send us are used only to make your order. We won’t use them for anything else, or show your finished pieces publicly, without your permission.',
      ] },
      { h: 'How long we keep it', p: [
        'We keep order records for as long as we need them to support reorders and to meet our tax and accounting obligations. You can ask us to delete your information at any time, and we will unless we’re required to keep it.',
      ] },
      { h: 'Your choices', p: [
        `To see, correct or delete the information we hold about you, or to stop receiving emails from us, write to ${EMAIL}.`,
      ] },
      { h: 'Changes', p: [
        'If we change this policy, we’ll update the date at the top of this page.',
      ] },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Service',
    description: 'The terms for quotes, design, approval, payment, production and delivery of custom apparel collections ordered from Member Threads.',
    updated: UPDATED,
    lede: 'Every Member Threads collection is made to order for your organization by Stitched Group, our parent company. These terms explain how a quote becomes a finished order.',
    blocks: [
      { h: 'Quotes', p: [
        'A quote lists the styles, quantities, price per piece and anything quoted separately. Customizing, decoration and design are included in the price per piece. Custom labels, tags, bags, branded packaging and custom boxes are not included and are quoted separately when you ask for them.',
        'The minimum is 36 pieces per style, and sizes can be mixed within a style. Some pieces carry a higher minimum; each catalog page and each quote states it.',
      ] },
      { h: 'Design and approval', p: [
        'Our design team prepares your design and revises it with you until you’re happy. Before production starts, you approve the final design, colors, placements, quantities and sizes in writing.',
        'What you approve is what we make. Please check the approval carefully, including spelling, sizes and quantities, because changes after approval may not be possible or may change the price and delivery date.',
      ] },
      { h: 'Your artwork', p: [
        'By sending us logos, names or artwork, you confirm that you own them or have permission to use them on apparel, including any marks that belong to your school, league or employer. You remain the owner of your artwork. You give us permission to use it only to make your order.',
      ] },
      { h: 'Payment', p: [
        'Payment terms, including the deposit, are stated on your quote. Production starts once the design is approved and the deposit has been paid.',
        'Orders can’t be cancelled once the deposit is paid.',
      ] },
      { h: 'Production and delivery', p: [
        'Most collections need 6 to 8 weeks from the start of design, covering design, sampling and production. Timing depends on the pieces, quantities and shipping method, and we’ll confirm it before you order. Tell us your date up front and we’ll plan back from it.',
        'We deliver throughout the United States. For international delivery, contact us before ordering.',
        'Because garments are made to order, colors are matched as closely as the fabric and process allow, and small variations between production runs, screens and printed proofs are normal.',
      ] },
      { h: 'Cancellations, returns and defects', p: [
        'Our returns and production policy explains cancellations and what happens if something arrives damaged or not as approved.',
      ] },
      { h: 'Governing law', p: [
        'These terms are governed by the laws of the State of Arizona, without regard to its conflict-of-law rules. Any dispute that we can’t resolve together will be handled in the state or federal courts located in Arizona.',
      ] },
      { h: 'Contact', p: [
        `Questions about these terms: ${EMAIL}.`,
      ] },
    ],
  },
  {
    slug: 'returns',
    title: 'Returns and Production Policy',
    description: 'Every Member Threads piece is made to order, so it can’t be returned for a change of mind. Here’s what we do if something arrives damaged or not as approved.',
    updated: UPDATED,
    lede: 'Everything we make is made to order for you, so we can’t resell it. That’s why approval matters, and why we fix anything we get wrong.',
    blocks: [
      { h: 'Cancellations', p: [
        'You can change or cancel an order at no cost until you pay your deposit. Once the deposit is paid, materials are bought and cut for your order, so it can no longer be cancelled.',
      ] },
      { h: 'Returns', p: [
        'Because every piece is custom, we don’t accept returns or exchanges for a change of mind, sizing chosen at approval, or details that match the approved design.',
        'Each style page has a size chart. If you’re unsure about sizes, ask us before you approve and we’ll help.',
      ] },
      { h: 'If something is wrong', p: [
        `If any pieces arrive damaged, defective or different from the design you approved, email ${EMAIL} within 3 days of delivery with your order details and photos.`,
        'We’ll review it with you and, where the fault is ours, remake or replace the affected pieces or refund them.',
      ] },
      { h: 'Delivery', p: [
        'We confirm your timeline before you order. If a carrier loses or damages a shipment, tell us and we’ll work with the carrier to put it right.',
      ] },
    ],
  },
];

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const getPolicy = (slug: string) => POLICIES.find((p) => p.slug === slug)!;
