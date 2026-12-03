import { Phone } from 'lucide-react';
import { CtaButton, PhoneCta } from './cta-button';
import { siteConfig } from '@/lib/site-config';

interface CtaSectionProps {
  title: string;
  text: string;
  buttonLabel?: string;
  trackEventName?: string;
  ctaLocation?: string;
}

export function CtaSection({
  title,
  text,
  buttonLabel = 'Ajánlatot kérek',
  trackEventName,
  ctaLocation = 'bottom_cta',
}: CtaSectionProps) {
  return (
    <section className="border-y border-brand-divider bg-brand-navy2">
      <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brand-muted">{text}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <CtaButton
            href="/kapcsolat"
            trackEventName={trackEventName}
            ctaLocation={ctaLocation}
          >
            {buttonLabel}
          </CtaButton>
          {siteConfig.phone && (
            <PhoneCta variant="secondary" ctaLocation={ctaLocation}>
              <Phone className="h-4 w-4 text-brand-yellow" aria-hidden />
              Telefonálok
            </PhoneCta>
          )}
        </div>
      </div>
    </section>
  );
}
