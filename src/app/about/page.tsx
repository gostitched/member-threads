import type { Metadata } from 'next';
import About, { type TitleConcept } from '@/components/about/About';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/about', 'About | Member Threads', 'Member Threads makes custom apparel collections for organizations, from scratch, with a dedicated designer. One price per piece, design included.');

/** The About page: a calm one-pager, linked from the header nav. */
export default async function Page({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const { v } = await searchParams;
  const concept: TitleConcept = v === 'b' || v === 'c' ? v : 'a';
  return <About v={concept} />;
}
