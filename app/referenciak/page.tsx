import { Breadcrumb } from '@/components/breadcrumb';
import { CtaSection } from '@/components/cta-section';
import { ReferencesGrid } from '@/components/references-grid';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { getPublishedReferences } from '@/lib/supabase-server';

export const revalidate = 60;

export const metadata = createPageMetadata({
  title: 'Villanyszerelési referenciák Székesfehérvár – Elektro Fehérvár',
  description:
    'Tekintse meg az Elektro Fehérvár korábbi lakossági és vállalati villanyszerelési munkáit, hálózatfelújítási és elosztószekrény-kialakítási referenciáit.',
  path: '/referenciak',
});

export default async function ReferencesPage() {
  const projects = await getPublishedReferences();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Főoldal', path: '/' },
          { name: 'Referenciák', path: '/referenciak' },
        ])}
      />

      <section className="bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[
              { name: 'Főoldal', path: '/' },
              { name: 'Referenciák', path: '/referenciak' },
            ]}
          />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Villanyszerelési referenciáink
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
            Ismerje meg korábbi villanyszerelési és elektromos kivitelezési munkáinkat.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <ReferencesGrid projects={projects} />
      </section>

      <CtaSection
        title="Hasonló elektromos munkára van szüksége?"
        text="Írja meg az elképzeléseit, és kérjen átlátható ajánlatot székesfehérvári vagy Fejér vármegyei ingatlanához."
      />
    </>
  );
}
