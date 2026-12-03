import { Breadcrumb } from '@/components/breadcrumb';
import { CtaButton } from '@/components/cta-button';
import { CtaSection } from '@/components/cta-section';
import { PriceList } from '@/components/price-list';
import { approvedPriceItems, priceCategories } from '@/lib/pricing-data';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Villanyszerelés árak Székesfehérváron',
  description:
    'Hogyan alakulnak a villanyszerelési árak Székesfehérváron? Munkadíj és anyagköltség, helyszíni felmérés és tételes ajánlatadás az Elektro Fehérvárnál.',
  path: '/arak',
});

const pricingRules = [
  {
    title: 'Kiszállási és felmérési feltételek',
    text: 'A kiszállás és az esetleges helyszíni felmérés feltételeit minden esetben előre, a telefonos vagy online egyeztetés során tisztázzuk a munka jellege és a település alapján, mielőtt időpontot rögzítenénk.',
  },
  {
    title: 'Munkadíj és anyagköltség elkülönítése',
    text: 'Az ajánlatban egyértelműen elkülönítjük a munkadíjat és a felhasználandó villanyszerelési anyagok, szerelvények vagy védelmi eszközök költségét – így akkor is átlátható az elszámolás, ha bizonyos szerelvényeket az ügyfél biztosít.',
  },
  {
    title: 'Mikor szükséges helyszíni felmérés?',
    text: 'Kisebb szerelési feladatoknál (például egy lámpa felszerelése vagy néhány konnektor cseréje) gyakran elegendő a telefonos egyeztetés és néhány fénykép. Hálózatfelújítás, elosztócsere, új építés vagy összetett hiba esetén helyszíni felmérés szükséges a pontos árajánlathoz.',
  },
  {
    title: 'Hogyan történik a tételes ajánlatadás?',
    text: 'A feladat egyeztetése vagy a helyszíni felmérés után az elvégzendő munkafolyamatokat, a műszaki tartalmat és az anyagigényt tételesen összefoglaló ajánlatot adunk, amely a kivitelezés előtt közösen áttekinthető.',
  },
  {
    title: 'Mikor módosulhat az ajánlat?',
    text: 'Az elfogadott ajánlat csak akkor módosulhat, ha a munkavégzés során a falban vagy a meglévő hálózatban előre nem látható műszaki hiba derül ki, illetve ha az ügyfél időközben további kiállásokat vagy plusz munkát kér. Minden változtatást előzetes egyeztetéssel rögzítünk.',
  },
  {
    title: 'Fizetési feltételek',
    text: 'A fizetés módját és ütemezését (nagyobb kivitelezéseknél az esetleges szakaszos elszámolást) minden esetben a munka megkezdése előtt, az ajánlatban egyeztetjük, szabályszerű számlázás mellett.',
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
            Villanyszerelés árak Székesfehérváron
          </h1>
          <p className="mt-5 max-w-3xl leading-relaxed text-brand-muted">
            A villanyszerelési munkák ára a feladat jellegétől, mennyiségétől, a meglévő hálózat
            állapotától és az anyagigénytől függ. A pontos költséget a részletek egyeztetése,
            szükség esetén felmérés után határozzuk meg.
          </p>
          <div className="mt-8">
            <CtaButton
              href="/kapcsolat"
              trackEventName="pricing_page_cta_click"
              ctaLocation="pricing_hero"
            >
              Saját munkámra kérek ajánlatot
            </CtaButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <PriceList categories={priceCategories} items={approvedPriceItems} />
      </section>

      <section className="border-t border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">
            Árképzési és ajánlatadási tudnivalók
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {pricingRules.map((rule) => (
              <div
                key={rule.title}
                className="rounded-xl border border-brand-divider bg-brand-card p-6"
              >
                <h3 className="text-lg font-semibold text-brand-text">{rule.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-brand-muted">{rule.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Szeretné tudni, mennyibe kerül az Ön feladata?"
        text="Írja le röviden a munkát az ajánlatkérő űrlapon – akár fényképpel együtt –, és egyeztessük a várható költségeket."
        buttonLabel="Saját munkámra kérek ajánlatot"
        trackEventName="pricing_page_cta_click"
        ctaLocation="pricing_bottom"
      />
    </>
  );
}
