import CategoryPage, { categoryMetadata } from '@/components/category/CategoryPage';

export const metadata = categoryMetadata('custom-crewnecks');

export default function Page() {
  return <CategoryPage slug="custom-crewnecks" />;
}
