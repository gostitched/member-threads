import SketchCard from '@/components/heroes/04/SketchCard';
import Included from '@/components/home/Included/Included';
import DesignBoard from '@/components/home/Design/DesignBoard';
import Process from '@/components/home/Process/Process';
import Faq from '@/components/home/Faq/Faq';
import CatalogSection from '@/components/catalog/CatalogSection';
import type { Metadata } from 'next';
import { JsonLd, organization, website } from '@/lib/schema';

/** The canonical lives here, not in the layout, so pages without their own (the 404) don't claim the home page's. */
export const metadata: Metadata = { alternates: { canonical: '/' } };

/** The hero's hairline, between every section after it. */
const Rule = () => <hr className="section-rule" />;

/** Home: the chosen hero (sketch → product card), "One price. Everything included.", then free design, then how it works, then the catalog, then the FAQ. */
export default function Home() {
  return (
    <>
      <SketchCard />
      <Included />
      <Rule />
      <DesignBoard />
      <Rule />
      <Process />
      <Rule />
      <CatalogSection />
      <Rule />
      <Faq />
      <JsonLd data={[organization(), website()]} />
    </>
  );
}
