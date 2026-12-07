import { getCatalog } from '@/lib/catalog/api';
import { homePicks } from './data';
import Embed from './Embed';

/** The homepage's catalog section, fetched on the server. Renders nothing when the catalog is empty. */
export default async function CatalogSection() {
  const { products } = await getCatalog();
  if (products.length === 0) return null;
  return <Embed products={homePicks(products)} total={products.length} />;
}
