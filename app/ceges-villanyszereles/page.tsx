import { ServicePageContent } from '@/components/service-page-content';
import { JsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/structured-data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Céges villanyszerelés Székesfehérváron – vállalati elektromos munkák',
  description:
    'Céges villanyszerelés Székesfehérváron: irodák, üzlethelyiségek és telephelyek elektromos kivitelezése. Kérjen vállalati ajánlatot villanyszerelési munkákra!',
  path: '/ceges-villanyszereles',
});

const data = {
  slug: 'ceges-villanyszereles',
  h1: 'Villanyszerelés cégeknek és vállalkozásoknak',
  intro:
    'Üzletek, irodák, telephelyek és egyéb vállalati ingatlanok elektromos kivitelezési feladataihoz kínálunk megoldásokat. A munkákat az adott helyszín műszaki követelményeihez és a megrendelő igényeihez igazítjuk.',
  ctaLabel: 'Vállalati ajánlatot kérek',
  taskItems: [
    'Irodák elektromos kivitelezése',
    'Üzlethelyiségek villanyszerelése',
    'Telephelyek elektromos munkái',
    'Elektromos hálózatok bővítése',
    'Felújításokhoz kapcsolódó kivitelezés',
  ],
  audience: [
    {
      title: 'Irodák és irodaházak',
      text: 'Aki irodáiban szeretne új munkapontokat, világítási megoldásokat vagy meglévő hálózatot bővíttetni, és ezért megbízható kivitelezőt keres.',
    },
    {
      title: 'Kiskereskedők és üzlettulajdonosok',
      text: 'Aki üzlethelyisége villanyszerelését szeretné megoldani vagy módosítani, például új világítási megoldások vagy gépészeti bővítések miatt.',
    },
    {
      title: 'Ipari és logisztikai telephelyek',
      text: 'Aki telephelyén nagyobb volumenű elektromos kivitelezési munkát igényel, és ezért szakszerű, műszakilag átgondolt megoldást keres.',
    },
  ],
  workflow: [
    { title: 'Kapcsolatfelvétel', text: 'Ismerje meg velünk az elképzeléseit és a megoldandó feladatot.' },
    { title: 'Helyszíni felmérés', text: 'A helyszín műszaki feltételeinek felmérése és az igények pontosítása.' },
    { title: 'Ajánlatadás', text: 'Részletes, átlátható ajánlat a vállalati kivitelezés munkafolyamataira.' },
    { title: 'Kivitelezés', text: 'A munkák elvégzése a helyszín működéséhez igazított ütemezéssel.' },
  ],
  localRelevance:
    'Székesfehérvár gazdasági életében jelentős az irodák, üzlethelyiségek és ipari telephelyek száma, így vállalati villanyszerelési munkákat a megyeszékhelyen és Fejér vármegye más településein egyaránt vállalunk. A kivitelezést úgy szervezzük meg, hogy az adott vállalat működése minél kevésbé zavarodjon meg.',
  relatedServices: [
    { title: 'Villamos hálózat felújítása', href: '/villamos-halozat-felujitas' },
    { title: 'Elosztószekrény kialakítása', href: '/elosztoszekreny-kialakitas' },
    { title: 'Lakossági villanyszerelés', href: '/villanyszereles-szekesfehervar' },
  ],
  faq: [
    {
      question: 'Milyen méretű vállalati munkát vállalnak?',
      answer:
        'Kisebb irodai munkáktól nagyobb, többfázisú kivitelezési feladatokig egyaránt vállalunk villanyszerelést. A feladat méretétől függően helyszíni felmérést is végzünk.',
    },
    {
      question: 'A kivitelezés zavarhatja a vállalat működését?',
      answer:
        'A munkákat mindig a helyszín működéséhez igazítva végezzük. A pontos ütemezést előre egyeztetjük, így a kivitelezés beilleszthető a vállalat napi működésébe.',
    },
    {
      question: 'Vállalnak hosszabb távú együttműködést is?',
      answer:
        'Igen, tartós megrendelőkkel kialakított együttműködésben, több helyszínt érintő munkákra is vállalunk kivitelezést. Ennek részleteiről szívesen beszélünk személyesen.',
    },
    {
      question: 'Milyen gyorsan indulhat a kivitelezés?',
      answer:
        'A konkrét kezdés időpontja a feladat méretétől és a beérkező megkeresések mennyiségétől függ. A felmérés után pontos időtartamot és kezdési időpontot rögzítünk az ajánlatban.',
    },
  ],
};

export default function CegesPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'Céges villanyszerelés',
            description: data.intro,
            path: '/ceges-villanyszereles',
          }),
          breadcrumbJsonLd([
            { name: 'Főoldal', path: '/' },
            { name: 'Szolgáltatások', path: '/szolgaltatasok' },
            { name: data.h1, path: '/ceges-villanyszereles' },
          ]),
          faqJsonLd(data.faq),
        ]}
      />
      <ServicePageContent data={data} />
    </>
  );
}
