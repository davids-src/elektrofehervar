import Link from 'next/link';
import { AlertTriangle, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Breadcrumb } from './breadcrumb';
import { CtaButton, PhoneCta } from './cta-button';
import { CtaSection } from './cta-section';
import { siteConfig } from '@/lib/site-config';

export interface ServicePageData {
  slug: string;
  h1: string;
  intro: string;
  ctaLabel: string;
  taskItems: string[];
  detailsHeading?: string;
  detailsText: string;
  audience: { title: string; text: string }[];
  workflow: { title: string; text: string }[];
  localRelevance: string;
  safetyNotice?: string;
  relatedServices: { title: string; href: string }[];
  faq: { question: string; answer: string }[];
  ctaSection: {
    title: string;
    text: string;
  };
}

export function ServicePageContent({ data }: { data: ServicePageData }) {
  return (
    <>
      <section className="bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[
              { name: 'Főoldal', path: '/' },
              { name: 'Szolgáltatások', path: '/szolgaltatasok' },
              { name: data.h1, path: `/${data.slug}` },
            ]}
          />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-brand-text sm:text-4xl lg:text-[42px]">
            {data.h1}
          </h1>
          <p className="mt-5 max-w-3xl leading-relaxed text-brand-muted">{data.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CtaButton
              href="/kapcsolat"
              trackEventName="service_page_cta_click"
              ctaLocation={`${data.slug}_hero`}
            >
              {data.ctaLabel}
            </CtaButton>
            {siteConfig.phone && (
              <PhoneCta variant="secondary" ctaLocation={`${data.slug}_hero`}>
                <Phone className="h-4 w-4 text-brand-yellow" aria-hidden />
                Telefonálok
              </PhoneCta>
            )}
          </div>
        </div>
      </section>

      {data.safetyNotice && (
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <div
            role="alert"
            className="flex items-start gap-3.5 rounded-xl border border-brand-yellow/60 bg-brand-card p-5 sm:p-6"
          >
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-brand-yellow" aria-hidden />
            <div>
              <h2 className="text-base font-semibold text-brand-text">Biztonsági figyelmeztetés</h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-brand-muted">
                {data.safetyNotice}
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">
              Milyen feladatokban segítünk?
            </h2>
            <ul className="mt-6 space-y-3.5 rounded-xl border border-brand-divider bg-brand-card p-6">
              {data.taskItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
                  <span className="leading-relaxed text-brand-text">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-brand-divider bg-brand-navy2 p-6">
              <h3 className="text-lg font-semibold text-brand-text">
                {data.detailsHeading ?? 'Műszaki megközelítés'}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-brand-muted">
                {data.detailsText}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">
              Mikor érdemes minket keresni?
            </h2>
            <div className="mt-6 divide-y divide-brand-divider rounded-xl border border-brand-divider bg-brand-card">
              {data.audience.map((item) => (
                <div key={item.title} className="p-6">
                  <h3 className="text-lg font-semibold text-brand-text">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">Egyeztetés és kivitelezés</h2>
          <ol className="mt-8 divide-y divide-brand-divider rounded-xl border border-brand-divider bg-brand-card lg:grid lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {data.workflow.map((item, index) => (
              <li key={item.title} className="p-6">
                <span className="text-sm font-bold tracking-wider text-brand-yellow">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-brand-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-brand-divider bg-brand-card p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-bold text-brand-text">
              Székesfehérvár és Fejér vármegye
            </h2>
            <p className="mt-4 leading-relaxed text-brand-muted">{data.localRelevance}</p>
            <div className="mt-6">
              <Link
                href="/arak"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-yellow hover:text-brand-yellow-hover"
              >
                Tájékoztató árak és ajánlatadási tudnivalók
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-brand-divider bg-brand-navy2 p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-xl font-bold text-brand-text">Kapcsolódó szolgáltatások</h2>
            <ul className="mt-4 space-y-2.5">
              {data.relatedServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between rounded-lg border border-brand-divider bg-brand-card px-4 py-3 transition-colors hover:border-brand-yellow/60"
                  >
                    <span className="text-sm font-semibold text-brand-text group-hover:text-brand-yellow">
                      {item.title}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-brand-yellow transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <h2 className="text-2xl font-bold text-brand-text sm:text-3xl">Gyakori kérdések</h2>
          <Accordion type="single" collapsible className="mt-6">
            {data.faq.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger className="text-left text-base text-brand-text">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-brand-muted">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaSection
        title={data.ctaSection.title}
        text={data.ctaSection.text}
        buttonLabel={data.ctaLabel}
        trackEventName="service_page_cta_click"
        ctaLocation={`${data.slug}_bottom`}
      />
    </>
  );
}
