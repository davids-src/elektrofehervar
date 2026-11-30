import { ServicePageContent } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Villanyszerelés Székesfehérváron – lakossági elektromos munkák',
  description:
    'Lakossági villanyszerelés Székesfehérváron: új elektromos kiépítések, kapcsolók és dugaljak szerelése, világítási áramkörök, felújításhoz kapcsolódó munkák. Kérjen ajánlatot!',
  path: '/villanyszereles-szekesfehervar',
});

const data = {
  slug: 'villanyszereles-szekesfehervar',
  h1: 'Villanyszerelés Székesfehérváron – lakossági elektromos munkák',
  intro:
    'Lakások, családi házak és egyéb ingatlanok villanyszerelési munkáihoz kínálunk megoldásokat Székesfehérváron és környékén. Legyen szó új elektromos kiépítésről, átalakításról vagy meglévő szerelések korszerűsítéséről, minden munkát az adott ingatlan műszaki adottságaihoz igazítunk.',
  ctaLabel: 'Ajánlatot kérek villanyszerelésre',
  taskItems: [
    'Új elektromos kiépítések',
    'Kapcsolók és dugaljak szerelése',
    'Világítási áramkörök kialakítása',
    'Elektromos hálózat átalakítása',
    'Lakás- és családiház-felújítások',
  ],
  audience: [
    {
      title: 'Lakás- és háztulajdonosok',
      text: 'Aki lakásában vagy családi házában szeretne új elektromos hálózatot, meglévőt bővíttetni vagy egyes elemeket korszerűsíttetni.',
    },
    {
      title: 'Felújítók',
      text: 'Aki ingatlan-felújítás részeként villanyszerelési munkákat is igényel, és az elektromos munkákat a többi kivitelezéssel együttműködve szeretné elvégeztetni.',
    },
    {
      title: 'Társasházi közösségek',
      text: 'Aki közös terek, lépcsőházak vagy közös használatú helyiségek elektromos munkáit szeretné szakszerűen elvégeztetni.',
    },
  ],
  workflow: [
    { title: 'Kapcsolatfelvétel', text: 'Ismerje meg velünk az elképzeléseit és a megoldandó feladatot.' },
    { title: 'Felmérés', text: 'Szükség esetén helyszíni felméréssel pontosítjuk a műszaki igényeket.' },
    { title: 'Ajánlatadás', text: 'A feladat ismeretében részletes, átlátható ajánlatot készítünk.' },
    { title: 'Kivitelezés', text: 'Az egyeztetett műszaki tartalom szerint elvégezzük a munkát.' },
  ],
  localRelevance:
    'Székesfehérvár és vonzáskörzetének ingatlanai között családi házak, társasházi lakások és Vegyes építési korú épületek egyaránt megtalálhatók, ezért a villanyszerelési feladatok minden esetben az adott ingatlan műszaki állapotához igazodnak. Helyi jelenlétünknek köszönhetően a helyszíni felmérés és a kivitelezés gyorsan megoldható Székesfehérváron és Fejér vármegye környező településein.',
  relatedServices: [
    { title: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
    { title: 'Elosztószekrény kialakítása', href: '/elosztoszekreny-kialakitas' },
    { title: 'Elektromos hibakeresés', href: '/villamos-hibakereses' },
  ],
  faq: [
    {
      question: 'Vállalnak kis volumenű villanyszerelési munkákat is?',
      answer:
        'Igen, a kisebb szerelési és javítási feladatoktól a teljes elektromos hálózat kiépítéséig egyaránt vállalunk munkákat. A feladat méretétől függően ajánlatunk akár rövid helyszíni szemlé alapján is elkészíthető.',
    },
    {
      question: 'Mennyire pontosítható a villanyszerelés költsége?',
      answer:
        'A kivitelezés költségét részletes, átlátható ajánlatban rögzítjük. A pontos árazáshoz szükség szerint helyszíni felmérést végzünk, amelynek során az ingatlan műszaki állapotát is megismerjük.',
    },
    {
      question: 'Elvégezhető a villanyszerelés lakott ingatlanban is?',
      answer:
        'Igen, a munkákat az ingatlan használatához igazítva végezzük, úgy hogy a napi működés lehetőleg minimálisan zavarjon. Az egyes szakaszok ütemezését mindig egyeztetjük.',
    },
    {
      question: 'Milyen anyagokat használnak a kivitelezéshez?',
      answer:
        'Kizárólag elektromos szabványoknak megfelelő, bevizsgált anyagokkal és készülékekkel dolgozunk. Anyagválasztásnál figyelembe vesszük az ingatlan és az ügyfél igényeit is.',
    },
  ],
};

export default function VillanyszerelsPage() {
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
          faqJsonLd(data.faq),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
