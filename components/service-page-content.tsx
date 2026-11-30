import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Breadcrumb } from './breadcrumb';
import { CtaButton } from './cta-button';
import { CtaSection } from './cta-section';

export interface ServicePageData {
  slug: string;
  h1: string;
  intro: string;
  ctaLabel: string;
  taskItems: string[];
  audience: { title: string; text: string }[];
  workflow: { title: string; text: string }[];
  localRelevance: string;
  relatedServices: { title: string; href: string }[];
  faq: { question: string; answer: string }[];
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
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {data.h1}
          </h1>
          <p className="mt-5 max-w-3xl leading-relaxed text-brand-muted">{data.intro}</p>
          <div className="mt-8">
            <CtaButton href="/kapcsolat">{data.ctaLabel}</CtaButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Elvégezhető feladatok</h2>
            <ul className="mt-6 space-y-3.5">
              {data.taskItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
                  <span className="leading-relaxed text-brand-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Milyen ügyfeleknek ajánlott?</h2>
            <div className="mt-6 space-y-4">
              {data.audience.map((item) => (
                <div key={item.title} className="rounded-lg border border-brand-divider bg-brand-card p-5">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Munkafolyamat</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.workflow.map((item, index) => (
              <div key={item.title} className="rounded-lg border border-brand-divider bg-brand-card p-6">
                <span className="text-2xl font-bold text-brand-yellow">{index + 1}</span>
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-brand-divider bg-brand-card p-6 sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Helyi relevancia</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-brand-muted">{data.localRelevance}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold sm:text-3xl">Kapcsolódó szolgáltatások</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {data.relatedServices.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-lg border border-brand-divider bg-brand-card p-5 transition-colors hover:border-brand-yellow/50"
            >
              <span className="font-semibold transition-colors group-hover:text-brand-yellow">
                {item.title}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-brand-divider bg-brand-navy2">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Gyakori kérdések</h2>
          <Accordion type="single" collapsible className="mt-6">
            {data.faq.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger className="text-left text-base">{item.question}</AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-brand-muted">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaSection title={data.h1} text={data.intro} buttonLabel={data.ctaLabel} />
    </>
  );
}
