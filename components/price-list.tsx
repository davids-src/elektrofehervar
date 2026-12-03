import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  ApprovedPriceItem,
  PriceCategoryInfo,
  formatHungarianPrice,
} from '@/lib/pricing-data';

interface PriceListProps {
  categories: PriceCategoryInfo[];
  items: ApprovedPriceItem[];
}

function formatNumberWithSpaces(amount: number): string {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
}

function isStartingPrice(item: ApprovedPriceItem): boolean {
  return (
    item.type === 'fix_indulo' ||
    item.type === 'm2_indulo' ||
    item.type === 'fm_indulo'
  );
}

function renderPriceLabel(item: ApprovedPriceItem): string {
  if (item.price === null || item.type === 'egyedi_fix_ajanlat') {
    return item.display ?? 'Egyedi, helyszíni felmérés alapján készített ajánlat';
  }
  if (item.suffix && item.suffix !== 'Ft-tól') {
    return `${formatNumberWithSpaces(item.price)}\u00A0${item.suffix}`;
  }
  const base = formatHungarianPrice(item.price);
  return isStartingPrice(item) ? `${base}-tól` : base;
}

function renderPriceSublabel(item: ApprovedPriceItem): string {
  if (item.price === null || item.type === 'egyedi_fix_ajanlat') {
    return 'bruttó munkadíj • egyedi ajánlat • anyagköltség külön';
  }
  if (item.unit === 'munkadíj' || item.unit === 'együttes munkadíj') {
    return `bruttó ${item.unit} • anyagköltség külön`;
  }
  return `bruttó munkadíj / ${item.unit} • anyagköltség külön`;
}

export function PriceList({ categories, items }: PriceListProps) {
  const verifiedItems = items.filter((item) => item.approved);

  return (
    <div className="space-y-6">
      {categories.map((category) => {
        const categoryItems = verifiedItems.filter(
          (item) => item.categoryId === category.id
        );
        if (categoryItems.length === 0) return null;

        const categoryQuoteHref = `/kapcsolat?munka=${encodeURIComponent(
          category.defaultJobType
        )}`;

        return (
          <section
            key={category.id}
            id={category.id}
            className="overflow-hidden rounded-xl border border-brand-divider bg-brand-card"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-brand-divider bg-brand-navy2/60 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <h2 className="text-xl font-bold text-brand-text sm:text-2xl">
                  {category.title}
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-brand-muted">
                  {category.description}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-4">
                <Link
                  href={category.serviceHref}
                  className="text-xs font-semibold text-brand-muted underline-offset-4 hover:text-brand-yellow hover:underline"
                >
                  {category.serviceLabel}
                </Link>
                <Link
                  href={categoryQuoteHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-divider bg-brand-card px-3.5 py-2 text-xs font-semibold text-brand-yellow transition-colors hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-navy"
                >
                  Ajánlatot kérek
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>

            <ul className="divide-y divide-brand-divider/70">
              {categoryItems.map((item) => {
                const itemQuoteHref = `/kapcsolat?munka=${encodeURIComponent(
                  category.defaultJobType
                )}&tetel=${encodeURIComponent(item.name)}`;
                const isCustomOffer =
                  item.price === null || item.type === 'egyedi_fix_ajanlat';
                const starting = isStartingPrice(item);

                return (
                  <li
                    key={item.id}
                    className="flex flex-col gap-3 p-5 transition-colors hover:bg-brand-navy2/30 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-semibold leading-snug text-brand-text sm:text-base">
                          {item.name}
                        </h3>
                      </div>
                      {item.condition && (
                        <p className="mt-1 text-xs font-medium text-brand-yellow/90 sm:text-[13px]">
                          {item.condition}
                        </p>
                      )}
                      {item.note && (
                        <p className="mt-1 text-xs leading-relaxed text-brand-muted sm:text-[13px]">
                          {item.note}
                        </p>
                      )}
                      {starting && (
                        <p className="mt-1 text-xs leading-relaxed text-brand-muted sm:text-[13px]">
                          A végleges összeg a helyszíni adottságoktól, a hozzáféréstől és a műszaki
                          tartalomtól függ.
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 sm:shrink-0 sm:justify-end sm:gap-5">
                      <div className="sm:text-right">
                        <p
                          className={
                            isCustomOffer
                              ? 'max-w-xs text-sm font-bold leading-snug text-brand-yellow sm:text-base'
                              : 'text-lg font-bold tracking-tight text-brand-yellow sm:text-xl'
                          }
                        >
                          {renderPriceLabel(item)}
                        </p>
                        <p className="text-[11px] font-medium text-brand-muted">
                          {renderPriceSublabel(item)}
                        </p>
                      </div>

                      <Link
                        href={itemQuoteHref}
                        aria-label={`Ajánlatkérés: ${item.name}`}
                        className="inline-flex items-center gap-1 rounded-md border border-brand-divider bg-brand-navy px-3 py-1.5 text-xs font-semibold text-brand-text transition-colors hover:border-brand-yellow hover:text-brand-yellow"
                      >
                        Kiválasztom
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
