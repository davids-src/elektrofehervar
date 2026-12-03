import type { JobTypeOption } from './types';

export type PriceCategoryId =
  | 'kiszallas-alapdijak'
  | 'hibakereses'
  | 'konnektorok-kapcsolok'
  | 'lampak-vilagitas'
  | 'keszulek-bekotes'
  | 'elosztoszekrenyek'
  | 'halozatfelujitas'
  | 'uj-epites';

export type PriceType =
  | 'fix'
  | 'dijmentes'
  | 'fix_indulo'
  | 'm2_indulo'
  | 'fm_indulo'
  | 'egyedi_fix_ajanlat';

export interface ApprovedPriceItem {
  id: string;
  categoryId: PriceCategoryId;
  name: string;
  price: number | null;
  unit: string;
  type: PriceType;
  note?: string;
  approved: boolean;
}

export interface PriceCategoryInfo {
  id: PriceCategoryId;
  title: string;
  description: string;
  defaultJobType: JobTypeOption;
  serviceHref: string;
  serviceLabel: string;
}

export const pricingPolicy = {
  currency: 'HUF',
  vatLabel: 'Minden ár bruttó, 27% ÁFÁ-val',
  minimumLaborFee: 15000,
  serviceRadiusKm: 30,
  primaryLocation: 'Székesfehérvár',
  hourlyPricing: false,
} as const;

export const pricingConditions: string[] = [
  'Az árak bruttó árak, 27% ÁFÁ-val.',
  'A feltüntetett árak munkadíjak, az anyagköltség külön fizetendő.',
  'Székesfehérváron és 30 km-es körzetében a kiszállás díjmentes.',
  'A minimum munkadíj 15 000 Ft.',
  'A fix árak a leírt műszaki tartalomra és normál hozzáférhetőségre érvényesek.',
  'Faljavítás, vakolás, festés, különleges rögzítés, nagy magasság és rendkívüli vésési munka nincs az alapárban.',
  'Ha a helyszínen előre nem látható műszaki probléma derül ki, a munka folytatása előtt új fix ajánlatot kell adni.',
  'Nagyobb munkák esetén helyszíni felmérés és írásos, tételes ajánlat szükséges.',
];

export const priceCategories: PriceCategoryInfo[] = [
  {
    id: 'kiszallas-alapdijak',
    title: 'Kiszállás és alapdíjak',
    description:
      'Átlátható alapfeltételek óradíj nélkül, díjmentes kiszállással a 30 km-es körzeten belül.',
    defaultJobType: 'Kisebb villanyszerelési munka',
    serviceHref: '/villanyszereles-szekesfehervar',
    serviceLabel: 'Lakossági villanyszerelés',
  },
  {
    id: 'hibakereses',
    title: 'Hibakeresés és hibaelhárítás',
    description:
      'Hibás áramkörök, zárlat vagy leoldó kismegszakítók szakszerű behatárolása és ellenőrzése.',
    defaultJobType: 'Elektromos hibakeresés',
    serviceHref: '/villamos-hibakereses',
    serviceLabel: 'Elektromos hibakeresés',
  },
  {
    id: 'konnektorok-kapcsolok',
    title: 'Konnektorok és kapcsolók',
    description:
      'Szerelvények cseréje, áthelyezése és új csatlakozási pontok kialakítása.',
    defaultJobType: 'Konnektor / kapcsoló / lámpa',
    serviceHref: '/villanyszereles-szekesfehervar',
    serviceLabel: 'Szerelvényezés részletei',
  },
  {
    id: 'lampak-vilagitas',
    title: 'Lámpák és világítás',
    description:
      'Beltéri és kültéri világítótestek, függesztékek és spotlámpák felszerelése.',
    defaultJobType: 'Konnektor / kapcsoló / lámpa',
    serviceHref: '/villanyszereles-szekesfehervar',
    serviceLabel: 'Világításszerelés',
  },
  {
    id: 'keszulek-bekotes',
    title: 'Háztartási gépek bekötése',
    description:
      'Konyhai és háztartási nagyfogyasztók szakszerű elektromos bekötése.',
    defaultJobType: 'Elektromos készülék bekötése',
    serviceHref: '/villanyszereles-szekesfehervar',
    serviceLabel: 'Készülékbekötés részletei',
  },
  {
    id: 'elosztoszekrenyek',
    title: 'Elosztószekrények és védelem',
    description:
      'Kismegszakítók, FI-relék, túlfeszültség-védelem beépítése és lakáselosztók cseréje.',
    defaultJobType: 'Elosztószekrény csere',
    serviceHref: '/elosztoszekreny-kialakitas',
    serviceLabel: 'Elosztószekrények',
  },
  {
    id: 'halozatfelujitas',
    title: 'Elektromos hálózat felújítása',
    description:
      'Lakások és családi házak újravezetékezése, új áramkörök és kábelcsatornás kiépítések.',
    defaultJobType: 'Elektromos hálózat felújítása',
    serviceHref: '/villamos-halozat-felujitas',
    serviceLabel: 'Hálózatfelújítás',
  },
  {
    id: 'uj-epites',
    title: 'Új építésű ingatlanok',
    description:
      'Új építésű lakóingatlanok teljes villamos kivitelezése egyedi, előre elfogadott fix projektáron.',
    defaultJobType: 'Új építésű ingatlan villanyszerelése',
    serviceHref: '/uj-epitesu-ingatlanok',
    serviceLabel: 'Új építésű ingatlanok',
  },
];

