import CategoryPage, { categoryMetadata } from '@/components/category/CategoryPage';

export const metadata = categoryMetadata('custom-pajamas');

export default function Page() {
  return <CategoryPage slug="custom-pajamas" />;
}
