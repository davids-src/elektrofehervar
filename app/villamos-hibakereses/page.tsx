import { ServicePageContent, ServicePageData } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Elektromos hibakeresés és hibaelhárítás Székesfehérváron',
  description:
    'Leveri a biztosítékot, nem működik egy konnektor vagy visszatérő elektromos hibát tapasztal? Hibakeresés Székesfehérváron.',
  path: '/villamos-hibakereses',
});

const data: ServicePageData = {
  slug: 'villamos-hibakereses',
  h1: 'Elektromos hibakeresés és javítás',
  intro:
    'Ha gyakran lekapcsol a kismegszakító, nem működik egy áramkör, melegszik egy szerelvény vagy visszatérő elektromos problémát tapasztal, a javítás előtt meg kell találni a hiba okát.',
  ctaLabel: 'Hibakeresést kérek',
  safetyNotice:
    'Égett szag, szikrázás, füst vagy áramütésveszély esetén ne használja tovább az érintett berendezést. Ne bontsa meg a szerelvényt, és közvetlen veszély esetén hívja a 112-t.',
  taskItems: [
    'Gyakran lekapcsoló kismegszakítók és FI-relé kiváltó okának feltárása',
    'Nem működő konnektorok és világítási áramkörök ellenőrzése',
    'Melegedő vagy sérült szerelvények vizsgálata és cseréje',
    'Visszatérő elektromos problémák kivizsgálása',
    'Hibás áramkörök és kötések feltárása',
    'A feltárt hibák szakszerű javítása',
  ],
  detailsHeading: 'A kiváltó ok megszüntetése a cél',
  detailsText:
    'Egy leoldó kismegszakító vagy elromlott konnektor mögött sokszor laza kötés, túlterhelt áramkör vagy elöregedett vezeték áll. A tüneti megoldás helyett megvizsgáljuk az érintett szakaszt, és egyeztetjük a biztonságos helyreállításhoz szükséges lépéseket.',
  audience: [
    {
      title: 'Lekapcsoló biztosítékkal küzdő lakók',
      text: 'Amikor egy háztartási gép bekapcsolásakor vagy terhelés nélkül is rendszeresen leold a kismegszakító vagy az áram-védőkapcsoló.',
    },
    {
      title: 'Részleges áramkimaradást tapasztalók',
      text: 'Amikor egy helyiségben vagy az ingatlan egy részén megszűnik az áramellátás, miközben a főbiztosíték nem kapcsolt le.',
    },
    {
      title: 'Melegedő, laza szerelvények tulajdonosai',
      text: 'Ha egy dugalj, kapcsoló vagy kötődoboz szokatlanul melegszik, zizeg vagy láthatóan elszíneződött.',
    },
  ],
  workflow: [
    {
      title: 'Hibajelenség leírása',
      text: 'Elmondja telefonon vagy az űrlapon, pontosan mi történik, és milyen körülmények között jelentkezik a hiba.',
    },
    {
      title: 'Előzetes egyeztetés',
      text: 'Szükség esetén fénykép alapján is megnézzük az elosztót vagy a sérült szerelvényt.',
    },
    {
      title: 'Helyszíni feltárás',
      text: 'Műszeres ellenőrzéssel és az áramkörök vizsgálatával behatároljuk a hiba helyét és okát.',
    },
    {
      title: 'Javítás és egyeztetés',
      text: 'A kisebb hibákat helyben kijavítjuk; nagyobb beavatkozás esetén előre egyeztetett ajánlat szerint lépünk tovább.',
    },
  ],
  localRelevance:
    'Székesfehérváron és a környező Fejér vármegyei településeken egyaránt vállalunk lakossági hibakeresést. A beérkező megkeresés alapján előre egyeztetjük a kiszállás időpontját és feltételeit.',
  relatedServices: [
    { title: 'Elosztószekrények kialakítása és cseréje', href: '/elosztoszekreny-kialakitas' },
    { title: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
    { title: 'Lakossági villanyszerelés', href: '/villanyszereles-szekesfehervar' },
  ],
  faq: [
    {
      question: 'Mit tegyek, ha folyamatosan lekapcsol a biztosíték?',
      answer:
        'Ha egy adott készülék használatakor kapcsol le, húzza ki a készüléket a konnektorból. Ha terhelés nélkül is azonnal visszaold, ne erőltesse a visszakapcsolást, hanem hívjon szakembert a hiba okának feltárásához.',
    },
    {
      question: 'Miért melegszik a konnektor?',
      answer:
        'A melegedés oka gyakran meglazult vezeték-kötés, elhasználódott érintkező vagy az adott csatlakozóra jutó tartósan nagy terhelés. Ilyen esetben ne használja tovább az érintett konnektort a vizsgálatig.',
    },
    {
      question: 'Lehet fényképet küldeni a hibáról?',
      answer:
        'Igen. Az ajánlatkérő űrlapon csatolhat fotót a biztosítéktábláról vagy a problémás szerelvényről, ami segít az előzetes tájékozódásban.',
    },
    {
      question: 'Hogyan történik a hibakeresés díjazása?',
      answer:
        'A hibakeresés és a szükséges javítás költsége a hiba jellegétől és az időráfordítástól függ. A kiszállás és a feltárás feltételeit már az egyeztetéskor tisztázzuk.',
    },
  ],
  ctaSection: {
    title: 'Elektromos hibát tapasztal otthonában?',
    text: 'Írja le röviden a hibajelenséget, vagy hívjon minket telefonon a részletek egyeztetéséhez.',
  },
};

export default function VillamosHibakeresesPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Elektromos hibakeresés és javítás Székesfehérváron',
            description: data.intro,
            path: '/villamos-hibakereses',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/villamos-hibakereses' },
          ]),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
