/**
 * Reading the catalog. Server-side only.
 *
 * ── WHERE IT COMES FROM ──────────────────────────────────────────────────────
 * Products live in the Stitched dashboard, and this site sees only what the dashboard
 * lets it: a product appears here once it is ACTIVE and PUBLISHED to this site (the
 * product's Publishing tab). The dashboard decides which site is asking from the embed
 * key. This file asks the dashboard's public embed API for them from the server, so the
 * page is rendered with real content (and indexable) rather than filled in after load.
 *
 * With no key (a fresh localhost), or with `CATALOG_SOURCE=local`, the site serves
 * Member Threads' own list in `local.ts` instead, drawn in each colourway, with no
 * network. The lookbook falls back the same way.
 *
 * ── THE KEY ──────────────────────────────────────────────────────────────────
 * `STITCHED_CATALOG_KEY`, else `NEXT_PUBLIC_EMBED_KEY` (the one the Member Threads
 * Vercel project sets, and the request form uses). The key is public by design, but
 * there is no key in code: never another site's.
 *
 * Server-side requests carry no `Origin`, which the dashboard's allowlist permits.
 *
 * ── CACHING ──────────────────────────────────────────────────────────────────
 * Live: the dashboard calls `/api/revalidate` after every catalog save, which drops
 * everything tagged `CATALOG_TAG`, so a change shows up here within seconds. The
 * 60-second timer is the fallback for a ping that never arrives.
 */

/** The dashboard that serves the catalog. */
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.gostitched.com';
import { fastProduct, fastSet } from './fast';
import { LOCAL_CATALOG, LOCAL_LOOKBOOK } from './local';
import type { Catalog, CatalogBrand, CatalogProduct, CatalogSource, Lookbook, LookbookSet } from './types';

const KEY = process.env.STITCHED_CATALOG_KEY?.trim() || process.env.NEXT_PUBLIC_EMBED_KEY?.trim() || '';
/** Live from the dashboard when there is a key, unless `CATALOG_SOURCE=local` says otherwise. */
const LIVE = Boolean(KEY) && process.env.CATALOG_SOURCE?.trim().toLowerCase() !== 'local';
const REVALIDATE_SECONDS = 60;
/** Every catalog read carries this tag; `/api/revalidate` drops them all at once. */
export const CATALOG_TAG = 'stitched-catalog';
const PAGE_SIZE = 100;
/** A catalog is dozens of products; this only stops a misbehaving `more` flag looping forever. */
const MAX_PAGES = 20;

function endpoint(path: string, params: Record<string, string> = {}): string {
  const url = new URL(`/api/embed/v1/catalog${path}`, APP_URL);
  url.searchParams.set('key', KEY);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url.toString();
}

interface ProductsResponse {
  catalog: { brand: CatalogBrand };
  products: CatalogProduct[];
  page: { more: boolean };
}

async function getJson<T>(url: string): Promise<{ status: number; body: T | null }> {
  const response = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS, tags: [CATALOG_TAG] } });
  if (!response.ok) return { status: response.status, body: null };
  return { status: response.status, body: (await response.json()) as T };
}

const nothing = (source: CatalogSource, brand: CatalogBrand | null): Catalog => ({ source, brand, products: [] });

/**
 * Thrown when the dashboard can't be read. Throwing (rather than returning an empty
 * catalog) is deliberate: during a background refresh Next keeps serving the last good
 * page, and during a deploy the build fails instead of going live with no products.
 */
export class CatalogUnavailableError extends Error {}

/** Every product placed on this site, featured first as the dashboard orders them. */
export async function getCatalog(): Promise<Catalog> {
  if (!LIVE) return LOCAL_CATALOG;
  const products: CatalogProduct[] = [];
  let brand: CatalogBrand | null = null;

  try {
    for (let page = 0; page < MAX_PAGES; page++) {
      const { status, body } = await getJson<ProductsResponse>(
        endpoint('/products', { limit: String(PAGE_SIZE), offset: String(page * PAGE_SIZE) })
      );
      if (!body) {
        console.error('[catalog] the dashboard refused the catalog read', { status });
        throw new CatalogUnavailableError(`catalog read refused (${status})`);
      }
      brand = body.catalog.brand;
      products.push(...body.products.map(fastProduct));
      if (!body.page.more) break;
    }
  } catch (error) {
    if (error instanceof CatalogUnavailableError) throw error;
    console.error('[catalog] could not reach the dashboard', { appUrl: APP_URL, error });
    throw new CatalogUnavailableError('could not reach the dashboard', { cause: error });
  }

  if (products.length === 0) return nothing('empty', brand);
  return { source: 'live', brand, products };
}

/** One product, or null when it is not on this site. */
export async function getProduct(slug: string): Promise<{ product: CatalogProduct; source: CatalogSource } | null> {
  const catalog = await getCatalog();
  if (!LIVE) {
    const local = catalog.products.find((p) => p.slug === slug);
    return local ? { product: local, source: catalog.source } : null;
  }
  // The list already holds the full DTO, and is cached; a second request would only
  // repeat it. Fall through to the single-product endpoint for a slug the list missed
  // (placed in the last minute).
  const listed = catalog.products.find((p) => p.slug === slug);
  if (listed) return { product: listed, source: catalog.source };

  try {
    const { body } = await getJson<{ product: CatalogProduct }>(endpoint(`/products/${encodeURIComponent(slug)}`));
    return body ? { product: fastProduct(body.product), source: 'live' } : null;
  } catch {
    return null;
  }
}

/**
 * The lookbook (Get Inspired): this site's published concept sets, in the dashboard's
 * order, or the local sets drawn from `local.ts` when the catalog is local. Throws if
 * the dashboard can't be read, like getCatalog, so a refresh keeps the last good page.
 */
export async function getLookbook(): Promise<LookbookSet[]> {
  if (!LIVE) return LOCAL_LOOKBOOK;
  let result: { status: number; body: Lookbook | null };
  try {
    result = await getJson<Lookbook>(endpoint('/lookbook'));
  } catch (error) {
    throw new CatalogUnavailableError(`lookbook: could not reach the dashboard at ${APP_URL}`, { cause: error });
  }
  if (!result.body) throw new CatalogUnavailableError(`lookbook read refused (${result.status})`);
  return result.body.sets
    .map(fastSet)
    .sort((a, b) => a.sort - b.sort)
    .map((set) => ({ ...set, pieces: [...set.pieces].sort((a, b) => a.position - b.position) }));
}
