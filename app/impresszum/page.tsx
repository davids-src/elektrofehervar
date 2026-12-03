import { Breadcrumb } from '@/components/breadcrumb';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Impresszum',
  description:
    'Az Elektro Fehérvár (elektrofehervar.hu) impresszuma és szolgáltatói adatai.',
  path: '/impresszum',
});

export default function ImpressumPage() {
  const providerDisplay =
    siteConfig.legal.companyName && siteConfig.legal.companyName !== siteConfig.name
      ? `${siteConfig.legal.companyName} (${siteConfig.name})`
      : siteConfig.legal.companyName || siteConfig.name;

  const rows: Array<{ label: string; value: string }> = [
    { label: 'Szolgáltató neve', value: providerDisplay },
    {
      label: 'Működési terület',
      value: `${siteConfig.addressLocality} és 30 km-es körzete (${siteConfig.addressRegion})`,
    },
    ...(siteConfig.legal.address ? [{ label: 'Székhely', value: siteConfig.legal.address }] : []),
    ...(siteConfig.legal.taxId ? [{ label: 'Adószám', value: siteConfig.legal.taxId }] : []),
    ...(siteConfig.legal.registrationNumber
      ? [{ label: 'Nyilvántartási szám', value: siteConfig.legal.registrationNumber }]
      : []),
    ...(siteConfig.phone ? [{ label: 'Telefonszám', value: siteConfig.phone }] : []),
    ...(siteConfig.email ? [{ label: 'E-mail cím', value: siteConfig.email }] : []),
    { label: 'Weboldal', value: siteConfig.url },
    ...(siteConfig.legal.hostingProvider
      ? [{ label: 'Tárhelyszolgáltató', value: siteConfig.legal.hostingProvider }]
      : []),
    ...(siteConfig.legal.hostingAddress
      ? [{ label: 'Tárhelyszolgáltató székhelye', value: siteConfig.legal.hostingAddress }]
      : []),
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Főoldal', path: '/' },
          { name: 'Impresszum', path: '/impresszum' },
        ])}
      />

      <section className="bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[
              { name: 'Főoldal', path: '/' },
              { name: 'Impresszum', path: '/impresszum' },
            ]}
          />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-brand-text sm:text-4xl lg:text-[42px]">
            Impresszum
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
            A {siteConfig.domain} weboldal üzemeltetői és szolgáltatói adatai.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="rounded-xl border border-brand-divider bg-brand-card p-6 sm:p-10">
          <h2 className="text-xl font-semibold text-brand-yellow">Szolgáltató adatai</h2>
          <dl className="mt-6 divide-y divide-brand-divider">
            {rows.map((row) => (
              <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="text-sm font-medium text-brand-muted">{row.label}</dt>
                <dd className="text-[15px] font-medium text-brand-text sm:col-span-2">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
