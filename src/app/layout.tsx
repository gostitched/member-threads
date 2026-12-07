import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Epilogue, Lora } from 'next/font/google';
import Header from '@/components/Header';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

/** Text face: the framework's own, shared by every sub-brand. */
const sans = Inter_Tight({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' });
/* Display: Epilogue Black with Lora Italic accents, the Truus pairing found on Details. Both OFL. */
const epilogue = Epilogue({ subsets: ['latin'], weight: ['700', '800', '900'], variable: '--f-epilogue' });
const lora = Lora({ subsets: ['latin'], weight: ['400', '500'], style: ['italic'], variable: '--f-lora' });

export const metadata: Metadata = {
  metadataBase: new URL('https://themitzvahstudio.com'),
  title: 'The Mitzvah Studio | Custom Bar & Bat Mitzvah Collections',
  description: 'Their biggest day. Made to be worn long after. Custom Mitzvah collections, designed and made from scratch.',
};

/** Let the page run under the iPhone status bar and toolbar, in the paper colour. */
export const viewport: Viewport = { viewportFit: 'cover', themeColor: '#f9f7f1' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${epilogue.variable} ${lora.variable}`}>
      <body>
        <SmoothScroll />
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
