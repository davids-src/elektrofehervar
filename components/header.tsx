'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from './logo';
import { CtaButton } from './cta-button';
import { navLinks, siteConfig } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const phoneHref = siteConfig.phone ? `tel:${siteConfig.phone.replace(/[^+\d]/g, '')}` : '';

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-brand-divider bg-brand-navy/95 backdrop-blur transition-shadow',
        scrolled && 'shadow-md shadow-black/25'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo className="h-9 w-auto sm:h-11" />

        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Fő navigáció">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-[15px] font-medium transition-colors hover:text-brand-yellow',
                pathname === link.href ? 'text-brand-yellow' : 'text-brand-text'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          {phoneHref && (
            <a
              href={phoneHref}
              onClick={() =>
                trackEvent('phone_click', {
                  page_path: pathname || '/',
                  cta_location: 'header_desktop',
                })
              }
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-text transition-colors hover:text-brand-yellow"
            >
              <Phone className="h-4 w-4 text-brand-yellow" aria-hidden />
              <span>{siteConfig.phone}</span>
            </a>
          )}
          <CtaButton href="/kapcsolat" className="px-4 py-2.5 text-sm">
            Ajánlatot kérek
          </CtaButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Menü bezárása' : 'Menü megnyitása'}
          className="inline-flex items-center justify-center rounded-lg p-2 text-brand-text hover:text-brand-yellow lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-divider bg-brand-navy lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4" aria-label="Mobil navigáció">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-brand-card hover:text-brand-yellow',
                  pathname === link.href ? 'text-brand-yellow' : 'text-brand-text'
                )}
              >
                {link.label}
              </Link>
            ))}
            {phoneHref && (
              <a
                href={phoneHref}
                onClick={() =>
                  trackEvent('phone_click', {
                    page_path: pathname || '/',
                    cta_location: 'header_mobile',
                  })
                }
                className="mt-2 inline-flex items-center gap-2.5 rounded-lg border border-brand-divider bg-brand-card px-3.5 py-2.5 text-base font-semibold text-brand-text transition-colors hover:border-brand-yellow hover:text-brand-yellow"
              >
                <Phone className="h-4 w-4 text-brand-yellow" aria-hidden />
                <span>{siteConfig.phone}</span>
              </a>
            )}
            <div className="mt-3">
              <CtaButton href="/kapcsolat" className="w-full">
                Ajánlatot kérek
              </CtaButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
