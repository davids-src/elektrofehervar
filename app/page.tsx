import Link from 'next/link';
import { ArrowRight, CheckCircle2, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CtaButton, PhoneCta } from '@/components/cta-button';
import { HeroTechnicalGraphic } from '@/components/hero-technical-graphic';
import { JsonLd, breadcrumbJsonLd, serviceJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'Villanyszerelés Székesfehérvár – kisebb javításoktól a felújításig | Elektro Fehérvár',
  description:
    'Lakossági villanyszerelés Székesfehérváron és Fejér vármegyében: konnektorok, lámpák, hibakeresés, elosztószekrények és teljes hálózatfelújítás saját szakemberrel.',
  path: '/',
});

const problemServices = [
  {
    title: 'Nem működik a konnektor vagy a kapcsoló?',
    text: 'Szerelvények cseréje, javítása, új kiállások kialakítása.',
    href: '/villanyszereles-szekesfehervar',
  },
  {
    title: 'Gyakran lekapcsol a biztosíték?',
    text: 'Elektromos hibák feltárása, a hiba okának megkeresése és javítása.',
    href: '/villamos-hibakereses',
  },
  {
    title: 'Régi az elektromos hálózat?',
    text: 'Régi vezetékek cseréje, áramkörök korszerűsítése, hálózatfelújítás.',
    href: '/villamos-halozat-felujitas',
  },
  {
    title: 'Elavult a biztosítéktábla?',
    text: 'Lakáselosztók kialakítása, cseréje és korszerűsítése.',
    href: '/elosztoszekreny-kialakitas',
  },
  {
    title: 'Új készüléket szeretne beköttetni?',
    text: 'Sütők, főzőlapok és más elektromos berendezések szakszerű bekötése.',
    href: '/villanyszereles-szekesfehervar',
  },
  {
    title: 'Építkezik vagy teljesen felújít?',
    text: 'Új ingatlanok elektromos kiépítése, teljes villamos kivitelezés.',
    href: '/uj-epitesu-ingatlanok',
  },
];

const smallJobsTasks = [
  'Konnektorok és kapcsolók cseréje.',
  'Új konnektorok és elektromos kiállások kialakítása.',
  'Lámpatestek és mennyezeti világítás felszerelése.',
  'Sütő és főzőlap elektromos bekötése.',
  'Külön áramkörök kialakítása.',
  'Kismegszakítók és védelmi eszközök cseréje.',
  'Kisebb elektromos hibák javítása.',
];

const largerProjectsTasks = [
  'Teljes elektromos hálózat kialakítása.',
  'Régi vezetékek cseréje.',
  'Új áramkörök tervezése és kialakítása.',
  'Lakáselosztók és védelmi eszközök kialakítása.',
  'Világítási és kapcsolási pontok kialakítása.',
  'Elektromos készülékek csatlakozási pontjainak kialakítása.',
];

const workProcessSteps = [
  {
    step: '01',
    title: 'Kapcsolatfelvétel',
    text: 'Telefonon vagy az ajánlatkérő űrlapon elmondhatja, milyen munkára van szüksége.',
  },
  {
    step: '02',
    title: 'A feladat egyeztetése',
    text: 'Átbeszéljük a helyszínt, a problémát és a szükséges műszaki részleteket.',
  },
  {
    step: '03',
    title: 'Felmérés és ajánlat',
    text: 'Ha a munka megkívánja, helyszíni felmérés után írásos ajánlatot készítünk.',
  },
  {
    step: '04',
    title: 'Kivitelezés és átadás',
    text: 'Az elfogadott ajánlat alapján elvégezzük a munkát, majd egyeztetjük az átadást.',
  },
];

