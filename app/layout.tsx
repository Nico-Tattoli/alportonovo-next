import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { siteMeta } from '@/content/site';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.alportonovo.it'),
  title: siteMeta.title,
  description: siteMeta.description,
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    type: 'website',
    locale: 'it_IT'
  },
  icons: {
    icon: '/icons/favicon.svg'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <Footer />
        <div className="mobile-sticky-cta">
          <Link href="/prenota" className="button button--primary button--wide">
            Prenota / WhatsApp
          </Link>
        </div>
      </body>
    </html>
  );
}
