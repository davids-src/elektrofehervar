'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './logo';
import { footerInfoLinks, footerServiceLinks, siteConfig } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';

export function Footer() {
  const pathname = usePathname();
  const phoneHref = siteConfig.phone ? `tel:${siteConfig.phone.replace(/[^+\d]/g, '')}` : '';

  return (
    <footer className="border-t border-brand-divider bg-brand-navy2">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <Logo className="h-11 w-auto" />
            <p className="max-w-sm text-sm leading-relaxed text-brand-muted">
              Lakossági villanyszerelés és elektromos kivitelezés Székesfehérváron és Fejér
              vármegyében. Kisebb javításoktól a teljes hálózatfelújításig, közvetlen szakmai
              egyeztetéssel.
            </p>
            <div className="space-y-2 pt-1 text-sm text-brand-muted">
              {phoneHref && (
                <div>
                  <a
                    href={phoneHref}
                    onClick={() =>
                      trackEvent('phone_click', {
                        page_path: pathname || '/',
                        cta_location: 'footer',
                      })
                    }
                    className="inline-flex items-center gap-2 font-medium text-brand-text transition-colors hover:text-brand-yellow"
                  >
                    <Phone className="h-4 w-4 text-brand-yellow" aria-hidden />
                    <span>{siteConfig.phone}</span>
                  </a>
                </div>
              )}
              {siteConfig.email && (
                <div>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-brand-yellow"
                  >
                    <Mail className="h-4 w-4 text-brand-yellow" aria-hidden />
                    <span className="break-all">{siteConfig.email}</span>
                  </a>
                </div>
              )}
              <div className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden />
                <span>
                  {siteConfig.addressLocality}, {siteConfig.addressRegion}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-brand-text">
              Lakossági szolgáltatások
            </h3>
            <ul className="space-y-2.5">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-muted transition-colors hover:text-brand-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-brand-text">
              Kapcsolat és jogi információk
            </h3>
            <ul className="space-y-2.5">
              {footerInfoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-muted transition-colors hover:text-brand-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {(siteConfig.legal.companyName || siteConfig.legal.taxId || siteConfig.legal.address) && (
              <div className="mt-6 space-y-1 border-t border-brand-divider pt-4 text-xs text-brand-muted">
                {siteConfig.legal.companyName && <p>{siteConfig.legal.companyName}</p>}
                {siteConfig.legal.address && <p>{siteConfig.legal.address}</p>}
                {siteConfig.legal.taxId && <p>Adószám: {siteConfig.legal.taxId}</p>}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-brand-divider pt-6">
          <p className="text-center text-sm text-brand-muted">
            © 2026 {siteConfig.name}. Minden jog fenntartva.
          </p>
        </div>
      </div>
    </footer>
  );
}
