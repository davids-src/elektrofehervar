import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

const routes: Array<{
  path: string;
  priority: number;
  changeFrequency: 'weekly' | 'monthly' | 'yearly';
}> = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/szolgaltatasok', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/villanyszereles-szekesfehervar', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/villamos-hibakereses', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/elosztoszekreny-kialakitas', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/villamos-halozat-felujitas', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/uj-epitesu-ingatlanok', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/ceges-villanyszereles', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/arak', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/rolunk', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/kapcsolat', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/aszf', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/adatkezeles', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/impresszum', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
