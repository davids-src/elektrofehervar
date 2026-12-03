'use client';

import { usePathname } from 'next/navigation';
import { Mail, MapPin, Phone } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { siteConfig } from '@/lib/site-config';

export function ContactLinks() {
  const pathname = usePathname();
  const hasPhone = Boolean(siteConfig.phone);
  const hasEmail = Boolean(siteConfig.email);

  return (
    <div className="space-y-4">
      {hasPhone && (
        <a
          href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
          onClick={() =>
            trackEvent('phone_click', {
              page_path: pathname || '/',
              cta_location: 'contact_sidebar',
            })
          }
          className="flex items-start gap-3 rounded-lg border border-brand-divider bg-brand-card p-5 transition-colors hover:border-brand-yellow/60"
        >
          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
          <div>
            <p className="text-xs font-semibold tracking-wide text-brand-muted">Telefon</p>
            <p className="mt-1 font-semibold text-brand-text">{siteConfig.phone}</p>
          </div>
        </a>
      )}

      {hasEmail && (
        <a
          href={`mailto:${siteConfig.email}`}
          className="flex items-start gap-3 rounded-lg border border-brand-divider bg-brand-card p-5 transition-colors hover:border-brand-yellow/60"
        >
          <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
          <div>
            <p className="text-xs font-semibold tracking-wide text-brand-muted">E-mail</p>
            <p className="mt-1 break-all font-semibold text-brand-text">{siteConfig.email}</p>
          </div>
        </a>
      )}

      <div className="flex items-start gap-3 rounded-lg border border-brand-divider bg-brand-card p-5">
        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
        <div>
          <p className="text-xs font-semibold tracking-wide text-brand-muted">
            Szolgáltatási terület
          </p>
          <p className="mt-1 font-semibold text-brand-text">
            {siteConfig.addressLocality} és környéke ({siteConfig.addressRegion})
          </p>
        </div>
      </div>
    </div>
  );
}
