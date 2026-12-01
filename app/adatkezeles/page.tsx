import Link from 'next/link';
import { Breadcrumb } from '@/components/breadcrumb';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { JsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Adatkezelési tájékoztató – Elektro Fehérvár',
  description:
    'Az Elektro Fehérvár (elektrofehervar.hu) GDPR-kompatibilis adatkezelési tájékoztatója az ajánlatkérő űrlap és a weboldal használata során kezelt személyes adatokról.',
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
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Adatkezelési tájékoztató
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-brand-muted">
            Tájékoztató a {siteConfig.domain} weboldalon keresztül megadott személyes adatok
            kezeléséről az Európai Parlament és a Tanács (EU) 2016/679 rendelete (GDPR) alapján.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-8 rounded-lg border border-brand-divider bg-brand-card p-6 sm:p-10">
          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">1. Adatkezelő adatai</h2>
            <dl className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-brand-muted">
              <div>
                <dt className="inline font-medium text-foreground">Név / Szolgáltató: </dt>
                <dd className="inline">{controllerName}</dd>
              </div>
              {siteConfig.legal.address && (
                <div>
                  <dt className="inline font-medium text-foreground">Székhely: </dt>
                  <dd className="inline">{siteConfig.legal.address}</dd>
                </div>
              )}
              <div>
                <dt className="inline font-medium text-foreground">Működési terület: </dt>
                <dd className="inline">
                  {siteConfig.addressLocality}, {siteConfig.addressRegion}
                </dd>
              </div>
              {siteConfig.email && (
                <div>
                  <dt className="inline font-medium text-foreground">E-mail: </dt>
                  <dd className="inline">{siteConfig.email}</dd>
                </div>
              )}
              {siteConfig.phone && (
                <div>
                  <dt className="inline font-medium text-foreground">Telefon: </dt>
                  <dd className="inline">{siteConfig.phone}</dd>
                </div>
              )}
              <div>
                <dt className="inline font-medium text-foreground">Weboldal: </dt>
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
              <li>Név, e-mail cím és telefonszám – a kapcsolatfelvétel és válaszadás érdekében.</li>
              <li>Település, munka típusa, ingatlan típusa, tervezett időpont és projektleírás – a szakmai felmérés és az árajánlat elkészítése érdekében.</li>
              <li>Csatolt fényképek vagy dokumentumok – a műszaki feladat pontosabb megismerése érdekében.</li>
              <li>Beküldő IP-címe (technikai naplóadat) – kizárólag a visszaélések és automatizált spam-beküldések megelőzése érdekében.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">3. Az adatkezelés jogalapja</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Az ajánlatkérés során megadott adatok kezelésének jogalapja az érintett hozzájárulása
              (GDPR 6. cikk (1) bekezdés a) pont), valamint a szerződés megkötését megelőző
              lépések megtétele az érintett kérésére (GDPR 6. cikk (1) bekezdés b) pont). A
              spamvédelmi célú IP-cím kezelés jogalapja az adatkezelő jogos érdeke a rendszer
              biztonságának fenntartásához (GDPR 6. cikk (1) bekezdés f) pont).
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              4. Adatmegőrzési idő és adatfeldolgozók
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              A megkereséssel kapcsolatos személyes adatokat az ajánlatadás lezárásáig, illetve
              amennyiben megbízás nem jön létre, legfeljebb 12 hónapig őrizzük meg, hacsak az
              érintett korábban nem kéri azok törlését. A weboldal üzemeltetéséhez, az adatok
              biztonságos tárolásához és az e-mail értesítések továbbításához tárhely- és
              infrastruktúra-szolgáltatókat veszünk igénybe adatfeldolgozóként.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">
              5. Analitika és személyes adatok védelme
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Amennyiben a weboldalon Google Analytics 4 mérés aktív, a mérési események (például
              oldalmegtekintések, űrlapküldési állapotok) nem tartalmaznak nevet, e-mail címet,
              telefonszámot vagy más személyazonosításra alkalmas adatot.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-brand-yellow">6. Az érintett jogai</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Ön jogosult tájékoztatást kérni személyes adatai kezeléséről, kérheti azok
              helyesbítését, törlését vagy az adatkezelés korlátozását, valamint tiltakozhat az
              adatkezelés ellen. Kérelmét a központi elérhetőségeken nyújthatja be. Jogorvoslati
              igénnyel a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH, 1055
              Budapest, Falk Miksa utca 9-11., www.naih.hu) fordulhat.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
