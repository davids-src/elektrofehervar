'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Logo } from './logo';
import { CtaButton } from './cta-button';
import { navLinks } from '@/lib/site-config';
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

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-brand-divider bg-brand-navy/95 backdrop-blur transition-shadow',
        scrolled && 'shadow-[0_4px_20px_rgba(0,0,0,0.35)]'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo className="h-9 w-auto" />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Fő navigáció">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-[15px] font-medium transition-colors hover:text-brand-yellow',
                pathname === link.href ? 'text-brand-yellow' : 'text-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <CtaButton href="/kapcsolat">Ajánlatot kérek</CtaButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Menü bezárása' : 'Menü megnyitása'}
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground hover:text-brand-yellow lg:hidden"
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
                  'rounded-md px-3 py-2.5 text-base font-medium transition-colors hover:bg-brand-card hover:text-brand-yellow',
                  pathname === link.href ? 'text-brand-yellow' : 'text-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 px-3">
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
