import { Suspense } from 'react';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { Breadcrumb } from '@/components/breadcrumb';
import { ContactLinks } from '@/components/contact-links';
import { PhoneCta } from '@/components/cta-button';
import { QuoteForm } from '@/components/quote-form';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Kapcsolat és ajánlatkérés',
  description:
    'Kérjen ajánlatot lakossági vagy céges villanyszerelési munkára Székesfehérváron és Fejér vármegyében! Küldje el a feladat leírását online vagy hívjon telefonon.',
  path: '/kapcsolat',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Főoldal', path: '/' },
          { name: 'Kapcsolat', path: '/kapcsolat' },
        ])}
      />

      <section className="bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[
              { name: 'Főoldal', path: '/' },
              { name: 'Kapcsolat', path: '/kapcsolat' },
            ]}
          />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-brand-text sm:text-4xl lg:text-[42px]">
            Kérjen ajánlatot villanyszerelési munkára!
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
            Kisebb szerelési feladat, elektromos hiba, hálózatfelújítás vagy új építés? Írja le
            röviden, mire van szüksége, és egyeztessünk a munka részleteiről.
          </p>
          {siteConfig.phone && (
            <div className="mt-6 lg:hidden">
              <PhoneCta variant="primary" ctaLocation="contact_mobile_top" className="w-full sm:w-auto">
                <Phone className="h-4 w-4" aria-hidden />
                Telefonálok: {siteConfig.phone}
              </PhoneCta>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Suspense
              fallback={
                <div className="rounded-xl border border-brand-divider bg-brand-card p-6 text-sm text-brand-muted sm:p-8">
                  Ajánlatkérő űrlap betöltése...
                </div>
              }
            >
              <QuoteForm />
            </Suspense>
          </div>
          <aside className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-brand-text">Közvetlen elérhetőségek</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Székesfehérváron és 30 km-es körzetében díjmentes kiszállással, távolabbi Fejér
                vármegyei település esetén előzetes egyeztetéssel vállalunk munkát.
              </p>
            </div>
            <ContactLinks />
            <div className="rounded-xl border border-brand-divider bg-brand-card p-5">
              <h3 className="text-sm font-semibold tracking-wide text-brand-yellow">
                Ajánlatkérés menete
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-brand-muted">
                <li>1. Írja le a feladatot az űrlapon, és igény esetén csatoljon fotókat.</li>
                <li>2. Telefonon vagy e-mailben egyeztetjük a helyszínt és a műszaki részleteket.</li>
                <li>3. A 30 km-es körzeten belül díjmentes felmérés után fix írásos ajánlatot adunk.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-brand-divider bg-brand-navy2 p-5 text-sm text-brand-muted">
              <p className="font-semibold text-brand-text">Jogi és adatkezelési információk</p>
              <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
                <Link href="/aszf" className="text-brand-yellow underline hover:text-brand-yellow-hover">
                  ÁSZF
                </Link>
                <Link href="/adatkezeles" className="text-brand-yellow underline hover:text-brand-yellow-hover">
                  Adatkezelési tájékoztató
                </Link>
                <Link href="/impresszum" className="text-brand-yellow underline hover:text-brand-yellow-hover">
                  Impresszum
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
