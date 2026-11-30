import { CtaButton } from './cta-button';

interface CtaSectionProps {
  title: string;
  text: string;
  buttonLabel?: string;
}

export function CtaSection({ title, text, buttonLabel = 'Ajánlatot kérek' }: CtaSectionProps) {
  return (
    <section className="border-y border-brand-divider bg-brand-navy2">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brand-muted">{text}</p>
        <div className="mt-8">
          <CtaButton href="/kapcsolat">{buttonLabel}</CtaButton>
        </div>
      </div>
    </section>
  );
}
