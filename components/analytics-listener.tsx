'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { trackEvent } from '@/lib/analytics';

const servicePaths = [
  '/villanyszereles-szekesfehervar',
  '/villamos-hibakereses',
  '/elosztoszekreny-kialakitas',
  '/villamos-halozat-felujitas',
  '/uj-epitesu-ingatlanok',
  '/ceges-villanyszereles',
];

export function AnalyticsListener() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackEvent('page_view', { page_path: pathname });
    if (servicePaths.includes(pathname)) {
      trackEvent('service_page_view', { page_path: pathname });
    }
  }, [pathname]);

  return null;
}
