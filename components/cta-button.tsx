import Link from 'next/link';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';

interface CtaButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function CtaButton({ href, children, variant = 'primary', className }: CtaButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center justify-center rounded-md px-6 py-3 text-[15px] font-semibold uppercase tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        variant === 'primary'
          ? 'bg-brand-yellow text-brand-navy hover:bg-brand-yellow-hover'
          : 'border border-brand-divider bg-transparent text-foreground hover:border-brand-yellow hover:text-brand-yellow',
        className
      )}
    >
      {children}
    </Link>
  );
}

export function PhoneCta({ className }: { className?: string }) {
  if (!siteConfig.phone) return null;
  return (
    <a
      href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
      onClick={() => trackEvent('phone_click')}
      className={cn(
        'inline-flex items-center justify-center rounded-md px-6 py-3 text-[15px] font-semibold uppercase tracking-wide bg-brand-yellow text-brand-navy hover:bg-brand-yellow-hover transition-colors duration-200',
        className
      )}
    >
      {siteConfig.phone}
    </a>
  );
}
