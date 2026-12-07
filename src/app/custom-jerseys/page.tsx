import CategoryPage, { categoryMetadata } from '@/components/category/CategoryPage';

export const metadata = categoryMetadata('custom-jerseys');

export default function Page() {
  return <CategoryPage slug="custom-jerseys" />;
}
