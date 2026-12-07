import type { Metadata } from 'next';
import About, { type TitleConcept } from '@/components/about/About';

export const metadata: Metadata = {
  title: 'About | The Mitzvah Studio',
  description: 'The Mitzvah Studio designs custom Bar, Bat and B’nai Mitzvah collections around the kid, and Stitched makes every piece from scratch. One designer per family, design included.',
  alternates: { canonical: '/about' },
};

/** The About page: a calm one-pager, linked from the header nav. */
export default async function Page({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const { v } = await searchParams;
  const concept: TitleConcept = v === 'b' || v === 'c' ? v : 'a';
  return <About v={concept} />;
}
