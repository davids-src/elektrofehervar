import { ServicePageContent } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Elosztószekrény kialakítása és cseréje – Székesfehérvár',
  description:
    'Elektromos elosztószekrény kialakítás és csere Székesfehérváron: áramkörök rendezése, védelmi készülékek beépítése, meglévő elosztók korszerűsítése. Kérjen ajánlatot!',
  path: '/elosztoszekreny-kialakitas',
});

const data = {
  slug: 'elosztoszekreny-kialakitas',
  h1: 'Elektromos elosztószekrény kialakítása és cseréje',
  intro:
    'Az elektromos elosztó a villamos hálózat egyik legfontosabb eleme. A megfelelő kialakítás, az áramkörök áttekinthető elrendezése és a megfelelő védelmi megoldások alapvető fontosságúak.',
  ctaLabel: 'Ajánlatot kérek',
  taskItems: [
    'Elosztószekrények cseréje',
    'Új elosztók kialakítása',
    'Áramkörök rendezése',
    'Védelmi készülékek beépítése',
    'Meglévő elosztók korszerűsítése',
  ],
  audience: [
    {
      title: 'Régi elosztóval rendelkezők',
      text: 'Aki ingatlanában régi típusú, áttekinthetetlen vagy nem megfelelő védelmi megoldásokkal rendelkező elosztót talál, és ezt szeretné szakszerűen cseréltetni.',
    },
    {
      title: 'Felújítók és új építtetők',
      text: 'Aki ingatlan-felújítás vagy új építés részeként igényli az elosztószekrény kialakítását vagy cseréjét, és ehhez megbízható kivitelezőt keres.',
    },
    {
      title: 'Vállalatok',
      text: 'Aki üzlethelyiségében, irodájában vagy telephelyén a megnövekedett áramkör-igény miatt szeretné korszerűsíttetni az elosztókat.',
    },
  ],
  workflow: [
    { title: 'Kapcsolatfelvétel', text: 'Ismerje meg velünk az elképzeléseit és a megoldandó feladatot.' },
    { title: 'Felmérés', text: 'A meglévő elosztó és az áramkörök állapotának felmérése a helyszínen.' },
    { title: 'Ajánlatadás', text: 'Részletes, átlátható ajánlat az elosztó kialakítására vagy cseréjére.' },
    { title: 'Kivitelezés', text: 'Az elosztószekrény kialakítása vagy cseréje a műszaki tartalom szerint.' },
  ],
  localRelevance:
    'Székesfehérvári lakások és családi házak elosztói sok esetben még a korábbi évtizedek során készültek, és az áramkörök megosztása és védelmi megoldásai ma már nem felelnek meg a kívánt színvonalnak. Elosztószekrény-cseréket Székesfehérváron és Fejér vármegye településein egyaránt vállalunk.',
  relatedServices: [
    { title: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
    { title: 'Elektromos hibakeresés', href: '/villamos-hibakereses' },
    { title: 'Lakossági villanyszerelés', href: '/villanyszereles-szekesfehervar' },
  ],
  faq: [
    {
      question: 'Mikor érdemes cserélni az elosztószekrényt?',
      answer:
        'Cserére szorulhat, ha az elosztó nagyon régi, az áramkörök nem átláthatóak, a védelmi készülékek nem felelnek meg a ma elvártnak, vagy ha az elektromos hálózat bővítésekor már nem fér be új áramkör.',
    },
    {
      question: 'Milyen hosszú egy elosztócsere?',
      answer:
        'A legtöbb lakossági elosztócsere egy napon belül elvégezhető. A pontos időigényt a felmérés során rögzítjük, és ezt az ajánlatban is feltüntetjük.',
    },
    {
      question: 'Kell az áramkimaradás a cseréhez?',
      answer:
        'Igen, a csere során az elektromos hálózatot feszültségmentesíteni kell, ezért az adott ingatlanban időszakosan áramkimaradás történik. A pontos ütemezést előre egyeztetjük.',
    },
    {
      question: 'Milyen védelmi készülékek kerülnek beépítésre?',
      answer:
        'Minden esetben a vonatkozó szabványok szerinti védelmi megoldások kerülnek beépítésre, az ingatlan műszaki jellemzőihez és az áramkörök típusához igazítva. A részleteket az ajánlat tartalmazza.',
    },
  ],
};

export default function ElosztoPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Elosztószekrény kialakítása és cseréje',
            description: data.intro,
            path: '/elosztoszekreny-kialakitas',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/elosztoszekreny-kialakitas' },
          ]),
          faqJsonLd(data.faq),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
