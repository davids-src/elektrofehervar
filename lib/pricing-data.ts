import type { JobTypeOption } from './types';

export type PriceCategoryId =
  | 'hibakereses-javitas'
  | 'szerelvenyek-vilagitas'
  | 'keszulek-bekotes'
  | 'elosztok-vedelem'
  | 'halozat-kiepites';

export type PriceType =
  | 'fix'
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
  suffix?: string;
  condition?: string;
  display?: string;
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
  pricingType: 'Feladatalapú munkadíj',
  materialCost: 'Külön fizetendő',
  serviceRadiusKm: 30,
  primaryLocation: 'Székesfehérvár',
  serviceArea: 'Székesfehérvár és környéke',
  hourlyPricing: false,
} as const;

export const pricingConditions: string[] = [
  'Az árak lakossági, bruttó forintárak, amelyek tartalmazzák a 27%-os ÁFÁ-t.',
  'A feltüntetett összegek feladatalapú munkadíjak; az anyagköltség, a szerelvények és az egyéb felhasznált termékek minden esetben külön fizetendők.',
  'Az egyes szolgáltatások önállóan is a megadott feladatalapú munkadíjon érhetők el.',
  'Székesfehérváron és 30 km-es körzetében a kiszállás díjmentes (0 Ft).',
  'A „Ft-tól” áraknál a végleges összeg a helyszíni adottságoktól, a hozzáféréstől és a műszaki tartalomtól függ.',
  'Faljavítás, vakolás, festés, különleges rögzítés, nagy magasság és rendkívüli vésési munka nincs az alapárban.',
  'Többletmunkát minden esetben csak előzetes egyeztetés és ügyfél-jóváhagyás után végzünk el.',
  'Nagyobb vagy egyedi munkák esetén helyszíni felmérés alapján írásos, tételes ajánlat készül.',
];

export const priceCategories: PriceCategoryInfo[] = [
  {
    id: 'hibakereses-javitas',
    title: 'Hibakeresés és javítás',
    description:
      'Elektromos hibakeresés Székesfehérváron és környékén: hibás áramkörök, zárlat és FI-relé működésének szakszerű vizsgálata.',
    defaultJobType: 'Elektromos hibakeresés',
    serviceHref: '/villamos-hibakereses',
    serviceLabel: 'Elektromos hibakeresés',
  },
  {
    id: 'szerelvenyek-vilagitas',
    title: 'Szerelvények és világítás',
    description:
      'Konnektorok és kapcsolók cseréje, áthelyezése, új kiállások kialakítása, valamint beltéri és kültéri lámpatestek felszerelése.',
    defaultJobType: 'Konnektor / kapcsoló / lámpa',
    serviceHref: '/villanyszereles-szekesfehervar',
    serviceLabel: 'Villanyszerelés Székesfehérvár',
  },
  {
    id: 'keszulek-bekotes',
    title: 'Háztartási gépek bekötése',
    description:
      'Elektromos sütők, főzőlapok, mosógépek és mosogatógépek szakszerű elektromos bekötése és csatlakoztatása.',
    defaultJobType: 'Elektromos készülék bekötése',
    serviceHref: '/villanyszereles-szekesfehervar',
    serviceLabel: 'Készülékbekötés részletei',
  },
  {
    id: 'elosztok-vedelem',
    title: 'Elosztók és védelem',
    description:
      'Elosztócsere, lakáselosztó átalakítása, kismegszakítók, FI-relé és túlfeszültség-védelem szakszerű kiépítése.',
    defaultJobType: 'Elosztószekrény csere',
    serviceHref: '/elosztoszekreny-kialakitas',
    serviceLabel: 'Elosztószekrények',
  },
  {
    id: 'halozat-kiepites',
    title: 'Elektromos hálózat kiépítése',
    description:
      'Lakás újravezetékezés, családi ház teljes hálózatfelújítása, új áramkörök és új építésű ingatlanok villamos kivitelezése.',
    defaultJobType: 'Elektromos hálózat felújítása',
    serviceHref: '/villamos-halozat-felujitas',
    serviceLabel: 'Hálózatfelújítás',
  },
];

