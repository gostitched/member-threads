import type { Metadata, Viewport } from 'next';
import { Archivo, Hanken_Grotesk, Newsreader } from 'next/font/google';
import Header from '@/components/Header';
import SmoothScroll from '@/components/SmoothScroll';
import Footer from '@/components/footer/Footer';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import './globals.css';
import { OG_IMAGE } from '@/lib/seo';

/**
 * Member Threads type, on the Mitzvah draft's rules (see globals.css). All OFL,
 * self-hosted by next/font. Each face takes a Mitzvah role:
 * - Hanken Grotesk 400/500/600: body and UI (--font-sans; Mitzvah's Inter Tight).
 * - Archivo 800 at normal width: h1, h2 and .medium (--f-block, aliased as
 *   --f-epilogue; Mitzvah's Epilogue). At 900 and its widest (125) it is the
 *   numeral and block-name face only.
 * - Newsreader Italic 400: a heading's second line and the hero's emphasised
 *   word (--f-head, aliased as --f-lora; Mitzvah's Lora Italic).
 */
const sans = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' });
const head = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--f-head', display: 'swap' });
const block = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f-block', display: 'swap' });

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
    <html lang="en" className={`${sans.variable} ${head.variable} ${block.variable}`}>
      <body>
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
