import Link from 'next/link';
import { CheckCircle2, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { Breadcrumb } from '@/components/breadcrumb';
import { CtaButton } from '@/components/cta-button';
import { CtaSection } from '@/components/cta-section';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Rólunk – Elektro Fehérvár | Villanyszerelés Székesfehérvár',
  description:
    'Ismerje meg az Elektro Fehérvárt! Megbízható villanyszerelési és elektromos kivitelezési megoldások Székesfehérváron és Fejér vármegyében lakossági és vállalati ügyfeleknek.',
  path: '/rolunk',
});

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Átgondolt műszaki megoldások',
    text: 'Minden feladatot az ingatlan adottságaihoz és a valós használati igényekhez igazítva tervezünk meg.',
  },
  {
    icon: CheckCircle2,
    title: 'Átlátható kommunikáció és ajánlatadás',
    text: 'A felmérést követően egyértelmű, részletezett ajánlatot adunk, rejtett költségek nélkül.',
  },
  {
    icon: Wrench,
    title: 'Precíz kivitelezés',
    text: 'A kisebb szerelési munkáktól a hálózatfelújításig minden munkafázist gondosan, szakszerűen végzünk el.',
  },
  {
    icon: MapPin,
    title: 'Székesfehérvári és Fejér vármegyei jelenlét',
    text: 'Helyi szolgáltatóként gyorsan és rugalmasan állunk lakossági és vállalati ügyfeleink rendelkezésére.',
  },
];

const serviceLinks = [
  { label: 'Lakossági villanyszerelés Székesfehérváron', href: '/villanyszereles-szekesfehervar' },
  { label: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
  { label: 'Elosztószekrény kialakítása és cseréje', href: '/elosztoszekreny-kialakitas' },
  { label: 'Elektromos hibakeresés', href: '/villamos-hibakereses' },
  { label: 'Céges villanyszerelés', href: '/ceges-villanyszereles' },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Főoldal', path: '/' },
          { name: 'Rólunk', path: '/rolunk' },
        ])}
      />

      <section className="bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[
              { name: 'Főoldal', path: '/' },
              { name: 'Rólunk', path: '/rolunk' },
            ]}
          />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Megbízható elektromos kivitelezés, átgondolt megoldásokkal
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-brand-muted">
            <p>
              Az Elektro Fehérvár célja, hogy Székesfehérváron és környékén megbízható
              villanyszerelési és elektromos kivitelezési szolgáltatást nyújtson lakossági és
              vállalati ügyfelek számára.
            </p>
            <p>
              Munkánk során a precíz kivitelezést, az átlátható kommunikációt és az ügyfelek műszaki
              igényeihez igazodó megoldásokat tartjuk szem előtt.
            </p>
            <p>
              Legyen szó egy kisebb villanyszerelési feladatról vagy összetettebb elektromos
              munkáról, minden esetben a megfelelő műszaki megoldás megtalálására törekszünk.
            </p>
          </div>
          <div className="mt-8">
            <CtaButton href="/kapcsolat">Vegye fel velünk a kapcsolatot</CtaButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="text-2xl font-bold sm:text-3xl">Mire számíthat a közös munka során?</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-lg border border-brand-divider bg-brand-card p-6"
            >
              <pillar.icon className="h-6 w-6 text-brand-yellow" aria-hidden />
              <h3 className="mt-4 text-xl font-semibold">{pillar.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-brand-muted">{pillar.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Fő szakterületeink</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-brand-muted">
            Székesfehérváron és Fejér vármegyében az alábbi villanyszerelési területeken állunk
            rendelkezésére:
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-lg border border-brand-divider bg-brand-card p-5 transition-colors hover:border-brand-yellow/50"
              >
                <span className="font-semibold transition-colors group-hover:text-brand-yellow">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Beszéljük át az elektromos kivitelezési feladatot!"
        text="Vegye fel velünk a kapcsolatot ajánlatkérés vagy helyszíni felmérés egyeztetése céljából."
        buttonLabel="Vegye fel velünk a kapcsolatot"
      />
    </>
  );
}
