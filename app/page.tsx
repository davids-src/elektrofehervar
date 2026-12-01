import Image from 'next/image';
import Link from 'next/link';
import { BadgeCheck, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { CtaButton } from '@/components/cta-button';
import { CtaSection } from '@/components/cta-section';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';
import { getPublishedReferences } from '@/lib/supabase-server';
import { referenceCategoryLabels } from '@/lib/types';

export const revalidate = 60;

export const metadata = createPageMetadata({
  title: 'Villanyszerelés Székesfehérvár – lakossági és vállalati elektromos munkák',
  description:
    'Villanyszerelő Székesfehérváron és Fejér vármegyében: lakossági és céges villanyszerelés, hálózatfelújítás, elosztószekrények és hibakeresés. Kérjen átlátható ajánlatot!',
  path: '/',
});

const trustItems = [
  { icon: Wrench, label: 'Lakossági és vállalati munkák' },
  { icon: BadgeCheck, label: 'Átlátható ajánlatadás' },
  { icon: ShieldCheck, label: 'Szakszerű kivitelezés' },
  { icon: MapPin, label: 'Székesfehérvári helyismeret' },
];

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

const whyUs = [
  'Átgondolt műszaki megoldások',
  'Egyértelmű kommunikáció',
  'Átlátható ajánlatadás',
  'Precíz munkavégzés',
];

const workflow = [
  {
    step: '1',
    title: 'Kapcsolatfelvétel',
    text: 'Ismerje meg velünk az elképzeléseit és a megoldandó feladatot.',
  },
  {
    step: '2',
    title: 'Felmérés',
    text: 'Szükség esetén helyszíni felméréssel pontosítjuk a műszaki igényeket.',
  },
  {
    step: '3',
    title: 'Ajánlatadás',
    text: 'A feladat ismeretében részletes, átlátható ajánlatot készítünk.',
  },
  {
    step: '4',
    title: 'Kivitelezés',
    text: 'Az egyeztetett műszaki tartalom szerint elvégezzük a munkát.',
  },
];

export default async function HomePage() {
  const references = (await getPublishedReferences()).slice(0, 3);
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Villanyszerelés Székesfehérváron',
            description:
              'Lakossági és vállalati villanyszerelés, elektromos kivitelezés Székesfehérváron és Fejér vármegyében.',
            path: '/',
          }),
          breadcrumbJsonLd([{ name: 'Főoldal', path: '/' }]),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-navy">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
          <div className="animate-fade-up">
            <p className="inline-block rounded-full border border-brand-divider bg-brand-card px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-yellow">
              Elektromos kivitelezés • Székesfehérvár
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-[56px]">
              Megbízható villanyszerelés Székesfehérváron és környékén.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-muted">
              Szakszerű villanyszerelési és elektromos kivitelezési megoldások lakossági, társasházi
              és vállalati ügyfelek számára. A kisebb javításoktól a komplexebb elektromos
              munkákig, átgondolt tervezéssel és precíz kivitelezéssel.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CtaButton href="/kapcsolat">Ajánlatot kérek</CtaButton>
              <CtaButton href="/szolgaltatasok" variant="secondary">
                Szolgáltatásaink
              </CtaButton>
            </div>
            <p className="mt-6 text-sm font-medium text-brand-muted">
              Helyi jelenlét • Átlátható ajánlatadás • Precíz kivitelezés
            </p>
          </div>
          <div className="relative hidden overflow-hidden rounded-lg border border-brand-divider lg:block">
            <Image
              src="https://images.pexels.com/photos/8961274/pexels-photo-8961274.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Villanyszerelő elektromos vezetékek szerelése közben Székesfehérváron"
              width={1200}
              height={900}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Trust band */}
      <section className="border-y border-brand-divider bg-brand-navy2">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {trustItems.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <item.icon className="h-6 w-6 shrink-0 text-brand-yellow" aria-hidden />
              <span className="text-sm font-medium leading-snug">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
          Villanyszerelési szolgáltatásaink
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
          Az elektromos hálózat megbízható működése minden ingatlan alapvető követelménye. Ismerje
          meg szolgáltatásainkat, és találja meg az igényeinek megfelelő megoldást.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex flex-col rounded-lg border border-brand-divider bg-brand-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand-yellow/50"
            >
              <h3 className="text-xl font-semibold leading-snug group-hover:text-brand-yellow">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-brand-muted">
                {service.text}
              </p>
              <span className="mt-5 text-sm font-semibold uppercase tracking-wide text-brand-yellow">
                Részletek
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="border-y border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              A megbízható kivitelezés az alapoktól kezdődik.
            </h2>
            <p className="mt-4 leading-relaxed text-brand-muted">
              Egy elektromos hálózat hosszú távú megbízhatósága a megfelelő kivitelezésen múlik.
              Munkánk során a műszaki szempontokat, az ügyfél igényeit és a körültekintő
              munkavégzést egyaránt fontosnak tartjuk.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item, index) => (
              <div
                key={item}
                className="rounded-lg border border-brand-divider bg-brand-card p-6"
              >
                <span className="text-2xl font-bold text-brand-yellow">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="mt-3 font-semibold leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Így dolgozunk</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((item) => (
            <div
              key={item.step}
              className="relative rounded-lg border border-brand-divider bg-brand-card p-6"
            >
              <span className="text-3xl font-bold text-brand-yellow">{item.step}</span>
              <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Area */}
      <section className="border-y border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            Villanyszerelés Székesfehérváron és Fejér vármegyében
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brand-muted">
            Elsősorban Székesfehérváron és Fejér vármegye területén vállalunk villanyszerelési és
            elektromos kivitelezési munkákat. Lakossági és vállalati ügyfelek megkeresését egyaránt
            várjuk.
          </p>
          <div className="mt-8">
            <CtaButton href="/kapcsolat">Kérjen ajánlatot</CtaButton>
          </div>
        </div>
      </section>

      {/* References */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Korábbi munkáink</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
              A kivitelezési munkák minőségét legjobban az elkészült projektek mutatják be. Tekintse
              meg referenciáinkat.
            </p>
          </div>
          <CtaButton href="/referenciak" variant="secondary">
            Referenciák megtekintése
          </CtaButton>
        </div>

        {references.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {references.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-lg border border-brand-divider bg-brand-card"
              >
                {project.image_url && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-brand-divider bg-brand-navy2">
                    <Image
                      src={project.image_url}
                      alt={project.image_alt || project.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-block w-fit rounded border border-brand-divider bg-brand-navy2 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-brand-yellow">
                    {referenceCategoryLabels[project.category]}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold leading-snug">{project.title}</h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-brand-muted">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-brand-divider bg-brand-card p-6 sm:p-8">
            <p className="text-[15px] leading-relaxed text-brand-muted">
              Referenciáink folyamatosan bővülnek – kizárólag valós, lezárt kivitelezéseket
              teszünk közzé.
            </p>
          </div>
        )}
      </section>

      <CtaSection
        title="Villanyszerelési munkára keres megbízható kivitelezőt?"
        text="Írja meg, milyen elektromos munkára van szüksége, és vegye fel velünk a kapcsolatot ajánlatkérés céljából."
      />
    </>
  );
}
