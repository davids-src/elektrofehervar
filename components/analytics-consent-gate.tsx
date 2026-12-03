'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';

const CONSENT_STORAGE_KEY = 'ef_analytics_consent';

export function AnalyticsConsentGate({ ga4Id }: { ga4Id?: string }) {
  const [status, setStatus] = useState<'loading' | 'granted' | 'denied' | 'unset'>('loading');

  useEffect(() => {
    if (!ga4Id) {
      setStatus('denied');
      return;
    }
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'granted' || saved === 'denied') {
        setStatus(saved);
      } else {
        setStatus('unset');
      }
    } catch {
      setStatus('unset');
    }
  }, [ga4Id]);

  const handleChoice = (choice: 'granted' | 'denied') => {
    setStatus(choice);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage write errors in restricted browsing contexts.
    }
  };

  if (!ga4Id) return null;

  return (
    <>
      {status === 'granted' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ga4Id}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {status === 'unset' && (
        <div
          role="dialog"
          aria-label="Statisztikai sütik kezelése"
          className="fixed inset-x-4 bottom-20 z-40 mx-auto max-w-xl rounded-xl border border-brand-divider bg-brand-card p-4 shadow-lg md:bottom-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-brand-muted">
              A weboldal látogatottságának méréséhez anonim statisztikát (GA4) csak az Ön
              hozzájárulásával használunk.{' '}
              <Link href="/adatkezeles" className="text-brand-yellow underline">
                Adatkezelési tájékoztató
              </Link>
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => handleChoice('denied')}
                className="rounded-lg border border-brand-divider px-3 py-1.5 text-xs font-semibold text-brand-text transition-colors hover:border-brand-yellow hover:text-brand-yellow"
              >
                Elutasítom
              </button>
              <button
                type="button"
                onClick={() => handleChoice('granted')}
                className="rounded-lg bg-brand-yellow px-3 py-1.5 text-xs font-semibold text-brand-navy transition-colors hover:bg-brand-yellow-hover"
              >
                Elfogadom
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
