import { ServicePageContent, ServicePageData } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Elektromos hálózat felújítása Székesfehérváron',
  description:
    'Régi alumínium vezetékek cseréje, új áramkörök és lakások, családi házak elektromos hálózatának felújítása.',
  path: '/villamos-halozat-felujitas',
});

const data: ServicePageData = {
  slug: 'villamos-halozat-felujitas',
  h1: 'Villamos hálózat felújítása',
  intro:
    'Régebbi lakásokban és családi házakban az elektromos hálózat már nem feltétlenül felel meg a mai használati igényeknek. Felújítás előtt fel kell mérni a meglévő rendszer állapotát és a tervezett fogyasztókat.',
  ctaLabel: 'Ajánlatot kérek felújításra',
  taskItems: [
    'Régi vezetékek cseréje rézvezetékre',
    'Alumínium hálózatok állapotának vizsgálata',
    'Új áramkörök kialakítása a mai fogyasztókhoz',
    'Konyhai és fürdőszobai áramkörök kialakítása',
    'Elosztószekrény korszerűsítése',
    'Felújítás előtti műszaki egyeztetés',
  ],
  detailsHeading: 'A mai terhelésre méretezett hálózat',
  detailsText:
    'A korábbi évtizedekben kiépített alumínium vezetékek és kevés áramkör gyakran nem bírják el a mai konyhai gépek, klímák és egyéb berendezések együttes használatát. A felújítás során átgondoljuk az áramkörök elosztását és a csatlakozási pontok helyét.',
  audience: [
    {
      title: 'Régebbi lakások tulajdonosai',
      text: 'Amikor az ingatlanban még régi alumínium vagy elöregedett szigetelésű vezetékek vannak, és teljes vagy részleges felújítás előtt állnak.',
    },
    {
      title: 'Családi házat korszerűsítők',
      text: 'Ha a belső átalakítás, festés vagy konyhafelújítás előtt szeretnék megbízható alapokra helyezni a teljes villamos rendszert.',
    },
    {
      title: 'Megnövekedett fogyasztású háztartások',
      text: 'Ha új nagyfogyasztók – például elektromos sütő, indukciós főzőlap, mosó- és szárítógép – miatt önálló áramkörökre van szükség.',
    },
  ],
  workflow: [
    {
      title: 'Megkeresés',
      text: 'Elmondja az ingatlan típusát, méretét és hogy teljes vagy részleges felújítást tervez.',
    },
    {
      title: 'Helyszíni felmérés',
      text: 'Megvizsgáljuk a jelenlegi hálózatot, a falazat jellegét és rögzítjük a kívánt kiállásokat.',
    },
    {
      title: 'Tételes ajánlat',
      text: 'A felmérés után részletes árajánlatot adunk a munkadíj és az anyagigény tisztázásával.',
    },
    {
      title: 'Kivitelezés és átadás',
      text: 'Az ütemezés szerint elvégezzük a vésést, vezetékezést, elosztócserét és a szerelvényezést.',
    },
  ],
  localRelevance:
    'Székesfehérváron mind a régebbi építésű lakótelepi lakásokban, mind a korábbi évtizedekben épült családi házakban gyakori igény az elektromos hálózat korszerűsítése. Székesfehérváron és Fejér vármegye területén egyaránt vállaljuk a kivitelezést.',
  relatedServices: [
    { title: 'Elosztószekrények kialakítása és cseréje', href: '/elosztoszekreny-kialakitas' },
    { title: 'Lakossági villanyszerelés', href: '/villanyszereles-szekesfehervar' },
    { title: 'Új építésű ingatlanok', href: '/uj-epitesu-ingatlanok' },
  ],
  faq: [
    {
      question: 'Mikor szükséges a teljes hálózat felújítása?',
      answer:
        'Ha a vezetékek több évtizedesek, alumíniumból készültek, gyakran melegednek a kötések vagy lekapcsolnak a biztosítékok, illetve ha a jelenlegi áramkörök száma már nem elegendő a biztonságos használathoz.',
    },
    {
      question: 'Mennyire bontással jár a vezetékcsere?',
      answer:
        'A téglafalazatú és panel ingatlanok eltérő technológiát igényelnek, és az új vezetékek elhelyezése jellemzően falhornyolással vagy védőcsövezéssel jár. A felmérésen előre egyeztetjük a várható bontási igényt.',
    },
    {
      question: 'Régi alumínium vezeték esetén mit kell tenni?',
      answer:
        'Az alumínium vezetékek idővel meglazulhatnak a kötésekben és alacsonyabb a terhelhetőségük. Hosszú távon a rézvezetékre való csere a megbízható megoldás, de kisebb javításoknál a meglévő állapot vizsgálata dönt.',
    },
    {
      question: 'Mennyi ideig tart egy lakás hálózatának felújítása?',
      answer:
        'Az időtartam függ a lakás alapterületétől, a falazat típusától és a kiállások számától. A pontos ütemezést a helyszíni felmérés után az ajánlatban rögzítjük.',
    },
  ],
  ctaSection: {
    title: 'Lakása vagy családi háza elektromos felújítását tervezi?',
    text: 'Kérjen helyszíni felmérést és ajánlatot a munka részleteinek egyeztetésével.',
  },
};

export default function VillamosHalozatFelujitasPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Villamos hálózat felújítása Székesfehérváron',
            description: data.intro,
            path: '/villamos-halozat-felujitas',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/villamos-halozat-felujitas' },
          ]),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
