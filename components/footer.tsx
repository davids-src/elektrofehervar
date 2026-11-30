import Link from 'next/link';
import { Logo } from './logo';
import { footerInfoLinks, footerServiceLinks, siteConfig } from '@/lib/site-config';

export function Footer() {
  return (
    <footer className="border-t border-brand-divider bg-brand-navy2">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <Logo className="h-9 w-auto" />
            <p className="max-w-xs text-sm leading-relaxed text-brand-muted">
              Villanyszerelés és elektromos kivitelezés Székesfehérváron és Fejér vármegyében.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Szolgáltatások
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
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Információk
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
          </div>
        </div>

        <div className="mt-10 border-t border-brand-divider pt-6">
          <p className="text-center text-sm text-brand-muted">
            © 2026 Elektro Fehérvár. Minden jog fenntartva.
          </p>
        </div>
      </div>
    </footer>
  );
}
