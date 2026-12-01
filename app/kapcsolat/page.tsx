import { Breadcrumb } from '@/components/breadcrumb';
import { ContactLinks } from '@/components/contact-links';
import { QuoteForm } from '@/components/quote-form';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Kapcsolat és ajánlatkérés – Elektro Fehérvár',
  description:
    'Kérjen ajánlatot villanyszerelési vagy elektromos kivitelezési munkára Székesfehérváron és Fejér vármegyében! Küldje el projektje adatait egyszerűen online.',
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
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Kérjen ajánlatot villanyszerelési munkára!
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
            Írja meg, milyen villanyszerelési vagy elektromos kivitelezési feladathoz keres
            szakembert. A megadott információk alapján felvesszük Önnel a kapcsolatot.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <QuoteForm />
          </div>
          <aside className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold">Elérhetőségek</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Lakossági és vállalati megkereséseket egyaránt fogadunk Székesfehérváron és Fejér
                vármegye területén.
              </p>
            </div>
            <ContactLinks />
            <div className="rounded-lg border border-brand-divider bg-brand-card p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-yellow">
                Ajánlatkérés menete
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-brand-muted">
                <li>1. Töltse ki az űrlapot, és szükség esetén csatoljon fotókat.</li>
                <li>2. Áttekintjük a megkeresést, és egyeztetjük a részleteket.</li>
                <li>3. Szükség esetén helyszíni felmérés után részletes ajánlatot adunk.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
