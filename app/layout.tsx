import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

/* Inter and Plus Jakarta Sans have no Devanagari glyphs, so Hindi copy would
   otherwise fall back to whatever the OS provides. */
const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MERVOXA | Vehicle Scrapping & Recycling Services',
  description:
    'MoRTH-compliant vehicle scrapping and recycling services in India. Scrap your end-of-life car, bike, or commercial vehicle with 100% legal indemnity, upfront bank payment, and official VAHAN CoD & CVS certificates.',
  keywords: [
    'vehicle scrapping',
    'RVSF',
    'car scrap value',
    'scrap car online',
    'Certificate of Deposit',
    'CoD VAHAN',
    'MoRTH scrappage policy',
    'Mervoxa Ventures',
    'scrapping facility Delhi NCR',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${notoDevanagari.variable} scroll-smooth`}
    >
      <head>
        {/* Scroll-reveal cards render hidden until Framer Motion runs; without
            JS they would never appear, so force them visible. */}
        <noscript>
          <style>{`[data-motion-card]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-white text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
