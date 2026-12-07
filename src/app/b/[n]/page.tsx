import { notFound } from 'next/navigation';
import ButtonStage from '@/components/buttons/ButtonStage';

const NS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
export function generateStaticParams() { return NS.map((n) => ({ n })); }

export default async function Page({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  if (!NS.includes(n)) notFound();
  return <ButtonStage n={n} />;
}
