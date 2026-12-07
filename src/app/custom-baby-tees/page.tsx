import CategoryPage, { categoryMetadata } from '@/components/category/CategoryPage';

export const metadata = categoryMetadata('custom-baby-tees');

export default function Page() {
  return <CategoryPage slug="custom-baby-tees" />;
}
