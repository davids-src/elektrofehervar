export type PriceCategoryId =
  | 'kisebb-munkak'
  | 'hibakereses'
  | 'elosztoszekrenyek'
  | 'halozatfelujitas'
  | 'keszulek-bekotes'
  | 'uj-epites';

export interface ApprovedPriceItem {
  id: string;
  categoryId: PriceCategoryId;
  name: string;
  unit: string;
  priceText: string;
  includesMaterial: 'munkadij' | 'anyaggal';
  vatType: 'brutto' | 'netto';
  note?: string;
  approved: boolean;
}

export interface PriceCategoryInfo {
  id: PriceCategoryId;
  title: string;
  description: string;
  factors: string[];
  serviceHref: string;
  serviceLabel: string;
}

export const priceCategories: PriceCategoryInfo[] = [
  {
    id: 'kisebb-munkak',
    title: 'Kisebb szerelési munkák',
    description:
      'Konnektorok, kapcsolók cseréje, új kiállások, lámpatestek felszerelése és kisebb javítások.',
    factors: [
      'A cserélendő vagy felszerelendő szerelvények darabszáma',
      'A meglévő dobozok és vezetékvégek állapota',
      'Az anyagellátás (saját vagy beszerzendő szerelvény)',
    ],
    serviceHref: '/villanyszereles-szekesfehervar',
    serviceLabel: 'Lakossági villanyszerelés',
  },
  {
    id: 'hibakereses',
    title: 'Hibakeresés és javítás',
    description:
      'Lekapcsoló kismegszakítók, nem működő áramkörök, melegedő kötések feltárása és javítása.',
    factors: [
      'A hiba feltárásához szükséges helyszíni vizsgálati idő',
      'Az érintett áramkörök és kötődobozok hozzáférhetősége',
      'A javításhoz szükséges alkatrészek és védelmi eszközök',
    ],
    serviceHref: '/villamos-hibakereses',
    serviceLabel: 'Elektromos hibakeresés',
  },
  {
    id: 'elosztoszekrenyek',
    title: 'Elosztószekrények',
    description:
      'Régi biztosítéktáblák cseréje, új lakáselosztók összeállítása és áramkörök feliratozása.',
    factors: [
      'Az áramkörök száma és az elosztó modulmérete',
      'A beépítendő védelmi eszközök (FI-relé, kismegszakítók, túlfeszültség-védelem)',
      'A meglévő vezetékek állapota és beépítési mód (falon kívüli vagy süllyesztett)',
    ],
    serviceHref: '/elosztoszekreny-kialakitas',
    serviceLabel: 'Elosztószekrény kialakítása',
  },
  {
    id: 'halozatfelujitas',
    title: 'Hálózatfelújítás',
    description:
      'Régi vezetékek cseréje, új áramkörök kialakítása lakásokban és családi házakban.',
    factors: [
      'Az ingatlan alapterülete és a falazat típusa (tégla, panel, vályog, gipszkarton)',
      'A kiépítendő kiállások, kapcsolási pontok és külön áramkörök száma',
      'A bontási, vésési és csövezési munka mennyisége',
    ],
    serviceHref: '/villamos-halozat-felujitas',
    serviceLabel: 'Villamos hálózat felújítása',
  },
  {
    id: 'keszulek-bekotes',
    title: 'Elektromos készülékek bekötése',
    description:
      'Elektromos sütők, főzőlapok és egyéb háztartási nagyfogyasztók szakszerű bekötése.',
    factors: [
      'A készülék teljesítménye és fázisigénye (1 vagy 3 fázis)',
      'A meglévő csatlakozási pont és áramkör megfelelősége',
      'Szükséges-e külön áramkör vagy csatlakozókábel kialakítása',
    ],
    serviceHref: '/villanyszereles-szekesfehervar',
    serviceLabel: 'Készülékbekötés részletei',
  },
  {
    id: 'uj-epites',
    title: 'Új építésű ingatlanok',
    description:
      'Új családi házak és lakóingatlanok teljes körű elektromos hálózatának kiépítése.',
    factors: [
      'Az építészeti alaprajz és a villamos kiállások összesített száma',
      'A külön áramkörök (konyha, fűtés/klíma, kültér) műszaki igényei',
      'A kivitelezés fázisai (alapszerelés, elosztószerelés, szerelvényezés)',
    ],
    serviceHref: '/uj-epitesu-ingatlanok',
    serviceLabel: 'Új építésű ingatlanok',
  },
];

/**
 * Jóváhagyott árlista-tételek.
 * Csak a vállalkozás által jóváhagyott, `approved: true` jelöléssel ellátott
 * tételek jelennek meg a nyilvános árlistában.
 */
export const approvedPriceItems: ApprovedPriceItem[] = [];
