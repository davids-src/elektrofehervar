export const siteConfig = {
  name: 'Elektro Fehérvár',
  domain: 'elektrofehervar.hu',
  url: 'https://elektrofehervar.hu',
  description:
    'Lakossági villanyszerelés Székesfehérváron és Fejér vármegyében: kisebb javítások, hibakeresés, elosztószekrények, hálózatfelújítás és új építésű ingatlanok szerelése.',
  // Fill these in with the verified company contact details before go-live.
  // They appear on the site, in structured data and in notification e-mails.
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE ?? '',
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'fehervar@sirotech.hu',
  addressLocality: 'Székesfehérvár',
  addressRegion: 'Fejér vármegye',
  areaServed: ['Székesfehérvár', 'Fejér vármegye'],
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? '',
  },
  legal: {
    companyName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME || 'SIROTECH Kft.',
    address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? '',
    taxId: process.env.NEXT_PUBLIC_COMPANY_TAX_ID ?? '',
    registrationNumber: process.env.NEXT_PUBLIC_COMPANY_REG_NO ?? '',
    hostingProvider: process.env.NEXT_PUBLIC_HOSTING_PROVIDER ?? '',
    hostingAddress: process.env.NEXT_PUBLIC_HOSTING_ADDRESS ?? '',
  },
} as const;

export const navLinks = [
  { href: '/', label: 'Főoldal' },
  { href: '/szolgaltatasok', label: 'Szolgáltatások' },
  { href: '/rolunk', label: 'Rólunk' },
  { href: '/arak', label: 'Árak' },
  { href: '/kapcsolat', label: 'Kapcsolat' },
] as const;

export const footerServiceLinks = [
  { href: '/villanyszereles-szekesfehervar', label: 'Lakossági villanyszerelés' },
  { href: '/villamos-hibakereses', label: 'Elektromos hibakeresés' },
  { href: '/elosztoszekreny-kialakitas', label: 'Elosztószekrények' },
  { href: '/villamos-halozat-felujitas', label: 'Hálózatfelújítás' },
  { href: '/uj-epitesu-ingatlanok', label: 'Új építésű ingatlanok' },
  { href: '/ceges-villanyszereles', label: 'Céges villanyszerelés' },
] as const;

export const footerInfoLinks = [
  { href: '/rolunk', label: 'Rólunk' },
  { href: '/arak', label: 'Árak' },
  { href: '/kapcsolat', label: 'Kapcsolat' },
  { href: '/aszf', label: 'ÁSZF' },
  { href: '/adatkezeles', label: 'Adatkezelési tájékoztató' },
  { href: '/impresszum', label: 'Impresszum' },
] as const;
