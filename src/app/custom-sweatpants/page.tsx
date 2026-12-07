import CategoryPage, { categoryMetadata } from '@/components/category/CategoryPage';

export const metadata = categoryMetadata('custom-sweatpants');

export default function Page() {
  return <CategoryPage slug="custom-sweatpants" />;
}
