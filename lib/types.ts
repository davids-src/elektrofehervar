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

export const jobTypeOptions = [
  'Lakossági villanyszerelés',
  'Villamos hálózat felújítása',
  'Elosztószekrény kialakítása',
  'Elektromos hibakeresés',
  'Céges villanyszerelés',
  'Új elektromos kiépítés',
  'Egyéb',
] as const;
