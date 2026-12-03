import Link from 'next/link';
import { ArrowRight, ClipboardCheck, UserCheck, Wrench } from 'lucide-react';
import { Breadcrumb } from '@/components/breadcrumb';
import { CtaButton } from '@/components/cta-button';
import { CtaSection } from '@/components/cta-section';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Rólunk – saját szakemberrel, közvetlen egyeztetéssel',
  description:
    'Ismerje meg az Elektro Fehérvárt! Lakossági villanyszerelés Székesfehérváron és Fejér vármegyében közvetlen szakmai egyeztetéssel, kisebb és nagyobb munkákhoz.',
  path: '/rolunk',
});

const sections = [
  {
    icon: UserCheck,
    title: 'Közvetlen kapcsolat a kivitelezővel',
    text: 'A munkával kapcsolatos egyeztetés közvetlenül a kivitelezést végző szakemberrel történik.',
  },
  {
    icon: Wrench,
    title: 'Kisebb és nagyobb munkák',
    text: 'Nem kizárólag teljes felújításokat vállalunk. Kisebb villanyszerelési feladatokkal is lehet hozzánk fordulni.',
  },
  {
    icon: ClipboardCheck,
    title: 'Előzetes egyeztetés',
    text: 'A munkakezdés előtt tisztázzuk a feladatot, a műszaki tartalmat és a várható költségeket.',
  },
];

const serviceLinks = [
  { label: 'Lakossági villanyszerelés Székesfehérváron', href: '/villanyszereles-szekesfehervar' },
  { label: 'Elektromos hibakeresés', href: '/villamos-hibakereses' },
  { label: 'Elosztószekrény kialakítása és cseréje', href: '/elosztoszekreny-kialakitas' },
  { label: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
  { label: 'Új építésű ingatlanok villanyszerelése', href: '/uj-epitesu-ingatlanok' },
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
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-brand-text sm:text-4xl lg:text-[42px]">
            Villanyszerelés közvetlen egyeztetéssel, saját szakemberrel
          </h1>
          <p className="mt-5 max-w-3xl leading-relaxed text-brand-muted">
            Az Elektro Fehérvár célja, hogy Székesfehérváron és környékén lakossági ügyfelek
            számára is elérhető legyen a kisebb szerelési feladatoktól a nagyobb villamos
            kivitelezésekig terjedő szolgáltatás.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CtaButton href="/kapcsolat" ctaLocation="about_hero">
              Ajánlatot kérek
            </CtaButton>
            <CtaButton href="/arak" variant="secondary">
              Tájékoztató árak
            </CtaButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">
          Hogyan dolgozunk az ügyfelekkel?
        </h2>
        <div className="mt-8 divide-y divide-brand-divider rounded-xl border border-brand-divider bg-brand-card">
          {sections.map((item) => (
            <div key={item.title} className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:p-8">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-divider bg-brand-navy2">
                <item.icon className="h-5 w-5 text-brand-yellow" aria-hidden />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-brand-text">{item.title}</h3>
                <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-brand-muted">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">Fő szakterületeink</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-brand-muted">
            Székesfehérváron és Fejér vármegyében az alábbi villanyszerelési feladatokban segítünk:
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-3 rounded-xl border border-brand-divider bg-brand-card p-5 transition-colors hover:border-brand-yellow/60"
              >
                <span className="font-semibold text-brand-text transition-colors group-hover:text-brand-yellow">
                  {item.label}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-brand-yellow transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Villanyszerelési feladatra keres szakembert?"
        text="Írja le röviden, mire van szüksége, vagy hívjon minket a részletek egyeztetéséhez."
      />
    </>
  );
}
