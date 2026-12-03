import Link from 'next/link';
import { ArrowRight, Info } from 'lucide-react';
import { ApprovedPriceItem, PriceCategoryInfo } from '@/lib/pricing-data';
import { CtaButton } from './cta-button';

interface PriceListProps {
  categories: PriceCategoryInfo[];
  items: ApprovedPriceItem[];
}

export function PriceList({ categories, items }: PriceListProps) {
  const verifiedItems = items.filter((item) => item.approved);
  const hasApprovedList = verifiedItems.length > 0;

  return (
    <div className="space-y-8">
      {!hasApprovedList && (
        <div className="flex items-start gap-3.5 rounded-xl border border-brand-yellow/50 bg-brand-card p-5 sm:p-6">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
          <div className="space-y-2 text-[15px] leading-relaxed text-brand-muted">
            <p className="font-semibold text-brand-text">
              Egyedi, a feladat műszaki tartalmához igazított árazás
            </p>
            <p>
              Nem használunk előre kitalált vagy félrevezető irányárakat: minden munkára a konkrét
              feladat, a meglévő hálózat állapota és az anyagigény ismeretében adunk átlátható
              ajánlatot. Kisebb szereléseknél előzetes egyeztetés alapján, nagyobb munkáknál
              helyszíni felmérés után készítjük el a tételes árajánlatot.
            </p>
          </div>
        </div>
      )}

      {hasApprovedList && (
        <p className="text-sm text-brand-muted">
          A feltüntetett tételek tájékoztató jellegűek; a végleges árat minden esetben a
          feladat egyeztetése vagy helyszíni felmérés után adott írásos ajánlat tartalmazza.
        </p>
      )}

      <div className="divide-y divide-brand-divider rounded-xl border border-brand-divider bg-brand-card">
        {categories.map((category) => {
          const categoryItems = verifiedItems.filter((item) => item.categoryId === category.id);

          return (
            <section key={category.id} className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h2 className="text-xl font-bold text-brand-text sm:text-2xl">
                    {category.title}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-brand-muted">
                    {category.description}
                  </p>
                </div>
                <Link
                  href={category.serviceHref}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-yellow hover:text-brand-yellow-hover"
                >
                  {category.serviceLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>

              {categoryItems.length > 0 ? (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-brand-divider text-xs text-brand-muted">
                        <th className="py-2.5 pr-4 font-semibold">Munkafolyamat</th>
                        <th className="px-4 py-2.5 font-semibold">Tartalom</th>
                        <th className="px-4 py-2.5 font-semibold">Adózás</th>
                        <th className="py-2.5 pl-4 text-right font-semibold">Tájékoztató ár</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-divider/70">
                      {categoryItems.map((item) => (
                        <tr key={item.id}>
                          <td className="py-3 pr-4 font-medium text-brand-text">
                            {item.name}
                            {item.note && (
                              <span className="mt-0.5 block text-xs font-normal text-brand-muted">
                                {item.note}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-brand-muted">
                            {item.includesMaterial === 'anyaggal' ? 'Anyaggal együtt' : 'Munkadíj'}
                          </td>
                          <td className="px-4 py-3 text-brand-muted">
                            {item.vatType === 'brutto' ? 'Bruttó' : 'Nettó'}
                          </td>
                          <td className="py-3 pl-4 text-right font-semibold text-brand-yellow">
                            {item.priceText} / {item.unit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="mt-5 rounded-lg border border-brand-divider bg-brand-navy2 p-4 sm:p-5">
                  <p className="text-xs font-semibold tracking-wide text-brand-yellow">
                    Mitől függ az ár ebben a kategóriában?
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-brand-muted">
                    {category.factors.map((factor) => (
                      <li key={factor} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="flex justify-start pt-2">
        <CtaButton
          href="/kapcsolat"
          trackEventName="pricing_page_cta_click"
          ctaLocation="price_list_bottom"
        >
          Saját munkámra kérek ajánlatot
        </CtaButton>
      </div>
    </div>
  );
}
