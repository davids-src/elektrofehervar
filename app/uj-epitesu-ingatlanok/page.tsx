import { ServicePageContent, ServicePageData } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Új építésű ingatlanok villanyszerelése Székesfehérvár',
  description:
    'Új családi házak és ingatlanok elektromos hálózatának kiépítése Székesfehérváron és Fejér vármegyében.',
  path: '/uj-epitesu-ingatlanok',
});

const data: ServicePageData = {
  slug: 'uj-epitesu-ingatlanok',
  h1: 'Új építésű ingatlanok villamos kivitelezése',
  intro:
    'Új építésnél az elektromos rendszer kialakítását az ingatlan alaprajzához, a tervezett berendezésekhez és a használati igényekhez kell igazítani.',
  ctaLabel: 'Ajánlatot kérek új építéshez',
  taskItems: [
    'Elektromos kiállások egyeztetése az alaprajz alapján',
    'Világítási és kapcsolási pontok kialakítása',
    'Konnektorok és külön áramkörök kiépítése',
    'Lakáselosztó összeállítása és bekötése',
    'Nagyobb fogyasztók csatlakozási pontjainak előkészítése',
    'Kivitelezési egyeztetés és átadás',
  ],
  detailsHeading: 'Átgondolt elrendezés a használat alapján',
  detailsText:
    'Egy új építésű családi ház vagy lakás esetében érdemes már a falazási és gépészeti fázis előtt pontosítani a bútorozást, a konyhai gépek helyét és a világítási elképzeléseket. Így elkerülhető a későbbi utólagos vésés és hosszabbítózás.',
  audience: [
    {
      title: 'Új családi házat építtetők',
      text: 'Akik komplett villamos kivitelezést keresnek az alapszereléstől a szerelvényezésig, közvetlen egyeztetéssel.',
    },
    {
      title: 'Bővítést, tetőtér-beépítést végzők',
      text: 'Amikor egy meglévő ház új lakórésszel vagy emelettel bővül, és önálló elektromos kiépítésre van szükség.',
    },
    {
      title: 'Építkezést előkészítő tulajdonosok',
      text: 'Akik még a kivitelezés előtt szeretnék átbeszélni a kiállások számát, elhelyezését és a várható költségeket.',
    },
  ],
  workflow: [
    {
      title: 'Terv és alaprajz egyeztetése',
      text: 'Áttekintjük az alaprajzot, a helyiségek funkcióit és a tervezett elektromos berendezéseket.',
    },
    {
      title: 'Kiállások pontosítása',
      text: 'Közösen átnézzük a kapcsolók, dugaljak, lámpák és külön áramkörök elhelyezését.',
    },
    {
      title: 'Ajánlat és ütemezés',
      text: 'A megbeszélt műszaki tartalom alapján részletes ajánlatot és kivitelezési ütemezést egyeztetünk.',
    },
    {
      title: 'Alapszerelés és szerelvényezés',
      text: 'A többi szakághoz igazodva elvégezzük az alapszerelést, majd a festés után a szerelvényezést és átadást.',
    },
  ],
  localRelevance:
    'Székesfehérváron és Fejér vármegyében egyaránt vállaljuk új építésű családi házak és lakóingatlanok villamos kivitelezését, az építkezés üteméhez igazodó helyszíni egyeztetéssel.',
  relatedServices: [
    { title: 'Elosztószekrények kialakítása és cseréje', href: '/elosztoszekreny-kialakitas' },
    { title: 'Lakossági villanyszerelés', href: '/villanyszereles-szekesfehervar' },
    { title: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
  ],
  faq: [
    {
      question: 'Milyen tervre van szükség az ajánlatadáshoz?',
      answer:
        'Ideális esetben egy méretezett alaprajzra vagy villamos tervre van szükség, amelyen szerepelnek a helyiségek és a tervezett berendezések. Ha még csak az építészeti alaprajz áll rendelkezésre, abból kiindulva is egyeztetjük a kiállásokat.',
    },
    {
      question: 'Mikor érdemes egyeztetni a villanyszerelővel?',
      answer:
        'Érdemes már a szerkezetépítés vagy a belső válaszfalak elkészülte előtt felvenni a kapcsolatot, hogy a vésés és alapszerelés időben beilleszthető legyen a gépészeti és kőműves munkák közé.',
    },
    {
      question: 'Vállalnak teljes családi ház kivitelezést?',
      answer:
        'Igen, az alapszereléstől az elosztószekrény összeállításán át a végső szerelvényezésig vállaljuk az új építésű családi házak villamos munkáit.',
    },
    {
      question: 'Módosíthatók a kiállások a kivitelezés előtt?',
      answer:
        'Természetesen. Az alapszerelés megkezdése előtt a helyszínen még egyszer átnézzük az összes pontot, így a bútorozási igényekhez igazítható a végleges elrendezés.',
    },
  ],
  ctaSection: {
    title: 'Új családi ház építését tervezi Székesfehérváron vagy Fejér vármegyében?',
    text: 'Küldje el az alaprajzot vagy a tervek főbb adatait az ajánlatkérő űrlapon, és egyeztessünk!',
  },
};

export default function UjEpitesuIngatlanokPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Új építésű ingatlanok villanyszerelése Székesfehérváron',
            description: data.intro,
            path: '/uj-epitesu-ingatlanok',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/uj-epitesu-ingatlanok' },
          ]),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
