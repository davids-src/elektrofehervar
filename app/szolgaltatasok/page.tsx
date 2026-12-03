import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumb } from '@/components/breadcrumb';
import { CtaButton } from '@/components/cta-button';
import { CtaSection } from '@/components/cta-section';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Villanyszerelési szolgáltatások Székesfehérváron',
  description:
    'Lakossági és vállalati villanyszerelési szolgáltatások Székesfehérváron: kisebb javítások, hibakeresés, elosztószekrények, hálózatfelújítás és új építésű ingatlanok.',
  path: '/szolgaltatasok',
});

const residentialServices = [
  {
    title: 'Lakossági villanyszerelés',
    text: 'Konnektorok és kapcsolók cseréje, új kiállások, lámpák felszerelése, sütő és főzőlap bekötése, valamint kisebb elektromos javítások.',
    href: '/villanyszereles-szekesfehervar',
  },
  {
    title: 'Elektromos hibakeresés',
    text: 'Gyakran lekapcsoló kismegszakítók, nem működő áramkörök, melegedő szerelvények és visszatérő elektromos hibák feltárása és javítása.',
    href: '/villamos-hibakereses',
  },
  {
    title: 'Elosztószekrények kialakítása és cseréje',
    text: 'Régi biztosítéktáblák cseréje, új lakáselosztók összeállítása, áram-védőkapcsolók és kismegszakítók szakszerű beépítése.',
    href: '/elosztoszekreny-kialakitas',
  },
  {
    title: 'Villamos hálózat felújítása',
    text: 'Régi vezetékek cseréje, alumínium hálózatok felülvizsgálata, új áramkörök kialakítása lakásokban és családi házakban.',
    href: '/villamos-halozat-felujitas',
  },
  {
    title: 'Új építésű ingatlanok villanyszerelése',
    text: 'Új családi házak és lakóingatlanok teljes villamos kivitelezése az alaprajz és a tervezett fogyasztók alapján.',
    href: '/uj-epitesu-ingatlanok',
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
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-brand-text sm:text-4xl lg:text-[42px]">
            Villanyszerelési szolgáltatások Székesfehérváron
          </h1>
          <p className="mt-4 max-w-3xl leading-relaxed text-brand-muted">
            Elsősorban lakossági ügyfelek számára végzünk villanyszerelési munkákat a kisebb
            szerelési feladatoktól a teljes kivitelezésekig. Emellett üzletek, irodák és kisebb
            vállalkozások megkereséseit is fogadjuk.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">Lakossági szolgáltatások</h2>
        <div className="mt-8 divide-y divide-brand-divider rounded-xl border border-brand-divider bg-brand-card">
          {residentialServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-brand-navy2/60 sm:flex-row sm:items-center sm:p-7"
            >
              <div className="max-w-3xl">
                <h3 className="text-xl font-semibold text-brand-text transition-colors group-hover:text-brand-yellow">
                  {service.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{service.text}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-yellow">
                Részletek
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-brand-divider bg-brand-navy2 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-xl font-bold text-brand-text sm:text-2xl">
                Üzletek, irodák és vállalkozások részére
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">
                Üzlethelyiségek, irodák és kisebb vállalkozások elektromos javításait, világítási és
                hálózati átalakításait is vállaljuk előzetes egyeztetés szerint.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <CtaButton href="/ceges-villanyszereles" variant="secondary">
                Céges villanyszerelés
              </CtaButton>
              <CtaButton href="/arak" variant="secondary">
                Tájékoztató árak
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        title="Nem biztos benne, melyik szolgáltatásra van szüksége?"
        text="Írja le röviden a feladatot vagy a tapasztalt hibát, és egyeztetjük a következő lépést."
        trackEventName="service_page_cta_click"
        ctaLocation="services_overview_bottom"
      />
    </>
  );
}
