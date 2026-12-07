import type { Metadata, Viewport } from 'next';
import { Archivo, Hanken_Grotesk, Newsreader, Yellowtail } from 'next/font/google';
import Header from '@/components/Header';
import SmoothScroll from '@/components/SmoothScroll';
import Footer from '@/components/footer/Footer';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import './globals.css';
import { OG_IMAGE } from '@/lib/seo';

/**
 * Member Threads type (see globals.css, "Type"). All OFL / Apache, self-hosted by next/font.
 * - Hanken Grotesk: the one sans, for body and UI (--font-sans).
 * - Newsreader: the one heading family, the serif voice (--f-head). Italic only for
 *   the hero's single emphasised word.
 * - Archivo 900, wide: numerals and short block names only (--f-block).
 * - Yellowtail: the script, at most once per page (--f-script).
 */
const sans = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' });
const head = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--f-head', display: 'swap' });
const block = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f-block', display: 'swap' });
const script = Yellowtail({ subsets: ['latin'], weight: '400', variable: '--f-script', display: 'swap' });

const TITLE = 'Member Threads | Custom Apparel Collections for Clubs, Teams & Organizations';
const DESCRIPTION =
  'Retail-quality custom apparel for clubs, companies, nonprofits, teams and associations. Pick the pieces, then customize the colors, fabric, fit and finish. From 36 pieces.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
    url: '/',
    title: TITLE,
    description: 'Custom apparel your members actually want to wear. Collections for organizations, designed and made from the fabric up.',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
};

/** Let the page run under the iPhone status bar and toolbar. The bar colour is
 *  paper (--paper), so there's no seam. */
export const viewport: Viewport = { viewportFit: 'cover', themeColor: '#f4efe6' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${head.variable} ${block.variable} ${script.variable}`}>
      <body>
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
