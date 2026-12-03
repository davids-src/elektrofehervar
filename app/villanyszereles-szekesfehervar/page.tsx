import { ServicePageContent, ServicePageData } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Lakossági villanyszerelés Székesfehérváron',
  description:
    'Konnektorcsere, lámpaszerelés, készülékbekötés és egyéb lakossági villanyszerelési munkák Székesfehérváron.',
  path: '/villanyszereles-szekesfehervar',
});

const data: ServicePageData = {
  slug: 'villanyszereles-szekesfehervar',
  h1: 'Lakossági villanyszerelés Székesfehérváron',
  intro:
    'Kisebb szerelési munkáktól az új elektromos kiállásokig lakásokban és családi házakban. Mondja el, mire van szüksége, és egyeztessük a feladatot.',
  ctaLabel: 'Ajánlatot kérek',
  taskItems: [
    'Konnektorok és kapcsolók cseréje',
    'Új elektromos kiállások kialakítása',
    'Lámpák és világítótestek szerelése',
    'Elektromos készülékek (sütő, főzőlap) bekötése',
    'Külön áramkörök kialakítása',
    'Kisebb elektromos javítások',
  ],
  detailsHeading: 'Kisebb munkák és mindennapi szerelések',
  detailsText:
    'Nem minden feladat igényel teljes felújítást. Egy új konnektor kiépítése a konyhában, több lámpatest felszerelése vagy egy beépített főzőlap szakszerű bekötése is pontos egyeztetést és gondos kivitelezést igényel. A munka vállalhatósága mindig a meglévő hálózat állapotától és a hozzáférhetőségtől függ.',
  audience: [
    {
      title: 'Lakás- és családi ház tulajdonosok',
      text: 'Ha elhasználódott kapcsolókat, meglazult konnektorokat cseréltetne, vagy új világítótestek felszereléséhez keres szakembert.',
    },
    {
      title: 'Konyhát vagy szobát átalakítók',
      text: 'Ha új elektromos készülékekhez – például sütőhöz, főzőlaphoz vagy mosogatógéphez – külön kiállásra és bekötésre van szükség.',
    },
    {
      title: 'Társasházi lakások felújítói',
      text: 'Ha részleges átalakítás során néhány új áramkörre vagy több csatlakozási pontra van szükség a meglévő hálózathoz igazítva.',
    },
  ],
  workflow: [
    {
      title: 'Kapcsolatfelvétel',
      text: 'Telefonon vagy az űrlapon elmondja, milyen szerelési feladatra van szüksége.',
    },
    {
      title: 'Részletek egyeztetése',
      text: 'Átbeszéljük a szerelvények számát, a készülékek típusát és a meglévő hálózat állapotát.',
    },
    {
      title: 'Ajánlat vagy felmérés',
      text: 'Egyszerűbb munkáknál előzetes egyeztetés, összetettebb esetben felmérés alapján adunk ajánlatot.',
    },
    {
      title: 'Kivitelezés',
      text: 'Az egyeztetett időpontban és műszaki tartalommal elvégezzük a szerelést.',
    },
  ],
  localRelevance:
    'Székesfehérváron a panellakásoktól a belvárosi és kertvárosi családi házakig sokféle épülettípusban végzünk lakossági villanyszerelést. A környező Fejér vármegyei települések esetén a feladat jellege és az ütemezés alapján egyeztetjük a kiszállást.',
  relatedServices: [
    { title: 'Elektromos hibakeresés', href: '/villamos-hibakereses' },
    { title: 'Elosztószekrény csere és kialakítás', href: '/elosztoszekreny-kialakitas' },
    { title: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
  ],
  faq: [
    {
      question: 'Milyen kisebb munkákat vállalnak?',
      answer:
        'Vállalunk konnektor- és kapcsolócserét, új dugaljak és kiállások kialakítását, lámpatestek felszerelését, kismegszakítók cseréjét és egyéb kisebb lakossági javításokat.',
    },
    {
      question: 'Sütő és főzőlap bekötését is vállalják?',
      answer:
        'Igen. A készülék teljesítményétől és a meglévő elektromos hálózat kialakításától függően ellenőrizzük a csatlakozási feltételeket, és elvégezzük a szakszerű bekötést.',
    },
    {
      question: 'Lehet több kisebb munkát egy alkalommal kérni?',
      answer:
        'Igen, sőt kifejezetten célszerű összegyűjteni a kisebb teendőket (például lámpák felszerelését és szerelvénycseréket), így egyetlen kiszállással elvégezhetők.',
    },
    {
      question: 'Hogyan történik az árazás?',
      answer:
        'A várható költség a feladatok számától, az anyagigénytől és a helyszíni adottságoktól függ. A részletek egyeztetése után előre tisztázzuk az árat.',
    },
  ],
  ctaSection: {
    title: 'Kisebb vagy közepes villanyszerelési feladatot szeretne elvégeztetni?',
    text: 'Írja le röviden, hány szerelvényről, lámpáról vagy készülékbekötésről van szó, és egyeztessük a részleteket.',
  },
};

export default function VillanyszerelesSzekesfehervarPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Lakossági villanyszerelés Székesfehérváron',
            description: data.intro,
            path: '/villanyszereles-szekesfehervar',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/villanyszereles-szekesfehervar' },
          ]),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
