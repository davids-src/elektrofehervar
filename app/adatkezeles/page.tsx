import Link from 'next/link';
import { Breadcrumb } from '@/components/breadcrumb';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Adatkezelési tájékoztató',
  description:
    'Az Elektro Fehérvár (elektrofehervar.hu) adatkezelési tájékoztatója az ajánlatkérő űrlap, a fájlfeltöltés és az e-mail értesítések adatkezeléséről.',
  path: '/adatkezeles',
});

export default function PrivacyPolicyPage() {
  const controllerName = siteConfig.legal.companyName || siteConfig.name;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Főoldal', path: '/' },
          { name: 'Adatkezelési tájékoztató', path: '/adatkezeles' },
        ])}
      />

      <section className="bg-brand-navy2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[
              { name: 'Főoldal', path: '/' },
              { name: 'Adatkezelési tájékoztató', path: '/adatkezeles' },
            ]}
          />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-brand-text sm:text-4xl lg:text-[42px]">
            Adatkezelési tájékoztató
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
            Tájékoztató a {siteConfig.domain} weboldalon keresztül megadott személyes adatok
            kezeléséről az Európai Parlament és a Tanács (EU) 2016/679 rendelete (GDPR) alapján.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="space-y-8 rounded-xl border border-brand-divider bg-brand-card p-6 sm:p-10">
          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">1. Adatkezelő adatai</h2>
            <dl className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-brand-muted">
              <div>
                <dt className="inline font-medium text-brand-text">Név / Szolgáltató: </dt>
                <dd className="inline">{controllerName}</dd>
              </div>
              {siteConfig.legal.address && (
                <div>
                  <dt className="inline font-medium text-brand-text">Székhely: </dt>
                  <dd className="inline">{siteConfig.legal.address}</dd>
                </div>
              )}
              <div>
                <dt className="inline font-medium text-brand-text">Működési terület: </dt>
                <dd className="inline">
                  {siteConfig.addressLocality}, {siteConfig.addressRegion}
                </dd>
              </div>
              {siteConfig.email && (
                <div>
                  <dt className="inline font-medium text-brand-text">E-mail: </dt>
                  <dd className="inline">{siteConfig.email}</dd>
                </div>
              )}
              {siteConfig.phone && (
                <div>
                  <dt className="inline font-medium text-brand-text">Telefon: </dt>
                  <dd className="inline">{siteConfig.phone}</dd>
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
              2. Kezelt adatok köre és az adatkezelés célja
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              A{' '}
              <Link href="/kapcsolat" className="text-brand-yellow underline">
                Kapcsolat és ajánlatkérés
              </Link>{' '}
              oldalon található űrlap kitöltésekor az alábbi adatokat kezeljük:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-brand-muted">
              <li>
                Név és telefonszám (kötelező), valamint e-mail cím (opcionális) – a
                kapcsolatfelvétel és az ajánlatkérésre történő válaszadás érdekében.
              </li>
              <li>
                Település, munka típusa, ingatlan típusa, tervezett időpont és a munka rövid
                leírása – a feladat felmérése és az árajánlat előkészítése érdekében.
              </li>
              <li>
                Csatolt fényképek vagy PDF dokumentumok (opcionális) – a műszaki feladat és a
                helyszíni adottságok előzetes megismerése érdekében.
              </li>
              <li>
                Beküldő IP-címe (technikai naplóadat) – kizárólag a visszaélések és az
                automatizált spam-beküldések megelőzése érdekében.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">3. Az adatkezelés jogalapja</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Az ajánlatkérés során megadott adatok és csatolmányok kezelésének jogalapja az
              érintett önkéntes hozzájárulása (GDPR 6. cikk (1) bekezdés a) pont), valamint a
              szerződés megkötését megelőző lépések megtétele az érintett kérésére (GDPR 6. cikk (1)
              bekezdés b) pont). A spamvédelmi célú IP-cím kezelés jogalapja az adatkezelő jogos
              érdeke a rendszer biztonságának fenntartásához (GDPR 6. cikk (1) bekezdés f) pont).
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              4. Fájlfeltöltés, e-mail értesítések és adatbiztonság
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Az ajánlatkérő űrlapon beküldött adatok és csatolt fájlok (JPG, PNG, WebP képek vagy
              PDF dokumentumok) védett adatbázisban kerülnek tárolásra, soralapú hozzáférés-védelemmel
              (RLS). A feltöltött fájlokhoz nem készül nyilvános hivatkozás, azokhoz harmadik
              személyek jogosulatlanul nem férhetnek hozzá. Az ajánlatkérés beérkezéséről a
              szolgáltató belső értesítési e-mail-címére technikai e-mail értesítés továbbítódik,
              amely kizárólag az ajánlatkérés feldolgozását szolgálja.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              5. Adatmegőrzési idő és adatfeldolgozók
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Az ajánlatkéréssel kapcsolatos személyes adatokat és csatolmányokat az egyeztetés és
              ajánlatadás lezárásáig, illetve amennyiben megbízás nem jön létre, legfeljebb 12
              hónapig őrizzük meg, hacsak az érintett korábban nem kéri azok törlését. Megbízás és
              számlázás esetén a számviteli bizonylatokat a vonatkozó jogszabályok (számviteli
              törvény) szerinti megőrzési időig kezeljük. A weboldal üzemeltetéséhez, az adatok
              tárolásához és az e-mail értesítések továbbításához tárhely-, adatbázis- és e-mail
              infrastruktúra-szolgáltatókat veszünk igénybe adatfeldolgozóként.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              6. Analitika és hozzájárulás
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Amennyiben a weboldalon statisztikai mérés (Google Analytics 4) van konfigurálva, az
              analitikai mérőkód kizárólag az Ön előzetes hozzájárulása után töltődik be. A mérési
              események nem tartalmaznak nevet, e-mail címet, telefonszámot vagy más
              személyazonosításra alkalmas adatot.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">7. Az érintett jogai</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Ön jogosult tájékoztatást kérni személyes adatai kezeléséről, kérheti azok
              helyesbítését, törlését vagy az adatkezelés korlátozását, valamint tiltakozhat az
              adatkezelés ellen. Kérelmét a fenti elérhetőségeken nyújthatja be. Jogorvoslati
              igénnyel a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH, 1055
              Budapest, Falk Miksa utca 9-11., www.naih.hu) fordulhat.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
