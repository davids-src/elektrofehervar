import Link from 'next/link';
import { Breadcrumb } from '@/components/breadcrumb';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Általános Szerződési Feltételek (ÁSZF)',
  description:
    'Az Elektro Fehérvár (elektrofehervar.hu) Általános Szerződési Feltételei lakossági és vállalati villanyszerelési munkák megrendeléséhez.',
  path: '/aszf',
});

export default function TermsPage() {
  const providerName = siteConfig.legal.companyName || siteConfig.name;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Főoldal', path: '/' },
          { name: 'ÁSZF', path: '/aszf' },
        ])}
      />

      <section className="bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[
              { name: 'Főoldal', path: '/' },
              { name: 'ÁSZF', path: '/aszf' },
            ]}
          />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-brand-text sm:text-4xl lg:text-[42px]">
            Általános Szerződési Feltételek (ÁSZF)
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
            A {siteConfig.domain} weboldalon keresztül kezdeményezett villanyszerelési
            ajánlatkérésekre, felmérésekre és kivitelezési megbízásokra vonatkozó általános
            szerződési feltételek.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="space-y-8 rounded-xl border border-brand-divider bg-brand-card p-6 sm:p-10">
          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">1. Szolgáltató adatai</h2>
            <dl className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-brand-muted">
              <div>
                <dt className="inline font-medium text-brand-text">Szolgáltató: </dt>
                <dd className="inline">
                  {providerName} ({siteConfig.name})
                </dd>
              </div>
              {siteConfig.legal.address && (
                <div>
                  <dt className="inline font-medium text-brand-text">Székhely: </dt>
                  <dd className="inline">{siteConfig.legal.address}</dd>
                </div>
              )}
              {siteConfig.legal.taxId && (
                <div>
                  <dt className="inline font-medium text-brand-text">Adószám: </dt>
                  <dd className="inline">{siteConfig.legal.taxId}</dd>
                </div>
              )}
              {siteConfig.legal.registrationNumber && (
                <div>
                  <dt className="inline font-medium text-brand-text">Nyilvántartási szám: </dt>
                  <dd className="inline">{siteConfig.legal.registrationNumber}</dd>
                </div>
              )}
              <div>
                <dt className="inline font-medium text-brand-text">Működési terület: </dt>
                <dd className="inline">
                  {siteConfig.addressLocality} és 30 km-es körzete ({siteConfig.addressRegion})
                </dd>
              </div>
              {siteConfig.phone && (
                <div>
                  <dt className="inline font-medium text-brand-text">Telefon: </dt>
                  <dd className="inline">{siteConfig.phone}</dd>
                </div>
              )}
              {siteConfig.email && (
                <div>
                  <dt className="inline font-medium text-brand-text">E-mail: </dt>
                  <dd className="inline">{siteConfig.email}</dd>
                </div>
              )}
              <div>
                <dt className="inline font-medium text-brand-text">Weboldal: </dt>
                <dd className="inline">{siteConfig.url}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              2. Az ÁSZF hatálya és a szolgáltatás tárgya
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Jelen ÁSZF a Szolgáltató és a Megrendelő (fogyasztó vagy vállalkozás) között
              villanyszerelési, hibakeresési, elosztószekrény-kialakítási, hálózatfelújítási és
              új építésű ingatlanok villamos kivitelezésére irányuló vállalkozási jogviszonyokra
              terjed ki. A Szolgáltató a munkálatokat saját szakember bevonásával végzi.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              3. Ajánlatkérés, felmérés és a szerződés létrejötte
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              A weboldalon található{' '}
              <Link href="/kapcsolat" className="text-brand-yellow underline">
                ajánlatkérő űrlap
              </Link>{' '}
              elküldése vagy a telefonos megkeresés nem minősül automatikus megrendelésnek. A
              Szolgáltató az egyeztetést, illetve nagyobb vagy összetett feladatoknál a helyszíni
              felmérést követően ad konkrét, írásos vagy egyértelműen visszaigazolt fix ajánlatot.
              A szerződés az ajánlat Megrendelő általi elfogadásával és a kivitelezési időpont
              egyeztetésével jön létre.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              4. Díjazás, bruttó árak, anyagköltség és pótmunka
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-brand-muted">
              <li>
                A{' '}
                <Link href="/arak" className="text-brand-yellow underline">
                  weboldalon közzétett árak
                </Link>{' '}
                bruttó árak, amelyek tartalmazzák a 27%-os ÁFÁ-t.
              </li>
              <li>
                A feltüntetett összegek munkadíjak; a felhasznált anyagok, szerelvények és védelmi
                eszközök költsége minden esetben külön, tételesen fizetendő.
              </li>
              <li>
                A Szolgáltató feladatalapú munkadíjjal dolgozik: a díjazás fix munkadíj, darabár,
                m²-ár, folyóméterár vagy előre elfogadott projektár alapján történik. Az egyes
                szolgáltatások önállóan is a weboldalon feltüntetett áron érhetők el.
              </li>
              <li>
                Székesfehérváron és a város 30 km-es körzetében a kiszállás díjmentes.
              </li>
              <li>
                A fix árak a leírt műszaki tartalomra és normál hozzáférhetőségre érvényesek; a
                faljavítás, vakolás, festés, különleges rögzítés, nagy magasság és rendkívüli
                vésési munka nem része az alapárnak.
              </li>
              <li>
                Amennyiben a helyszínen előre nem látható műszaki probléma merül fel, a munka
                folytatása előtt új, fix ajánlat egyeztetése és elfogadása szükséges.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              5. Teljesítés, átadás, szavatosság és jótállás
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              A Szolgáltató a kivitelezést az elfogadott műszaki tartalom szerint, a vonatkozó
              magyar szabványok figyelembevételével végzi el, majd az elvégzett munkát átadja a
              Megrendelőnek. Hibás teljesítés esetén a Polgári Törvénykönyv (2013. évi V. törvény)
              kellékszavatossági és termékszavatossági rendelkezései, valamint fogyasztói szerződés
              esetén a hatályos jogszabályi jótállási szabályok irányadók.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              6. Fizetési feltételek és számlázás
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              A fizetési mód és határidő – nagyobb kivitelezéseknél az esetleges szakaszos
              elszámolás – minden esetben a munka megkezdése előtt, az elfogadott ajánlatban kerül
              rögzítésre. A Szolgáltató minden teljesítésről szabályszerű számlát állít ki.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              7. Adatkezelés és panaszkezelés
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              A személyes adatok kezelésének részletes szabályait az{' '}
              <Link href="/adatkezeles" className="text-brand-yellow underline">
                Adatkezelési tájékoztató
              </Link>{' '}
              tartalmazza. Esetleges kifogás vagy panasz esetén a Megrendelő a Szolgáltató
              elérhetőségein kezdeményezhet egyeztetést; fogyasztói jogvita esetén a Fejér
              Vármegyei Békéltető Testülethez (8000 Székesfehérvár, Hosszúsétatér 4–6.) fordulhat.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
