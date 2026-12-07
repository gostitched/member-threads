import type { Metadata, Viewport } from 'next';
import { Inter_Tight, League_Spartan } from 'next/font/google';
import Grain from '@/components/Grain';
import Header from '@/components/Header';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

/** Text face: the closest open match to Sidejob's KH Teka. */
const sans = Inter_Tight({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-sans' });
/** The face of the Stitched wordmark, used only where the name is set large. */
const mark = League_Spartan({ subsets: ['latin'], weight: ['700'], variable: '--font-mark' });

export const metadata: Metadata = {
  metadataBase: new URL('https://gostitched.com'),
  title: 'Stitched | Custom Apparel with Decoration Included',
  description: 'Apparel collections made from scratch for your brand. Decoration and design are included in one flat rate.',
};

/** Let the page run under the iPhone status bar and toolbar, in the paper colour. */
export const viewport: Viewport = { viewportFit: 'cover', themeColor: '#F4F3F0' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mark.variable}`}>
      <body>
        <SmoothScroll />
        <Grain />
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