const faqs = [
  {
    q: 'Kisebb villanyszerelési munkákat is vállalnak?',
    a: 'Igen, konnektorok, kapcsolók, lámpák és egyéb kisebb szerelési feladatok esetén is kérhet ajánlatot.',
  },
  {
    q: 'Hibakeresésre is lehet szakembert hívni?',
    a: 'Igen. A hibajelenség leírása és az egyeztetés alapján megvizsgáljuk, milyen beavatkozás szükséges.',
  },
  {
    q: 'Vállalnak teljes lakásfelújítást?',
    a: 'Igen, a meglévő elektromos hálózat felújítását és a szükséges új elektromos kiépítéseket is vállaljuk.',
  },
  {
    q: 'Új építésű családi ház villanyszerelését is vállalják?',
    a: 'Igen. Az ingatlan tervei és a műszaki igények alapján egyeztetjük a kivitelezés tartalmát.',
  },
  {
    q: 'Hogyan kapok árajánlatot?',
    a: 'Telefonon vagy az online űrlapon keresztül küldheti el a feladat leírását. Szükség esetén helyszíni felmérés után készül részletes ajánlat.',
  },
  {
    q: 'Küldhetek fényképet a hibáról?',
    a: 'Igen. Az ajánlatkérő űrlapon fényképet is csatolhat, amely segíthet a feladat előzetes megértésében.',
  },
  {
    q: 'Minden Fejér vármegyei településen vállalnak munkát?',
    a: 'A település és a munka jellege alapján egyeztetjük a kiszállás és a kivitelezés lehetőségét.',
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Lakossági villanyszerelés Székesfehérváron',
            description:
              'Konnektorok, lámpák, elektromos hibák, elosztószekrények és teljes elektromos hálózatok szerelése lakásokban és családi házakban, Székesfehérváron és Fejér vármegyében.',
            path: '/',
          }),
          breadcrumbJsonLd([{ name: 'Főoldal', path: '/' }]),
        ]}
      />

      {/* 1. Hero */}
      <section className="bg-brand-navy">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <p className="inline-block rounded-lg border border-brand-divider bg-brand-card px-3.5 py-1.5 text-xs font-semibold tracking-wider text-brand-yellow">
              Lakossági villanyszerelés • Székesfehérvár
            </p>
            <h1 className="mt-5 text-3xl font-bold leading-tight text-brand-text sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              Villanyszerelés Székesfehérváron – kisebb javításoktól a teljes hálózatfelújításig.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
              Konnektorok, lámpák, elektromos hibák, elosztószekrények és teljes elektromos
              hálózatok szerelése. Lakásokban és családi házakban, Székesfehérváron és Fejér
              vármegyében.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CtaButton href="/kapcsolat" ctaLocation="hero">
                Ajánlatot kérek
              </CtaButton>
              {siteConfig.phone && (
                <PhoneCta variant="secondary" ctaLocation="hero">
                  <Phone className="h-4 w-4 text-brand-yellow" aria-hidden />
                  Telefonálok
                </PhoneCta>
              )}
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroTechnicalGraphic />
          </div>
        </div>
      </section>

      {/* 2. Problem Services */}
      <section className="border-y border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold leading-tight text-brand-text sm:text-3xl">
              Milyen villanyszerelési munkára van szüksége?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-muted">
              Nem minden elektromos probléma jelent teljes felújítást. A kisebb szerelési
              feladatoktól a nagyobb kivitelezésekig egyeztetjük a szükséges munkát és annak műszaki
              tartalmát.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {problemServices.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-start justify-between gap-4 rounded-xl border border-brand-divider bg-brand-card p-5 transition-colors hover:border-brand-yellow/60 sm:p-6"
              >
                <div>
                  <h3 className="text-lg font-semibold leading-snug text-brand-text group-hover:text-brand-yellow">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.text}</p>
                </div>
                <ArrowRight
                  className="mt-1 h-5 w-5 shrink-0 text-brand-yellow transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Small Jobs & Larger Projects */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-brand-yellow">
              <Wrench className="h-4 w-4" aria-hidden />
              <span>Kisebb munkák és szerelések</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-brand-text sm:text-3xl">
              Kisebb villanyszerelési munkák
            </h2>
            <p className="mt-4 leading-relaxed text-brand-muted">
              Egy lámpa felszerelése vagy egy új konnektor kialakítása is megfelelő szakmai munkát
              igényel. Kisebb feladatokkal is fordulhat hozzánk.
            </p>
            <p className="mt-4 rounded-lg border border-brand-divider bg-brand-navy2 p-4 text-sm leading-relaxed text-brand-muted">
              A munka vállalhatósága és ára a meglévő hálózat állapotától, a hozzáférhetőségtől és
              a feladat részleteitől függ.
            </p>
            <div className="mt-6">
              <CtaButton href="/kapcsolat" ctaLocation="small_jobs">
                Kisebb munkára kérek ajánlatot
              </CtaButton>
            </div>
          </div>

          <div className="rounded-xl border border-brand-divider bg-brand-card p-6 sm:p-8 lg:col-span-7">
            <ul className="grid gap-3.5 sm:grid-cols-2">
              {smallJobsTasks.map((task) => (
                <li key={task} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
                  <span className="text-[15px] leading-relaxed text-brand-text">{task}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-brand-divider pt-14 lg:grid-cols-12 lg:items-start">
          <div className="order-2 rounded-xl border border-brand-divider bg-brand-navy2 p-6 sm:p-8 lg:order-1 lg:col-span-7">
            <ul className="grid gap-3.5 sm:grid-cols-2">
              {largerProjectsTasks.map((task) => (
                <li key={task} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
                  <span className="text-[15px] leading-relaxed text-brand-text">{task}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-brand-yellow">
              <ShieldCheck className="h-4 w-4" aria-hidden />
              <span>Felújítás és új építés</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-brand-text sm:text-3xl">
              Komplett villamos kivitelezés
            </h2>
            <p className="mt-4 leading-relaxed text-brand-muted">
              Lakásfelújítás, családi ház korszerűsítése vagy új építés? A teljes elektromos
              rendszer kialakítását és a szükséges szerelési feladatokat is vállaljuk a megbeszélt
              műszaki tartalom szerint.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CtaButton href="/kapcsolat" ctaLocation="larger_projects">
                Komplett munkára kérek ajánlatot
              </CtaButton>
              <CtaButton href="/uj-epitesu-ingatlanok" variant="secondary">
                Új építésű ingatlanok
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Work Process */}
      <section className="border-y border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-bold leading-tight text-brand-text sm:text-3xl">
            Hogyan zajlik a közös munka?
          </h2>
          <ol className="mt-8 divide-y divide-brand-divider rounded-xl border border-brand-divider bg-brand-card lg:grid lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {workProcessSteps.map((item) => (
              <li key={item.step} className="p-6">
                <span className="text-sm font-bold tracking-wider text-brand-yellow">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-brand-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Personal + 6. Pricing & Service Area */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-24">
        <div className="rounded-xl border border-brand-divider bg-brand-card p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold leading-tight text-brand-text sm:text-3xl">
                A munkát saját szakember végzi.
              </h2>
              <p className="mt-3 leading-relaxed text-brand-muted">
                A megkereséstől a kivitelezésig közvetlenül a munkát végző szakemberrel egyeztethet.
                Így a műszaki kérdések, a felmérés és a kivitelezés részletei közvetlenül
                megbeszélhetők.
              </p>
            </div>
            <div className="shrink-0">
              <CtaButton href="/rolunk" variant="secondary">
                Tudjon meg többet rólunk
              </CtaButton>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-brand-divider bg-brand-navy2 p-6 sm:p-8">
            <div>
              <h2 className="text-2xl font-bold leading-tight text-brand-text">
                Mennyibe kerül a villanyszerelés?
              </h2>
              <p className="mt-3 leading-relaxed text-brand-muted">
                Átlátható, előre meghatározott bruttó munkadíjakkal dolgozunk óradíj nélkül,
                tételesen feltüntetett anyagköltséggel. Székesfehérváron és 30 km-es körzetében
                külön kiszállási díj nincs.
              </p>
            </div>
            <div className="mt-6">
              <CtaButton href="/arak" variant="secondary">
                Bruttó árlista megtekintése
              </CtaButton>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-brand-divider bg-brand-navy2 p-6 sm:p-8">
            <div>
              <h2 className="text-2xl font-bold leading-tight text-brand-text">
                Villanyszerelés Székesfehérváron és 30 km-es körzetében
              </h2>
              <p className="mt-3 leading-relaxed text-brand-muted">
                Elsősorban Székesfehérváron és 30 km-es körzetében vállalunk lakossági
                villanyszerelési munkákat díjmentes kiszállással. Távolabbi Fejér vármegyei
                település esetén előre egyeztetjük a vállalhatóságot.
              </p>
            </div>
            <div className="mt-6">
              <CtaButton href="/szolgaltatasok" variant="secondary">
                Szolgáltatások áttekintése
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="border-t border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-bold leading-tight text-brand-text sm:text-3xl">
            Gyakori kérdések
          </h2>
          <Accordion type="single" collapsible className="mt-6">
            {faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="text-left text-base text-brand-text">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-brand-muted">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="border-t border-brand-divider bg-brand-navy">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-bold leading-tight text-brand-text sm:text-3xl">
            Villanyszerelőt keres Székesfehérváron?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brand-muted">
            Írja le röviden, milyen munkára van szüksége. Egyeztessünk a részletekről és a
            következő lépésekről.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <CtaButton href="/kapcsolat" ctaLocation="final_cta">
              Ajánlatot kérek
            </CtaButton>
            {siteConfig.phone && (
              <PhoneCta variant="secondary" ctaLocation="final_cta">
                <Phone className="h-4 w-4 text-brand-yellow" aria-hidden />
                Telefonálok
              </PhoneCta>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
