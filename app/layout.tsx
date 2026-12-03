import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MobileCtaBar } from '@/components/mobile-cta-bar';
import { AnalyticsListener } from '@/components/analytics-listener';
import { AnalyticsConsentGate } from '@/components/analytics-consent-gate';
import {
  JsonLd,
  localBusinessJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from '@/lib/structured-data';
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
  const hasPhone = Boolean(siteConfig.phone);

  return (
    <html lang="hu" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        <AnalyticsConsentGate ga4Id={ga4Id} />
        <AnalyticsListener />
        <Header />
        <main className={hasPhone ? 'flex-1 pb-[76px] md:pb-0' : 'flex-1'}>{children}</main>
        <Footer />
        <MobileCtaBar />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd(), localBusinessJsonLd()]} />
      </body>
    </html>
  );
}
