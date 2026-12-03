import Link from 'next/link';
import { CheckCircle2, MapPin, Package, Phone, ShieldCheck } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Breadcrumb } from '@/components/breadcrumb';
import { CtaButton, PhoneCta } from '@/components/cta-button';
import { CtaSection } from '@/components/cta-section';
import { PriceList } from '@/components/price-list';
import {
  approvedPriceItems,
  priceCategories,
  pricingConditions,
  pricingPolicy,
} from '@/lib/pricing-data';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Villanyszerelési árak Székesfehérvár – Bruttó munkadíjak',
  description:
    'Átlátható lakossági, bruttó villanyszerelési árak Székesfehérváron és környékén: elektromos hibakeresés, szerelvényezés, elosztócsere és lakás újravezetékezés – feladatalapú munkadíjak, külön fizetendő anyagköltséggel.',
  path: '/arak',
});

const pricingSteps = [
  {
    step: '01',
    title: 'Feladat egyeztetése',
    text: 'Telefonon vagy az online űrlapon megadja, milyen munkára van szükség; egyszerűbb munkáknál fénykép alapján is egyeztetünk.',
  },
  {
    step: '02',
    title: 'Feladatalapú díjazás vagy felmérés',
    text: 'Az árlistában szereplő tételek önállóan is a megadott áron érhetők el; nagyobb vagy egyedi munkáknál helyszíni felmérés után írásos ajánlat készül.',
  },
  {
    step: '03',
    title: 'Elkülönített anyagköltség',
    text: 'Az anyagköltség, a szerelvények és az egyéb felhasznált termékek minden esetben külön, tételesen szerepelnek.',
  },
  {
    step: '04',
    title: 'Kivitelezés jóváhagyással',
    text: 'Többletmunkát minden esetben csak előzetes egyeztetés és az Ön jóváhagyása után végzünk el.',
  },
];

