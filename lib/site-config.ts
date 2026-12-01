export const siteConfig = {
  name: 'Elektro Fehérvár',
  domain: 'elektrofehervar.hu',
  url: 'https://elektrofehervar.hu',
  description:
    'Villanyszerelés és elektromos kivitelezés Székesfehérváron és Fejér vármegyében. Lakossági és vállalati elektromos munkák, átlátható ajánlatadással.',
  // Fill these in with the verified company contact details before go-live.
  // They appear on the site, in structured data and in notification e-mails.
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE ?? '',
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL ?? '',
  addressLocality: 'Székesfehérvár',
  addressRegion: 'Fejér vármegye',
  areaServed: ['Székesfehérvár', 'Fejér vármegye'],
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? '',
  },
  legal: {
    companyName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME ?? '',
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
  { href: '/referenciak', label: 'Referenciák' },
  { href: '/rolunk', label: 'Rólunk' },
  { href: '/kapcsolat', label: 'Kapcsolat' },
] as const;

export const footerServiceLinks = [
  { href: '/villanyszereles-szekesfehervar', label: 'Lakossági villanyszerelés' },
  { href: '/villamos-halozat-felujitas', label: 'Hálózatfelújítás' },
  { href: '/elosztoszekreny-kialakitas', label: 'Elosztószekrények' },
  { href: '/villamos-hibakereses', label: 'Hibakeresés' },
  { href: '/ceges-villanyszereles', label: 'Céges villanyszerelés' },
] as const;

export const footerInfoLinks = [
  { href: '/rolunk', label: 'Rólunk' },
  { href: '/referenciak', label: 'Referenciák' },
  { href: '/kapcsolat', label: 'Kapcsolat' },
  { href: '/adatkezeles', label: 'Adatkezelési tájékoztató' },
  { href: '/impresszum', label: 'Impresszum' },
] as const;
