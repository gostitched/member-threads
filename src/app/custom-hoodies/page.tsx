import CategoryPage, { categoryMetadata } from '@/components/category/CategoryPage';

export const metadata = categoryMetadata('custom-hoodies');

export default function Page() {
  return <CategoryPage slug="custom-hoodies" />;
}
