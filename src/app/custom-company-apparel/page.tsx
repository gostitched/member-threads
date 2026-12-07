import CategoryPage, { categoryMetadata } from '@/components/category/CategoryPage';

export const metadata = categoryMetadata('custom-company-apparel');

export default function Page() {
  return <CategoryPage slug="custom-company-apparel" />;
}
