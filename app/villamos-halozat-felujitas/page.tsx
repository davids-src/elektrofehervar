import { ServicePageContent } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Villamos hálózat felújítása és korszerűsítése – Székesfehérvár',
  description:
    'Elektromos hálózat felújítás Székesfehérváron: régi vezetékek cseréje, hálózat bővítése, új áramkörök kialakítása. Kérjen részletes ajánlatot hálózatfelújításra!',
  path: '/villamos-halozat-felujitas',
});

const data = {
  slug: 'villamos-halozat-felujitas',
  h1: 'Villamos hálózat felújítása és korszerűsítése',
  intro:
    'A régi elektromos hálózatok sok esetben már nem felelnek meg a mai használati igényeknek. A felújítás során a meglévő rendszer állapotának és terhelhetőségének figyelembevételével alakítjuk ki a szükséges korszerűsítési megoldásokat.',
  ctaLabel: 'Kérek ajánlatot hálózatfelújításra',
  taskItems: [
    'Régi vezetékek cseréje',
    'Elektromos hálózat bővítése',
    'Új áramkörök kialakítása',
    'Lakásfelújításhoz kapcsolódó villanyszerelés',
    'Meglévő hálózat átalakítása',
  ],
  audience: [
    {
      title: 'Régi ingatlanok tulajdonosai',
      text: 'Aki régebbi építésű lakásban vagy házban él, és az elektromos hálózatot a mai igényekhez igazítva szeretné korszerűsíttetni.',
    },
    {
      title: 'Felújítók',
      text: 'Aki lakás- vagy házfelújítás keretében az elektromos hálózat cseréjét is el szeretné végeztetni, így minden munkafázis egyszerre, átgondolt ütemezéssel zajlik.',
    },
    {
      title: 'Növekvő igényű felhasználók',
      text: 'Aki egyre több elektromos eszközt használ, és a meglévő hálózat terhelhetősége már nem megfelelő.',
    },
  ],
  workflow: [
    { title: 'Kapcsolatfelvétel', text: 'Ismerje meg velünk az elképzeléseit és a megoldandó feladatot.' },
    { title: 'Felmérés', text: 'A meglévő hálózat állapotának felmérése és a szükséges műszaki igények pontosítása.' },
    { title: 'Ajánlatadás', text: 'Részletes, átlátható ajánlat a felújítás munkafolyamatairól és ütemezéséről.' },
    { title: 'Kivitelezés', text: 'A hálózatfelújítás elvégzése az egyeztetett műszaki tartalom szerint.' },
  ],
  localRelevance:
    'Székesfehérvár épületállományában jelentős számban találhatók olyan ingatlanok, amelyek elektromos hálózata a jelenlegi igényekhez képest elavult. Hálózatfelújítási munkáink során az adott épület korát, vezetékrendszerét és a használati szokásokat egyaránt figyelembe vesszük, Székesfehérváron és Fejér vármegye területén egyaránt.',
  relatedServices: [
    { title: 'Lakossági villanyszerelés', href: '/villanyszereles-szekesfehervar' },
    { title: 'Elosztószekrény kialakítása', href: '/elosztoszekreny-kialakitas' },
    { title: 'Céges villanyszerelés', href: '/ceges-villanyszereles' },
  ],
  faq: [
    {
      question: 'Mikor szükséges a villamos hálózat felújítása?',
      answer:
        'Jelzés lehet, ha a biztosítékok gyakran lekapcsolnak, a vezetékek melegednek, az aljzatok nem megfelelően működnek, vagy ha az ingatlan vezetékrendszere több évtizedes. Pontosabb képet a helyszíni felmérés ad.',
    },
    {
      question: 'Megoldható a felújítás fázisokban is?',
      answer:
        'Igen, lehetőség van a felújítás ütemezésére, azaz a munkákat szakaszosan is el tudjuk végezni, hogy az ingatlan használhatósága minél kevésbé zavarodjon meg.',
    },
    {
      question: 'Milyen hosszú egy átlagos hálózatfelújítás?',
      answer:
        'A kivitelezés időtartama az ingatlan méretétől, az áramkörök számától és a falak állapotától függ. Konkrét határidőt az ajánlatban rögzítünk, a felmérés eredménye alapján.',
    },
    {
      question: 'A felújítás során az elosztót is cserélni kell?',
      answer:
        'Nem feltétlenül, de sok esetben a régi elosztó nem alkalmas az új áramkörök biztonságos kiszolgálására. Ennek eldöntésére a felmérés során kerül sor, és az ajánlatban külön rögzítjük.',
    },
  ],
};

export default function HalozatfelujitasPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Villamos hálózat felújítása',
            description: data.intro,
            path: '/villamos-halozat-felujitas',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/villamos-halozat-felujitas' },
          ]),
          faqJsonLd(data.faq),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
