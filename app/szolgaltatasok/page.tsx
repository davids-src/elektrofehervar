import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumb } from '@/components/breadcrumb';
import { CtaSection } from '@/components/cta-section';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Villanyszerelési szolgáltatások – Elektro Fehérvár',
  description:
    'Villanyszerelési szolgáltatások Székesfehérváron: lakossági villanyszerelés, hálózatfelújítás, elosztószekrények, hibakeresés és céges kivitelezés. Tekintse meg kínálatunkat!',
  path: '/szolgaltatasok',
});

const services = [
  {
    title: 'Lakossági villanyszerelés',
    text: 'Új elektromos kiépítések, meglévő hálózatok átalakítása, szerelési és javítási feladatok lakásokban és családi házakban.',
    href: '/villanyszereles-szekesfehervar',
  },
  {
    title: 'Villamos hálózat felújítása',
    text: 'Elavult elektromos hálózatok korszerűsítése, vezetékek cseréje és a meglévő rendszerek átgondolt átalakítása.',
    href: '/villamos-halozat-felujitas',
  },
  {
    title: 'Elosztószekrények kialakítása',
    text: 'Elektromos elosztók kialakítása, cseréje és korszerűsítése az ingatlan műszaki igényeinek megfelelően.',
    href: '/elosztoszekreny-kialakitas',
  },
  {
    title: 'Elektromos hibakeresés',
    text: 'Elektromos problémák feltárása, hibák lokalizálása és a szükséges javítások elvégzése.',
    href: '/villamos-hibakereses',
  },
  {
    title: 'Céges villanyszerelés',
    text: 'Villanyszerelési és elektromos kivitelezési feladatok üzletek, irodák, telephelyek és vállalati ingatlanok részére.',
    href: '/ceges-villanyszereles',
  },
  {
    title: 'Új elektromos kiépítések',
    text: 'Elektromos rendszerek kialakítása új építésű ingatlanokban és felújítás alatt álló épületekben.',
    href: '/villanyszereles-szekesfehervar',
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Főoldal', path: '/' },
          { name: 'Szolgáltatások', path: '/szolgaltatasok' },
        ])}
      />
      <section className="bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[
              { name: 'Főoldal', path: '/' },
              { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            ]}
          />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Villanyszerelési szolgáltatásaink
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
            Az elektromos hálózat megbízható működése minden ingatlan alapvető követelménye.
            Ismerje meg szolgáltatásainkat, és találja meg az igényeinek megfelelő megoldást.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex flex-col rounded-lg border border-brand-divider bg-brand-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand-yellow/50"
            >
              <h2 className="text-xl font-semibold leading-snug group-hover:text-brand-yellow">
                {service.title}
              </h2>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-brand-muted">
                {service.text}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-brand-yellow">
                Részletek
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaSection
        title="Nem találja a megfelelő szolgáltatást?"
        text="Írja meg, milyen elektromos munkára van szüksége, és közösen találjuk meg a megoldást."
      />
    </>
  );
}