export const approvedPriceItems: ApprovedPriceItem[] = [
  // Hibakeresés és javítás
  {
    id: 'hibafeltaras-1-aramkor',
    categoryId: 'hibakereses-javitas',
    name: 'Elektromos hibafeltárás – 1 hibajelenség / 1 áramkör',
    price: 21900,
    unit: 'alkalom',
    type: 'fix',
    note: 'Egy konkrét hibajelenség és egy érintett áramkör vizsgálata. Az esetleges javítás külön tétel.',
    approved: true,
  },
  {
    id: 'tovabbi-aramkor-vizsgalat',
    categoryId: 'hibakereses-javitas',
    name: 'További áramkör vizsgálata',
    price: 9900,
    unit: 'áramkör',
    type: 'fix',
    approved: true,
  },
  {
    id: 'zarlat-behatarolasa',
    categoryId: 'hibakereses-javitas',
    name: 'Zárlat behatárolása',
    price: 24900,
    unit: 'alkalom',
    type: 'fix',
    approved: true,
  },
  {
    id: 'fi-rele-ellenorzes',
    categoryId: 'hibakereses-javitas',
    name: 'FI-relé működésének ellenőrzése',
    price: 12900,
    unit: 'alkalom',
    type: 'fix',
    note: 'Nem helyettesíti a hivatalos villamos biztonsági felülvizsgálatot.',
    approved: true,
  },

  // Szerelvények és világítás
  {
    id: 'konnektor-vagy-kapcsolo-csere',
    categoryId: 'szerelvenyek-vilagitas',
    name: 'Konnektor vagy kapcsoló cseréje',
    price: 7900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'dupla-konnektor-csere',
    categoryId: 'szerelvenyek-vilagitas',
    name: 'Dupla konnektor cseréje',
    price: 9900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'konnektor-kapcsolo-athelyezes',
    categoryId: 'szerelvenyek-vilagitas',
    name: 'Konnektor vagy kapcsoló áthelyezése',
    price: 16900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'uj-konnektor-kiallas',
    categoryId: 'szerelvenyek-vilagitas',
    name: 'Új konnektor kiállás kialakítása',
    price: 22900,
    unit: 'kiállás',
    type: 'fix_indulo',
    suffix: 'Ft-tól',
    approved: true,
  },
  {
    id: 'egyszeru-lampatest-felszereles',
    categoryId: 'szerelvenyek-vilagitas',
    name: 'Egyszerű lámpatest felszerelése',
    price: 10900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'csillar-felszereles',
    categoryId: 'szerelvenyek-vilagitas',
    name: 'Csillár felszerelése',
    price: 14900,
    unit: 'db',
    type: 'fix_indulo',
    suffix: 'Ft-tól',
    approved: true,
  },
  {
    id: 'sullyesztett-spotlampa-felszereles',
    categoryId: 'szerelvenyek-vilagitas',
    name: 'Süllyesztett spotlámpa felszerelése',
    price: 5900,
    unit: 'db',
    type: 'fix',
    condition: 'Minimum 4 darabos kivitelezés esetén',
    approved: true,
  },
  {
    id: 'kulteri-lampatest-felszereles',
    categoryId: 'szerelvenyek-vilagitas',
    name: 'Kültéri lámpatest felszerelése',
    price: 14900,
    unit: 'db',
    type: 'fix_indulo',
    suffix: 'Ft-tól',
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
    unit: 'együttes munkadíj',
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

  // Elosztók és védelem
  {
    id: 'kismegszakito-csere',
    categoryId: 'elosztok-vedelem',
    name: 'Kismegszakító cseréje',
    price: 10900,
    unit: 'db',
    type: 'fix',
    approved: true,
  },
  {
    id: 'fi-rele-beepites',
    categoryId: 'elosztok-vedelem',
    name: 'FI-relé beépítése',
    price: 24900,
    unit: 'db',
    type: 'fix_indulo',
    suffix: 'Ft-tól',
    approved: true,
  },
  {
    id: 'tulfeszultseg-vedelem',
    categoryId: 'elosztok-vedelem',
    name: 'Túlfeszültség-védelem kiépítése',
    price: 34900,
    unit: 'munkadíj',
    type: 'fix',
    approved: true,
  },
  {
    id: 'lakaseloszto-atalakitas',
    categoryId: 'elosztok-vedelem',
    name: 'Lakáselosztó átalakítása vagy bővítése',
    price: 49900,
    unit: 'munkadíj',
    type: 'fix_indulo',
    suffix: 'Ft-tól',
    approved: true,
  },
  {
    id: 'lakaseloszto-teljes-csere',
    categoryId: 'elosztok-vedelem',
    name: 'Lakáselosztó teljes cseréje',
    price: 99000,
    unit: 'munkadíj',
    type: 'fix_indulo',
    suffix: 'Ft-tól',
    approved: true,
  },
  {
    id: 'uj-lakaseloszto',
    categoryId: 'elosztok-vedelem',
    name: 'Új lakáselosztó kialakítása',
    price: 119000,
    unit: 'munkadíj',
    type: 'fix_indulo',
    suffix: 'Ft-tól',
    approved: true,
  },

  // Elektromos hálózat kiépítése
  {
    id: 'lakas-ujravezetekezes',
    categoryId: 'halozat-kiepites',
    name: 'Lakás teljes újravezetékezése',
    price: 12500,
    unit: 'm²',
    type: 'm2_indulo',
    suffix: 'Ft/m²-től',
    approved: true,
  },
  {
    id: 'csaladi-haz-ujravezetekezes',
    categoryId: 'halozat-kiepites',
    name: 'Családi ház teljes újravezetékezése',
    price: 12000,
    unit: 'm²',
    type: 'm2_indulo',
    suffix: 'Ft/m²-től',
    approved: true,
  },
  {
    id: 'kabelcsatornas-kiepites',
    categoryId: 'halozat-kiepites',
    name: 'Kábelcsatornás vezetékkiépítés',
    price: 7500,
    unit: 'folyóméter',
    type: 'fm_indulo',
    suffix: 'Ft/fm-től',
    approved: true,
  },
  {
    id: 'uj-aramkor',
    categoryId: 'halozat-kiepites',
    name: 'Új elektromos áramkör kialakítása',
    price: 29900,
    unit: 'áramkör',
    type: 'fix_indulo',
    suffix: 'Ft-tól',
    approved: true,
  },
  {
    id: 'uj-epites-teljes-kivitelezes',
    categoryId: 'halozat-kiepites',
    name: 'Új építésű ingatlan teljes villamos kivitelezése',
    price: null,
    unit: 'projekt',
    type: 'egyedi_fix_ajanlat',
    display: 'Egyedi, helyszíni felmérés alapján készített ajánlat',
    approved: true,
  },
];

export function formatHungarianPrice(amount: number): string {
  const digits = Math.round(amount).toString();
  const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return `${formatted}\u00A0Ft`;
}
