import CategoryPage, { categoryMetadata } from '@/components/category/CategoryPage';

export const metadata = categoryMetadata('custom-quarter-zips');

export default function Page() {
  return <CategoryPage slug="custom-quarter-zips" />;
}
