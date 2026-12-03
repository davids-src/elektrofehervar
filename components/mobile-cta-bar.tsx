'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';

export function MobileCtaBar() {
  const pathname = usePathname();
  if (!siteConfig.phone) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2.5 border-t border-brand-divider bg-brand-navy/95 p-3 backdrop-blur md:hidden">
      <a
        href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
        onClick={() =>
          trackEvent('phone_click', {
            page_path: pathname || '/',
            cta_location: 'mobile_cta_bar',
          })
        }
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-divider bg-brand-card px-4 py-3 text-sm font-semibold text-brand-text transition-colors hover:border-brand-yellow hover:text-brand-yellow"
      >
        <Phone className="h-4 w-4 text-brand-yellow" aria-hidden />
        Hívás
      </a>
      <Link
        href="/kapcsolat"
        className="inline-flex items-center justify-center rounded-lg bg-brand-yellow px-4 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-yellow-hover"
      >
        Ajánlatkérés
      </Link>
    </div>
  );
}
