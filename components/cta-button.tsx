'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';

interface CtaButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  trackEventName?: string;
  ctaLocation?: string;
}

export function CtaButton({
  href,
  children,
  variant = 'primary',
  className,
  trackEventName,
  ctaLocation,
}: CtaButtonProps) {
  const pathname = usePathname();

  const handleClick = () => {
    if (trackEventName) {
      trackEvent(trackEventName, {
        page_path: pathname || '/',
        ...(ctaLocation ? { cta_location: ctaLocation } : {}),
      });
    }
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        variant === 'primary'
          ? 'bg-brand-yellow text-brand-navy hover:bg-brand-yellow-hover'
          : 'border border-brand-divider bg-transparent text-brand-text hover:border-brand-yellow hover:text-brand-yellow',
        className
      )}
    >
      {children}
    </Link>
  );
}

interface PhoneCtaProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  ctaLocation?: string;
}

export function PhoneCta({
  children,
  variant = 'secondary',
  className,
  ctaLocation = 'page',
}: PhoneCtaProps) {
  const pathname = usePathname();

  if (!siteConfig.phone) return null;

  return (
    <a
      href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
      onClick={() =>
        trackEvent('phone_click', {
          page_path: pathname || '/',
          cta_location: ctaLocation,
        })
      }
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        variant === 'primary'
          ? 'bg-brand-yellow text-brand-navy hover:bg-brand-yellow-hover'
          : 'border border-brand-divider bg-transparent text-brand-text hover:border-brand-yellow hover:text-brand-yellow',
        className
      )}
    >
      {children ?? siteConfig.phone}
    </a>
  );
}
