import Script from 'next/script';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MobileCtaBar } from '@/components/mobile-cta-bar';
import { AnalyticsListener } from '@/components/analytics-listener';
import { JsonLd, localBusinessJsonLd, organizationJsonLd, websiteJsonLd } from '@/lib/structured-data';
import { siteConfig } from '@/lib/site-config';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Villanyszerelés Székesfehérvár | Elektro Fehérvár',
    template: '%s | Elektro Fehérvár',
  },
  description: siteConfig.description,
  openGraph: {
    siteName: siteConfig.name,
    locale: 'hu_HU',
    type: 'website',
  },
};

const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        {ga4Id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${ga4Id}');
              `}
            </Script>
          </>
        )}
        <AnalyticsListener />
        <Header />
        <main className="flex-1 pb-[76px] md:pb-0">{children}</main>
        <Footer />
        <MobileCtaBar />
        <JsonLd
          data={[organizationJsonLd(), websiteJsonLd(), localBusinessJsonLd()]}
        />
      </body>
    </html>
  );
}