const pricingFaqs = [
  {
    q: 'A feltüntetett árak lakossági bruttó árak?',
    a: 'Igen. Minden feltüntetett összeg lakossági, bruttó forintár, amely már tartalmazza a 27%-os ÁFÁ-t.',
  },
  {
    q: 'Az anyagköltség benne van a munkadíjban?',
    a: 'Nem. A táblázatokban és tételeknél szereplő összegek munkadíjak. Az anyagköltség, a szerelvények és az egyéb felhasznált termékek minden esetben külön fizetendők.',
  },
  {
    q: 'Hogyan történik a díjazás?',
    a: 'Feladatalapú munkadíjjal dolgozunk, így az egyes szolgáltatások önállóan is a táblázatban megadott bruttó áron érhetők el.',
  },
  {
    q: 'Mikor díjmentes a kiszállás?',
    a: 'Székesfehérváron és a város 30 km-es körzetében a kiszállás díjmentes (0 Ft).',
  },
  {
    q: 'Mit jelent a „Ft-tól” jelölés, és mi történik többletmunka esetén?',
    a: 'A „Ft-tól” áraknál a végleges összeg a helyszíni adottságoktól, a hozzáféréstől és a műszaki tartalomtól függ. Többletmunkát minden esetben csak előzetes egyeztetés és ügyfél-jóváhagyás után végzünk el.',
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Főoldal', path: '/' },
          { name: 'Árak', path: '/arak' },
        ])}
      />

      <section className="bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[
              { name: 'Főoldal', path: '/' },
              { name: 'Árak', path: '/arak' },
            ]}
          />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-brand-text sm:text-4xl lg:text-[42px]">
            Villanyszerelési árak Székesfehérváron – bruttó munkadíjak
          </h1>
          <p className="mt-5 max-w-3xl leading-relaxed text-brand-muted">
            Villanyszerelő Székesfehérvár és környéke területén átlátható, feladatalapú
            munkadíjakkal. A feltüntetett árak lakossági, bruttó forintárak; az anyagköltség,
            szerelvények és egyéb felhasznált termékek minden esetben külön fizetendők. Az egyes
            szolgáltatások önállóan is a megadott áron érhetők el.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CtaButton
              href="/kapcsolat"
              trackEventName="pricing_page_cta_click"
              ctaLocation="pricing_hero"
            >
              Ajánlatot kérek
            </CtaButton>
            {siteConfig.phone && (
              <PhoneCta variant="secondary" ctaLocation="pricing_hero">
                <Phone className="h-4 w-4 text-brand-yellow" aria-hidden />
                Telefonálok
              </PhoneCta>
            )}
          </div>
        </div>
      </section>

      {/* Kiemelt alapfeltételek */}
      <section className="border-b border-brand-divider bg-brand-navy">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="rounded-xl border border-brand-divider bg-brand-card p-5">
            <p className="text-xs font-semibold tracking-wide text-brand-muted">Árazás típusa</p>
            <p className="mt-1.5 text-2xl font-bold text-brand-yellow">
              {pricingPolicy.pricingType}
            </p>
            <p className="mt-1 text-xs text-brand-muted">Önálló tételek, külön alapdíj nélkül</p>
          </div>

          <div className="rounded-xl border border-brand-divider bg-brand-card p-5">
            <p className="text-xs font-semibold tracking-wide text-brand-muted">
              Kiszállás ({pricingPolicy.serviceRadiusKm} km-en belül)
            </p>
            <p className="mt-1.5 text-2xl font-bold text-brand-yellow">Díjmentes (0&nbsp;Ft)</p>
            <p className="mt-1 text-xs text-brand-muted">
              {pricingPolicy.serviceArea}
            </p>
          </div>

          <div className="rounded-xl border border-brand-divider bg-brand-card p-5">
            <p className="text-xs font-semibold tracking-wide text-brand-muted">Lakossági árak</p>
            <p className="mt-1.5 text-2xl font-bold text-brand-text">Bruttó árak</p>
            <p className="mt-1 text-xs text-brand-muted">{pricingPolicy.vatLabel}</p>
          </div>

          <div className="rounded-xl border border-brand-divider bg-brand-card p-5">
            <p className="text-xs font-semibold tracking-wide text-brand-muted">Anyagköltség</p>
            <p className="mt-1.5 text-2xl font-bold text-brand-text">
              {pricingPolicy.materialCost}
            </p>
            <p className="mt-1 text-xs text-brand-muted">Szerelvények és anyagok külön tétel</p>
          </div>
        </div>
      </section>

      {/* Kategóriánkénti árlista */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">
              Munkadíj-táblázat kategóriánként
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-brand-muted">
              Válassza ki a keresett munkát – a „Kiválasztom” gombra kattintva az ajánlatkérő űrlap
              automatikusan előtölti a megfelelő munkatípust.
            </p>
          </div>
          <nav aria-label="Árkategória ugrópontok" className="flex flex-wrap gap-2">
            {priceCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="rounded-md border border-brand-divider bg-brand-navy2 px-2.5 py-1 text-xs font-medium text-brand-muted transition-colors hover:border-brand-yellow hover:text-brand-yellow"
              >
                {cat.title}
              </a>
            ))}
          </nav>
        </div>

        <div className="mb-6 rounded-xl border border-brand-yellow/30 bg-brand-navy2 p-4 text-sm leading-relaxed text-brand-muted sm:p-5">
          <strong className="text-brand-text">Anyagköltség és munkadíj:</strong> A táblázatban
          szereplő összegek lakossági, bruttó munkadíjak. Az anyagköltség, a szerelvények és az
          egyéb felhasznált termékek minden esetben külön fizetendők. Az egyes szolgáltatások
          önállóan is a megadott áron érhetők el.
        </div>

        <PriceList categories={priceCategories} items={approvedPriceItems} />

        <div className="mt-6 rounded-xl border border-brand-yellow/30 bg-brand-navy2 p-4 text-sm leading-relaxed text-brand-muted sm:p-5">
          <strong className="text-brand-text">Tájékoztatás az árlista végén:</strong> Az
          anyagköltség, a szerelvények és az egyéb felhasznált termékek minden esetben külön
          fizetendők. A „Ft-tól” áraknál a végleges összeg a helyszíni adottságoktól, a
          hozzáféréstől és a műszaki tartalomtól függ. Többletmunkát minden esetben csak előzetes
          egyeztetés és ügyfél-jóváhagyás után végzünk el.
        </div>
      </section>

      {/* Anyag és munkadíj különválasztása + Árképzési feltételek */}
      <section className="border-y border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-brand-divider bg-brand-card p-6">
                <div className="flex items-center gap-2.5 text-brand-yellow">
                  <Package className="h-5 w-5" aria-hidden />
                  <h2 className="text-xl font-bold text-brand-text">
                    Munkadíj és anyagköltség külön
                  </h2>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
                  A feltüntetett összegek kizárólag a szakszerű kivitelezés bruttó munkadíját
                  tartalmazzák. A szükséges vezetékek, szerelvények, kismegszakítók és egyéb
                  anyagok minden esetben külön, tételesen szerepelnek az ajánlatban és a számlán.
                </p>
              </div>

              <div className="rounded-xl border border-brand-divider bg-brand-card p-6">
                <div className="flex items-center gap-2.5 text-brand-yellow">
                  <MapPin className="h-5 w-5" aria-hidden />
                  <h2 className="text-xl font-bold text-brand-text">
                    30 km-es díjmentes kiszállási körzet
                  </h2>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
                  Székesfehérváron és a város 30 km-es vonzáskörzetében külön kiszállási díjat
                  nem számolunk fel. Távolabbi Fejér vármegyei település esetén a kiszállás
                  lehetőségét előre egyeztetjük.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-brand-divider bg-brand-card p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5 text-brand-yellow">
                <ShieldCheck className="h-5 w-5" aria-hidden />
                <h2 className="text-2xl font-bold text-brand-text">Árképzési feltételek</h2>
              </div>
              <ul className="mt-5 space-y-3">
                {pricingConditions.map((condition) => (
                  <li key={condition} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow"
                      aria-hidden
                    />
                    <span className="text-[15px] leading-relaxed text-brand-muted">
                      {condition}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-brand-divider pt-4 text-xs text-brand-muted">
                A szerződéses és vállalási feltételek részleteit az{' '}
                <Link href="/aszf" className="text-brand-yellow underline hover:text-brand-yellow-hover">
                  Általános Szerződési Feltételek (ÁSZF)
                </Link>{' '}
                tartalmazzák.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fix ajánlatadás menete */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">
          Fix ajánlatadás menete
        </h2>
        <ol className="mt-8 divide-y divide-brand-divider rounded-xl border border-brand-divider bg-brand-card lg:grid lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {pricingSteps.map((item) => (
            <li key={item.step} className="p-6">
              <span className="text-sm font-bold tracking-wider text-brand-yellow">{item.step}</span>
              <h3 className="mt-2 text-lg font-semibold text-brand-text">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Gyakori kérdések */}
      <section className="border-t border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">
            Gyakori kérdések az árakról
          </h2>
          <Accordion type="single" collapsible className="mt-6">
            {pricingFaqs.map((item) => (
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

      <CtaSection
        title="Saját munkájára kérne fix árajánlatot?"
        text="Írja le röviden, milyen villanyszerelési munkára van szüksége – fényképet is csatolhat, és előre egyeztetjük a várható költségeket."
        buttonLabel="Saját munkámra kérek ajánlatot"
        trackEventName="pricing_page_cta_click"
        ctaLocation="pricing_bottom"
      />
    </>
  );
}
