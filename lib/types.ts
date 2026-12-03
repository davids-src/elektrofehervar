export type ReferenceCategory = 'lakossagi' | 'halozatfelujitas' | 'eloszto' | 'ceges';

export interface ReferenceProject {
  id: string;
  title: string;
  location: string | null;
  category: ReferenceCategory;
  description: string;
  image_url: string | null;
  image_alt: string | null;
  completed_at: string | null;
}

export const referenceCategoryLabels: Record<ReferenceCategory, string> = {
  lakossagi: 'Lakossági munkák',
  halozatfelujitas: 'Hálózatfelújítás',
  eloszto: 'Elosztók',
  ceges: 'Céges kivitelezések',
};

export const propertyTypeOptions = [
  'Lakás',
  'Családi ház',
  'Társasház',
  'Üzlet / iroda',
  'Új építésű ingatlan',
  'Egyéb',
] as const;

export type PropertyTypeOption = (typeof propertyTypeOptions)[number];

export const jobTypeOptions = [
  'Konnektor / kapcsoló / lámpa',
  'Kisebb villanyszerelési munka',
  'Elektromos hibakeresés',
  'Elosztószekrény csere',
  'Elektromos hálózat felújítása',
  'Elektromos készülék bekötése',
  'Új építésű ingatlan villanyszerelése',
  'Teljes lakás vagy családi ház villanyszerelése',
  'Egyéb',
] as const;

export type JobTypeOption = (typeof jobTypeOptions)[number];
