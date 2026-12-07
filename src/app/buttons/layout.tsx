import type { Metadata } from 'next';

/** The button playground is a working page, not part of the site. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
