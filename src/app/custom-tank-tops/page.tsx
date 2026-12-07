import CategoryPage, { categoryMetadata } from '@/components/category/CategoryPage';

export const metadata = categoryMetadata('custom-tank-tops');

export default function Page() {
  return <CategoryPage slug="custom-tank-tops" />;
}
