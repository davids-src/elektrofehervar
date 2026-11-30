import { ServicePageContent } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Elektromos hibakeresés és javítások – Székesfehérvár',
  description:
    'Elektromos hibakeresés Székesfehérváron: elektromos hibák feltárása, áramkörök ellenőrzése, hibás szerelvények cseréje. Vegye fel velünk a kapcsolatot a javításhoz!',
  path: '/villamos-hibakereses',
});

const data = {
  slug: 'villamos-hibakereses',
  h1: 'Elektromos hibakeresés és villanyszerelési javítások',
  intro:
    'Rendellenes működés, visszatérő áramkimaradás vagy hibás elektromos szerelvény esetén fontos a probléma szakszerű feltárása. A javítás minden esetben a hiba okának megismerésével kezdődik.',
  ctaLabel: 'Kapcsolatfelvétel',
  taskItems: [
    'Elektromos hibák feltárása',
    'Áramkörök ellenőrzése',
    'Hibás szerelvények cseréje',
    'Elektromos csatlakozások ellenőrzése',
    'Szükséges javítási munkák',
  ],
  audience: [
    {
      title: 'Visszatérő problémával küzdő lakosok',
      text: 'Aki ingatlanában visszatérően tapasztal áramkimaradást, lekapcsoló biztosítékokat vagy rendellenes működést, és a hibát szakemberrel szeretné megtaláltatni.',
    },
    {
      title: 'Hibás szerelvények tulajdonosai',
      text: 'Aki hibás aljzatot, kapcsolót vagy más elektromos szerelvényt szeretne szakszerűen cseréltetni, nem pedig ideiglenes megoldással működőképesen tartani.',
    },
    {
      title: 'Vállalatok',
      text: 'Aki üzlethelyiségében, irodájában vagy telephelyén tapasztal elektromos problémát, és azok gyors, szakszerű feltárása és javítása a cél.',
    },
  ],
  workflow: [
    { title: 'Kapcsolatfelvétel', text: 'Írja le, milyen elektromos problémát tapasztal az ingatlanban.' },
    { title: 'Felmérés', text: 'A hiba jellegének megismerése és a feltáráshoz szükséges vizsgálatok elvégzése.' },
    { title: 'Ajánlatadás', text: 'A hiba lokalizálása után részletes ajánlat a javítási munkákra.' },
    { title: 'Javítás', text: 'A hibajelenség megszüntetése és a szükséges javítási munkák elvégzése.' },
  ],
  localRelevance:
    'Hibakeresési és javítási munkáink során a hibajelenség mögött álló műszaki okot tárjuk fel, nem csupán a tünetet szüntetjük meg. Székesfehérváron és Fejér vármegye területén egyaránt vállalunk hibakeresést, lakossági és vállalati ingatlanokban egyaránt.',
  relatedServices: [
    { title: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
    { title: 'Elosztószekrény kialakítása', href: '/elosztoszekreny-kialakitas' },
    { title: 'Céges villanyszerelés', href: '/ceges-villanyszereles' },
  ],
  faq: [
    {
      question: 'Mennyire pontosítható a hibakeresés költsége?',
      answer:
        'A hibakeresés költsége a hibajelenség jellegétől függ. A helyszíni vizsgálatot követően részletes ajánlatot készítünk a javítási munkákra, így Ön a kivitelezés előtt pontosan tudja, mire számíthat.',
    },
    {
      question: 'Minden elektromos hiba megtalálható anélkül, hogy bontanák a falakat?',
      answer:
        'A modern hibakeresési módszerekkel az esetek jelentős részében a hiba anélkül lokalizálható, hogy jelentős falbontásra lenne szükség. Ha mégis szükséges, azt előre egyeztetjük.',
    },
    {
      question: 'Milyen gyorsan tudnak kiszállni a hibakereséshez?',
      answer:
        'A konkrét kiszállási idő a beérkező megkeresések mennyiségétől függ. Kérjük, írja meg, milyen problémát tapasztal, és igyekszünk minél hamarabb egyeztetni a helyszínelést.',
    },
    {
      question: 'Vállalnak vállalati hibakeresést is?',
      answer:
        'Igen, üzletek, irodák és telephelyek elektromos hibakeresését is vállaljuk. A vállalati ingatlanok esetében a munkavégzés a helyszín működéséhez igazítva zajlik.',
    },
  ],
};

export default function HibakeresesPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Elektromos hibakeresés',
            description: data.intro,
            path: '/villamos-hibakereses',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/villamos-hibakereses' },
          ]),
          faqJsonLd(data.faq),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
