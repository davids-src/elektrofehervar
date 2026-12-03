import { ServicePageContent, ServicePageData } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Elosztószekrény csere és kialakítás Székesfehérvár',
  description:
    'Lakáselosztók cseréje, kialakítása és korszerűsítése Székesfehérváron és környékén.',
  path: '/elosztoszekreny-kialakitas',
});

const data: ServicePageData = {
  slug: 'elosztoszekreny-kialakitas',
  h1: 'Elosztószekrények kialakítása és cseréje',
  intro:
    'Az elosztószekrény az elektromos hálózat egyik legfontosabb eleme. Kialakításakor a meglévő hálózatot, az áramköröket és a szükséges védelmi megoldásokat is figyelembe kell venni.',
  ctaLabel: 'Ajánlatot kérek elosztócserére',
  taskItems: [
    'Régi biztosítéktáblák cseréje',
    'Új lakáselosztók kialakítása',
    'Kismegszakítók cseréje és méretezése',
    'Áram-védőkapcsolók (FI-relé) alkalmazása',
    'Túlfeszültség-védelem lehetőségének egyeztetése',
    'Áramkörök áttekintése és feliratozása',
  ],
  detailsHeading: 'Átlátható áramkörök, megfelelő védelem',
  detailsText:
    'Régebbi ingatlanokban gyakran hiányzik az áram-védőkapcsoló, a kismegszakítók elöregedtek vagy az áramkörök nincsenek egyértelműen megjelölve. A csere előtt ellenőrizzük a bejövő vezetékeket és az áramkörök állapotát, hogy az új lakáselosztó illeszkedjen a hálózathoz.',
  audience: [
    {
      title: 'Régi biztosítéktáblával rendelkező lakások',
      text: 'Amikor még olvadóbiztosítékos vagy elavult elosztótábla található a lakásban, és korszerű védelmi eszközökre van szükség.',
    },
    {
      title: 'Új készülékek vagy áramkörök miatt bővítők',
      text: 'Ha új konyhai gépek, klíma vagy egyéb nagyobb fogyasztók bekötése miatt a régi elosztóban már nincs hely vagy megfelelő védelem.',
    },
    {
      title: 'Felújítás és új építés előtt állók',
      text: 'Amikor a hálózatfelújítás vagy új építés részeként áttekinthető, feliratozott lakáselosztó kialakítása szükséges.',
    },
  ],
  workflow: [
    {
      title: 'Előzetes egyeztetés',
      text: 'Megbeszéljük a jelenlegi elosztó típusát és a bővítési vagy csereigényeket – fotó is segít.',
    },
    {
      title: 'Helyszíni felmérés',
      text: 'Felmérjük a meglévő áramköröket, a vezetékek állapotát és a beépítési helyet.',
    },
    {
      title: 'Részletes ajánlat',
      text: 'Pontos műszaki tartalommal és anyagigénnyel írásos ajánlatot készítünk.',
    },
    {
      title: 'Kivitelezés és feliratozás',
      text: 'Feszültségmentesítés mellett beépítjük az új elosztót, és feliratozzuk az áramköröket.',
    },
  ],
  localRelevance:
    'Székesfehérváron sok lakásban és családi házban még korábbi évtizedekből származó biztosítéktáblák üzemelnek. Ezek korszerűsítését Székesfehérváron és Fejér vármegyében egyaránt vállaljuk.',
  relatedServices: [
    { title: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
    { title: 'Elektromos hibakeresés', href: '/villamos-hibakereses' },
    { title: 'Új építésű ingatlanok', href: '/uj-epitesu-ingatlanok' },
  ],
  faq: [
    {
      question: 'Mikor indokolt az elosztószekrény cseréje?',
      answer:
        'Indokolt lehet, ha még régi olvadóbiztosítékok vannak, nincs áram-védőkapcsoló (FI-relé), az eszközök láthatóan sérültek vagy melegednek, illetve ha új áramkörök kialakításához nincs elég hely.',
    },
    {
      question: 'Mi az a FI-relé?',
      answer:
        'A FI-relé (áram-védőkapcsoló) egy olyan védelmi eszköz, amely szivárgó áram vagy testzárlat esetén nagyon gyorsan lekapcsolja az áramkört, ezzel növelve a személy- és vagyonvédelmet.',
    },
    {
      question: 'Minden régi elosztó cserére szorul?',
      answer:
        'Nem minden esetben, de a pontos állapotot és a meglévő vezetékek megfelelőségét helyszíni felmérésen érdemes megvizsgálni. Ha egy régi rendszer állapota már nem teszi lehetővé a biztonságos bővítést, javasoljuk a korszerűsítést.',
    },
    {
      question: 'Mennyibe kerül egy elosztó cseréje?',
      answer:
        'Az ár függ az áramkörök számától, a beépítendő védelmi eszközöktől (kismegszakítók, FI-relé, esetleges túlfeszültség-védelem) és a meglévő vezetékek állapotától. Helyszíni felmérés után adunk pontos árajánlatot.',
    },
  ],
  ctaSection: {
    title: 'Elosztószekrény cseréjét vagy bővítését tervezi?',
    text: 'Küldjön egy fotót a jelenlegi biztosítéktábláról az ajánlatkérő űrlapon, vagy egyeztessünk telefonon.',
  },
};

export default function ElosztoszekrenyPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Elosztószekrények kialakítása és cseréje Székesfehérváron',
            description: data.intro,
            path: '/elosztoszekreny-kialakitas',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/elosztoszekreny-kialakitas' },
          ]),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
