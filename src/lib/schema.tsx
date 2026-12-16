/**
 * Structured data (JSON-LD) for search engines. Facts only from what the site already
 * states; nothing here may claim more than the pages do.
 */
import type { CatalogProduct } from '@/lib/catalog/types';
import { flatBreaks } from '@/lib/catalog/util';
import { EMAIL, FAQ, INSTAGRAM } from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/site';

const ORG_ID = `${SITE_URL}/#organization`;

/** Who Member Threads is: the entity every page points back to. */
export function organization() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    parentOrganization: { '@type': 'Organization', name: 'Stitched Group', url: 'https://www.gostitched.com' },
    url: SITE_URL,
    logo: `${SITE_URL}/mt-logo.svg`,
    email: EMAIL,
    description: 'Retail-quality custom apparel collections for organizations: university clubs, companies, nonprofits, teams and associations. Made by Stitched Group, with customizing and design included in one price per piece, from 36 pieces per style.',
    slogan: 'Custom apparel your members actually want to wear.',
    knowsAbout: ['Custom apparel', 'Club apparel', 'Company apparel', 'Embroidery', 'Screen printing', 'Chenille'],
    founder: { '@type': 'Person', name: 'Ethan Scher' },
    address: { '@type': 'PostalAddress', addressRegion: 'AZ', addressCountry: 'US' },
    areaServed: { '@type': 'Country', name: 'United States' },
    sameAs: [INSTAGRAM],
  };
}

export function website() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, publisher: { '@id': ORG_ID } };
}

/** The homepage FAQ, answer paragraphs joined. */
export function faqPage() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } })),
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}

/** A catalog style as a Product with an AggregateOffer over its price breaks (quote-only, so no cart URL). */
export function product(p: CatalogProduct) {
  const url = `${SITE_URL}/catalog/${p.slug}`;
  const breaks = flatBreaks(p.pricing);
  let offers: Record<string, unknown> | undefined;
  if (breaks.length > 0) {
    const cents = breaks.map((b) => b.unitPriceCents);
    offers = {
      '@type': 'AggregateOffer',
      priceCurrency: breaks[0].currency,
      lowPrice: (Math.min(...cents) / 100).toFixed(2),
      highPrice: (Math.max(...cents) / 100).toFixed(2),
      offerCount: breaks.length,
      availability: 'https://schema.org/PreOrder',
      url,
      seller: { '@id': ORG_ID },
    };
  } else if (p.pricing?.mode === 'starting_at') {
    offers = { '@type': 'Offer', priceCurrency: p.pricing.currency, price: (p.pricing.startingAtCents / 100).toFixed(2), availability: 'https://schema.org/PreOrder', url, seller: { '@id': ORG_ID } };
  }
  const minimum = p.minimumOrderQuantity ?? breaks[0]?.minQuantity;
  if (offers && minimum) offers.eligibleQuantity = { '@type': 'QuantitativeValue', minValue: minimum, unitText: 'pieces' };
  const description = p.description?.split(/\n\s*\n/)[0]?.trim() || `Custom ${p.name}, made to order by Member Threads with customizing and design included.`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `Custom ${p.name}`,
    description,
    url,
    sku: p.styleNumber ?? p.slug,
    ...(p.category ? { category: p.category } : {}),
    ...(p.fabric ? { material: p.fabric } : {}),
    image: p.images.map((i) => new URL(i.url, SITE_URL).href),
    brand: { '@type': 'Brand', name: SITE_NAME },
    ...(offers ? { offers } : {}),
  };
}

/** Render one or more JSON-LD objects. `<` is escaped so text can't close the script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