export const approvedPriceItems: ApprovedPriceItem[] = [
  // Kiszállás és alapdíjak
  {
    id: 'min-munkadij',
    categoryId: 'kiszallas-alapdijak',
    name: 'Minimum munkadíj',
    price: 15000,
    unit: 'alkalom',
    type: 'fix',
    note: 'A legkisebb munkavégzés esetén is ennyi a minimális munkadíj.',
    approved: true,
  },
  {
    id: 'kiszallas-30km',
    categoryId: 'kiszallas-alapdijak',
    name: 'Kiszállás Székesfehérváron és 30 km-es körzetében',
    price: 0,
    unit: 'alkalom',
    type: 'dijmentes',
    note: 'A meghatározott szolgáltatási területen belül.',
    approved: true,
  },

  // Hibakeresés és hibaelhárítás
  {
    id: 'hibafeltaras-1-aramkor',
    categoryId: 'hibakereses',
    name: 'Elektromos hibafeltárás – 1 hibajelenség / 1 áramkör',
    price: 24900,
    unit: 'alkalom',
    type: 'fix',
    note: 'Egy konkrét hibajelenség és egy érintett áramkör vizsgálata. A javítás külön tétel.',
    approved: true,
  },
  {
    id: 'tovabbi-aramkor-vizsgalat',
    categoryId: 'hibakereses',
    name: 'További áramkör vizsgálata ugyanazon helyszínen',
    price: 9900,
    unit: 'áramkör',
    type: 'fix',
    approved: true,
  },
  {
    id: 'zarlat-kismegszakito-behatarolas',
    categoryId: 'hibakereses',
    name: 'Zárlat vagy leoldó kismegszakító hibájának behatárolása',
    price: 24900,
    unit: 'alkalom',
    type: 'fix',
    approved: true,
  },
  {
    id: 'fi-rele-ellenorzes',
    categoryId: 'hibakereses',
    name: 'FI-relé működésének ellenőrzése',
    price: 12900,
    unit: 'alkalom',
    type: 'fix',
    note: 'Nem helyettesíti a hivatalos villamos biztonsági felülvizsgálatot.',
    approved: true,
  },

  // Konnektorok és kapcsolók
  {
    id: 'konnektor-csere',
    categoryId: 'konnektorok-kapcsolok',
    name: 'Konnektor cseréje',
    price: 7900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'kapcsolo-csere',
    categoryId: 'konnektorok-kapcsolok',
    name: 'Kapcsoló cseréje',
    price: 7900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'dupla-konnektor',
    categoryId: 'konnektorok-kapcsolok',
    name: 'Dupla konnektor felszerelése',
    price: 9900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'konnektor-kapcsolo-athelyezes',
    categoryId: 'konnektorok-kapcsolok',
    name: 'Konnektor vagy kapcsoló áthelyezése',
    price: 16900,
    unit: 'pont',
    type: 'fix',
    approved: true,
  },
  {
    id: 'uj-konnektor-kiallas',
    categoryId: 'konnektorok-kapcsolok',
    name: 'Új konnektor kiállás kialakítása',
    price: 22900,
    unit: 'pont',
    type: 'fix_indulo',
    note: 'A pontos nyomvonal és falazat függvényében.',
    approved: true,
  },

  // Lámpák és világítás
  {
    id: 'mennyezeti-lampa',
    categoryId: 'lampak-vilagitas',
    name: 'Egyszerű mennyezeti lámpa felszerelése',
    price: 10900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'fuggesztek-csillar',
    categoryId: 'lampak-vilagitas',
    name: 'Függeszték vagy csillár felszerelése',
    price: 14900,
    unit: 'db',
    type: 'fix_indulo',
    approved: true,
  },
  {
    id: 'spotlampa',
    categoryId: 'lampak-vilagitas',
    name: 'Spotlámpa felszerelése',
    price: 5900,
    unit: 'db',
    type: 'fix',
    note: 'Meglévő előkészített kivágásba, minimum 4 darabos munkánál.',
    approved: true,
  },
  {
    id: 'kulteri-lampa',
    categoryId: 'lampak-vilagitas',
    name: 'Kültéri lámpa felszerelése',
    price: 14900,
    unit: 'db',
    type: 'fix_indulo',
    approved: true,
  },

  // Háztartási gépek bekötése
  {
    id: 'elektromos-suto-bekotes',
    categoryId: 'keszulek-bekotes',
    name: 'Elektromos sütő bekötése',
    price: 22900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'fozolap-bekotes',
    categoryId: 'keszulek-bekotes',
    name: 'Főzőlap bekötése',
    price: 24900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'suto-fozolap-egyuttes',
    categoryId: 'keszulek-bekotes',
    name: 'Sütő és főzőlap együttes bekötése',
    price: 37900,
    unit: 'együttes munka',
    type: 'fix',
    approved: true,
  },
  {
    id: 'mosogep-mosogatogep',
    categoryId: 'keszulek-bekotes',
    name: 'Mosógép vagy mosogatógép elektromos csatlakoztatása',
    price: 10900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },

  // Elosztószekrények és védelem
  {
    id: 'kismegszakito-csere',
    categoryId: 'elosztoszekrenyek',
    name: 'Kismegszakító cseréje',
    price: 10900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'fi-rele-beepites',
    categoryId: 'elosztoszekrenyek',
    name: 'FI-relé beépítése meglévő elosztóba',
    price: 29900,
    unit: 'db',
    type: 'fix_indulo',
    approved: true,
  },
  {
    id: 'tulfeszultseg-vedelem',
    categoryId: 'elosztoszekrenyek',
    name: 'Túlfeszültség-védelem beépítése',
    price: 34900,
    unit: 'készülék',
    type: 'fix',
    approved: true,
  },
  {
    id: 'lakaseloszto-atalakitas',
    categoryId: 'elosztoszekrenyek',
    name: 'Lakáselosztó átalakítása vagy bővítése',
    price: 49900,
    unit: 'munka',
    type: 'fix_indulo',
    approved: true,
  },
  {
    id: 'lakaseloszto-teljes-csere',
    categoryId: 'elosztoszekrenyek',
    name: 'Lakáselosztó teljes cseréje',
    price: 119000,
    unit: 'munka',
    type: 'fix_indulo',
    approved: true,
  },
  {
    id: 'uj-lakaseloszto',
    categoryId: 'elosztoszekrenyek',
    name: 'Új lakáselosztó kialakítása',
    price: 139000,
    unit: 'munka',
    type: 'fix_indulo',
    approved: true,
  },

  // Elektromos hálózat felújítása
  {
    id: 'lakas-ujravezetekezes',
    categoryId: 'halozatfelujitas',
    name: 'Lakás teljes újravezetékezése',
    price: 12500,
    unit: 'm²',
    type: 'm2_indulo',
    approved: true,
  },
  {
    id: 'csaladi-haz-ujravezetekezes',
    categoryId: 'halozatfelujitas',
    name: 'Családi ház teljes újravezetékezése',
    price: 12000,
    unit: 'm²',
    type: 'm2_indulo',
    approved: true,
  },
  {
    id: 'kabelcsatornas-kiepites',
    categoryId: 'halozatfelujitas',
    name: 'Kábelcsatornás vezetékkiépítés',
    price: 7500,
    unit: 'fm',
    type: 'fm_indulo',
    approved: true,
  },
  {
    id: 'uj-aramkor',
    categoryId: 'halozatfelujitas',
    name: 'Új áramkör kialakítása',
    price: 29900,
    unit: 'áramkör',
    type: 'fix_indulo',
    approved: true,
  },

  // Új építésű ingatlanok
  {
    id: 'uj-epites-teljes-kivitelezes',
    categoryId: 'uj-epites',
    name: 'Új építésű ingatlan teljes villamos kivitelezése',
    price: null,
    unit: 'projekt',
    type: 'egyedi_fix_ajanlat',
    note: 'Alaprajz, kiállásszám és műszaki tartalom alapján.',
    approved: true,
  },
];

export function formatHungarianPrice(amount: number): string {
  const digits = Math.round(amount).toString();
  const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return `${formatted}\u00A0Ft`;
}
