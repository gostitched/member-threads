import type { Metadata } from 'next';
import About, { type TitleConcept } from '@/components/about/About';

export const metadata: Metadata = {
  title: 'About | Stitched',
  description: 'Stitched was founded by Ethan Scher to make truly custom, high-quality apparel accessible: made from scratch, one all-inclusive price, design included.',
  alternates: { canonical: '/about' },
};

/** The About page: a calm one-pager, linked from the header nav. */
export default async function Page({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const { v } = await searchParams;
  const concept: TitleConcept = v === 'b' || v === 'c' ? v : 'a';
  return <About v={concept} />;
}
