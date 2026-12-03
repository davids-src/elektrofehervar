import { ServicePageContent, ServicePageData } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Céges villanyszerelés Székesfehérváron',
  description:
    'Villanyszerelési és elektromos kivitelezési munkák üzletek, irodák és vállalkozások részére.',
  path: '/ceges-villanyszereles',
});

const data: ServicePageData = {
  slug: 'ceges-villanyszereles',
  h1: 'Villanyszerelés vállalkozások részére',
  intro:
    'Üzletek, irodák és kisebb vállalkozások elektromos szerelési, javítási és korszerűsítési feladatait is vállaljuk.',
  ctaLabel: 'Ajánlatot kérek vállalkozásnak',
  taskItems: [
    'Elektromos hibák javítása',
    'Világítás és szerelvények cseréje, bővítése',
    'Elosztók és áramkörök kialakítása, rendszerezése',
    'Kisebb elektromos átalakítások',
    'Üzlethelyiségek villamos munkái',
  ],
  detailsHeading: 'A napi működéshez igazított kivitelezés',
  detailsText:
    'Üzlethelyiségekben és irodákban fontos, hogy a villanyszerelési munka minél kevésbé zavarja az ügyfélkiszolgálást vagy a munkavégzést. A kivitelezés ütemezését és az esetleges áramszünettel járó feladatokat előre egyeztetjük.',
  audience: [
    {
      title: 'Üzlethelyiségek és bemutatótermek',
      text: 'Új világítási pontok, pultokhoz szükséges csatlakozók, szerelvénycserék vagy nyitás előtti elektromos átalakítások.',
    },
    {
      title: 'Irodák és rendelőhelyiségek',
      text: 'Munkaállomások áramellátása, világításkorszerűsítés, külön áramkörök kialakítása vagy hibaelhárítás.',
    },
    {
      title: 'Kisebb vállalkozások és műhelyek',
      text: 'Elosztók rendbetétele, világítási és szerelvényezési munkák, valamint felmerülő elektromos hibák javítása.',
    },
  ],
  workflow: [
    {
      title: 'Igényfelmérés',
      text: 'Egyeztetjük a helyiség funkcióját, a kívánt átalakításokat vagy a jelentkező hibát.',
    },
    {
      title: 'Helyszíni szemle',
      text: 'Megtekintjük a meglévő elosztót, az áramköröket és a kivitelezési feltételeket.',
    },
    {
      title: 'Ajánlat és ütemezés',
      text: 'Írásos ajánlatot adunk, és közösen kijelöljük a működést legkevésbé zavaró időpontot.',
    },
    {
      title: 'Kivitelezés',
      text: 'Az elfogadott műszaki tartalom szerint, pontos egyeztetés mellett elvégezzük a munkát.',
    },
  ],
  localRelevance:
    'Székesfehérváron és Fejér vármegyében kis- és közepes vállalkozások, üzletek és irodák számára vállalunk villanyszerelési feladatokat, közvetlenül a munkát végző szakemberrel egyeztetve.',
  relatedServices: [
    { title: 'Elosztószekrények kialakítása és cseréje', href: '/elosztoszekreny-kialakitas' },
    { title: 'Elektromos hibakeresés', href: '/villamos-hibakereses' },
    { title: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
  ],
  faq: [
    {
      question: 'Milyen jellegű céges munkákat vállalnak?',
      answer:
        'Elsősorban üzlethelyiségek, irodák és kisebb vállalkozások elektromos hibaelhárítását, világítási és szerelvényezési munkáit, áramkör-bővítését és elosztószekrény-korszerűsítését vállaljuk.',
    },
    {
      question: 'Megoldható a munkavégzés nyitvatartási időn kívül is?',
      answer:
        'Előzetes egyeztetés alapján a munkát úgy ütemezzük, hogy az a lehető legkevésbé akadályozza a vállalkozás napi működését.',
    },
    {
      question: 'Számlaképes a szolgáltatás cégek részére?',
      answer:
        'Igen, minden elvégzett munkáról szabályszerű számlát állítunk ki az előzetesen egyeztetett feltételek szerint.',
    },
    {
      question: 'Hogyan kérhetek ajánlatot iroda vagy üzlet átalakításához?',
      answer:
        'Az ajánlatkérő űrlapon vagy telefonon írja le röviden a helyszín adottságait és a tervezett munkát, majd egyeztetünk egy helyszíni szemlét.',
    },
  ],
  ctaSection: {
    title: 'Üzlete vagy irodája villanyszereléséhez keres szakembert?',
    text: 'Vegye fel velünk a kapcsolatot telefonon vagy az online űrlapon, és egyeztessük a részleteket.',
  },
};

export default function CegesVillanyszerelesPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Céges villanyszerelés Székesfehérváron',
            description: data.intro,
            path: '/ceges-villanyszereles',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/ceges-villanyszereles' },
          ]),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
