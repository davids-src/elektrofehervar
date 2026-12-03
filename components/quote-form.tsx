'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { AlertCircle, CheckCircle2, FileText, Loader2, Paperclip, Trash2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { quoteRequestSchema } from '@/lib/quote-schema';
import { jobTypeOptions, propertyTypeOptions } from '@/lib/types';

interface UploadedAttachment {
  fileName: string;
  fileType: string;
  fileSize: number;
  data: string;
}

const MAX_FILES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function QuoteForm() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pagePath = pathname || '/kapcsolat';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [jobType, setJobType] = useState<string>('');
  const [preferredTime, setPreferredTime] = useState('');
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [attachments, setAttachments] = useState<UploadedAttachment[]>([]);

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  const formStartedRef = useRef(false);
  const submitLockRef = useRef(false);
  const prefilledRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (prefilledRef.current) return;
    const munka = searchParams.get('munka');
    const tetel = searchParams.get('tetel');
    if (munka && (jobTypeOptions as readonly string[]).includes(munka)) {
      setJobType(munka);
    }
    if (tetel) {
      setDescription(`Kiválasztott tétel az árlistából: ${tetel}\n\nRészletek: `);
    }
    if (munka || tetel) {
      prefilledRef.current = true;
    }
  }, [searchParams]);

  const handleFormStart = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackEvent('quote_form_start', { page_path: pagePath });
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    handleFormStart();
    setUploadError(null);

    const remainingSlots = MAX_FILES - attachments.length;
    if (files.length > remainingSlots) {
      setUploadError(`Legfeljebb ${MAX_FILES} fájl csatolható.`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setUploading(true);
    const newlyUploaded: UploadedAttachment[] = [];

    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        setUploadError(`A(z) "${file.name}" fájl túl nagy (maximum 5 MB engedélyezett).`);
        continue;
      }

      const formData = new FormData();
      formData.append('file', file);

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
        const json = (await res.json()) as {
          ok?: boolean;
          attachment?: UploadedAttachment;
          error?: string;
        };

        if (!res.ok || !json.ok || !json.attachment) {
          setUploadError(json.error ?? `A(z) "${file.name}" feltöltése nem sikerült.`);
          continue;
        }
        newlyUploaded.push(json.attachment);
      } catch {
        setUploadError(`Hálózati hiba a(z) "${file.name}" feltöltése közben.`);
      }
    }

    if (newlyUploaded.length > 0) {
      setAttachments((prev) => [...prev, ...newlyUploaded]);
      trackEvent('attachment_upload', {
        page_path: pagePath,
        job_type: jobType || 'unspecified',
      });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
    setUploading(false);
  };

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitLockRef.current || submitting || uploading) return;

    setSubmitStatus('idle');
    setServerError(null);
    setFieldErrors({});

    const payload = {
      name,
      email,
      phone,
      city,
      jobType,
      propertyType,
      preferredTime,
      description,
      consent,
      website,
      attachments: attachments.length > 0 ? attachments : undefined,
    };

    trackEvent('quote_form_submit', {
      page_path: pagePath,
      job_type: jobType || 'unspecified',
    });

    const clientCheck = quoteRequestSchema.safeParse(payload);
    if (!clientCheck.success) {
      setFieldErrors(clientCheck.error.flatten().fieldErrors);
      setSubmitStatus('error');
      trackEvent('quote_form_error', {
        page_path: pagePath,
        job_type: jobType || 'unspecified',
      });
      return;
    }

    submitLockRef.current = true;
    setSubmitting(true);
    try {
      const response = await fetch('/api/quote-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clientCheck.data),
      });

      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!response.ok || result.ok !== true) {
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        setServerError(result.error ?? null);
        setSubmitStatus('error');
        trackEvent('quote_form_error', {
          page_path: pagePath,
          job_type: clientCheck.data.jobType,
        });
        return;
      }

      trackEvent('quote_form_success', {
        page_path: pagePath,
        job_type: clientCheck.data.jobType,
      });
      setSubmitStatus('success');
      setName('');
      setPhone('');
      setEmail('');
      setCity('');
      setPropertyType('');
      setJobType('');
      setPreferredTime('');
      setDescription('');
      setConsent(false);
      setWebsite('');
      setAttachments([]);
      formStartedRef.current = false;
    } catch {
      setSubmitStatus('error');
      trackEvent('quote_form_error', {
        page_path: pagePath,
        job_type: jobType || 'unspecified',
      });
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-brand-divider bg-brand-navy px-3.5 py-2.5 text-[15px] text-brand-text placeholder:text-brand-muted/60 focus:border-brand-yellow focus:outline-none focus:ring-1 focus:ring-brand-yellow';

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleFormStart}
      noValidate
      className="rounded-xl border border-brand-divider bg-brand-card p-6 sm:p-8"
    >
      {/* Honeypot field against automated bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="quote-website">Weboldal</label>
        <input
          id="quote-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {submitStatus === 'success' && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-lg border border-brand-yellow/60 bg-brand-navy2 p-4 text-sm leading-relaxed"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
          <div>
            <p className="font-semibold text-brand-text">Köszönjük a megkeresést!</p>
            <p className="mt-1 text-brand-muted">
              Az ajánlatkérése megérkezett. A megadott elérhetőségen egyeztetjük Önnel a munka
              további részleteit.
            </p>
          </div>
        </div>
      )}

      {submitStatus === 'error' && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-lg border border-destructive/70 bg-brand-navy2 p-4 text-sm leading-relaxed"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden />
          <div>
            <p className="text-brand-text">
              {serverError ||
                'Az ajánlatkérés elküldése nem sikerült. Kérjük, ellenőrizze a mezőket, vagy vegye fel velünk a kapcsolatot telefonon.'}
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="block text-sm font-medium text-brand-text">
            Név <span className="text-brand-yellow">*</span>
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Teljes név"
            className={inputClass}
          />
          {fieldErrors.name?.[0] && (
            <p className="mt-1 text-xs text-destructive">{fieldErrors.name[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-sm font-medium text-brand-text">
            Telefonszám <span className="text-brand-yellow">*</span>
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+36 30 123 4567"
            className={inputClass}
          />
          {fieldErrors.phone?.[0] && (
            <p className="mt-1 text-xs text-destructive">{fieldErrors.phone[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="quote-email" className="block text-sm font-medium text-brand-text">
            E-mail cím <span className="text-xs font-normal text-brand-muted">(opcionális)</span>
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="pelda@email.hu"
            className={inputClass}
          />
          {fieldErrors.email?.[0] && (
            <p className="mt-1 text-xs text-destructive">{fieldErrors.email[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="quote-city" className="block text-sm font-medium text-brand-text">
            Település <span className="text-brand-yellow">*</span>
          </label>
          <input
            id="quote-city"
            name="city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="pl. Székesfehérvár"
            className={inputClass}
          />
          {fieldErrors.city?.[0] && (
            <p className="mt-1 text-xs text-destructive">{fieldErrors.city[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="quote-property-type" className="block text-sm font-medium text-brand-text">
            Ingatlan típusa <span className="text-xs font-normal text-brand-muted">(opcionális)</span>
          </label>
          <select
            id="quote-property-type"
            name="propertyType"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className={inputClass}
          >
            <option value="">Válasszon ingatlantípust...</option>
            {propertyTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.propertyType?.[0] && (
            <p className="mt-1 text-xs text-destructive">{fieldErrors.propertyType[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="quote-job-type" className="block text-sm font-medium text-brand-text">
            Milyen munkára van szüksége? <span className="text-brand-yellow">*</span>
          </label>
          <select
            id="quote-job-type"
            name="jobType"
            required
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className={inputClass}
          >
            <option value="">Válasszon munkatípust...</option>
            {jobTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.jobType?.[0] && (
            <p className="mt-1 text-xs text-destructive">{fieldErrors.jobType[0]}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="quote-preferred-time" className="block text-sm font-medium text-brand-text">
          Tervezett munkavégzés időpontja{' '}
          <span className="text-xs font-normal text-brand-muted">(opcionális)</span>
        </label>
        <input
          id="quote-preferred-time"
          name="preferredTime"
          type="text"
          value={preferredTime}
          onChange={(e) => setPreferredTime(e.target.value)}
          placeholder="pl. a következő hetekben / egyeztetés szerint"
          className={inputClass}
        />
        {fieldErrors.preferredTime?.[0] && (
          <p className="mt-1 text-xs text-destructive">{fieldErrors.preferredTime[0]}</p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="quote-description" className="block text-sm font-medium text-brand-text">
          A munka rövid leírása <span className="text-brand-yellow">*</span>
        </label>
        <textarea
          id="quote-description"
          name="description"
          rows={5}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Írja le röviden, milyen problémát tapasztal vagy milyen villanyszerelési munkára van szüksége."
          className={inputClass}
        />
        {fieldErrors.description?.[0] && (
          <p className="mt-1 text-xs text-destructive">{fieldErrors.description[0]}</p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="quote-attachments" className="block text-sm font-medium text-brand-text">
          Fényképek csatolása{' '}
          <span className="text-xs font-normal text-brand-muted">(opcionális)</span>
        </label>
        <p className="mt-1 text-xs text-brand-muted">
          Maximum {MAX_FILES} fájl (JPG, PNG, WebP vagy PDF, fájlonként legfeljebb 5 MB).
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <label
            htmlFor="quote-attachments"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-brand-divider bg-brand-navy px-4 py-2 text-sm font-medium text-brand-text transition-colors hover:border-brand-yellow hover:text-brand-yellow"
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin text-brand-yellow" aria-hidden />
            ) : (
              <Paperclip className="h-4 w-4 text-brand-yellow" aria-hidden />
            )}
            {uploading ? 'Feltöltés...' : 'Fényképek vagy PDF kiválasztása'}
          </label>
          <input
            ref={fileInputRef}
            id="quote-attachments"
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,application/pdf"
            disabled={uploading || attachments.length >= MAX_FILES}
            onChange={handleFileChange}
            className="sr-only"
          />
        </div>
        {uploadError && <p className="mt-2 text-xs text-destructive">{uploadError}</p>}
        {attachments.length > 0 && (
          <ul className="mt-3 space-y-2">
            {attachments.map((file, idx) => (
              <li
                key={`${file.fileName}-${idx}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-brand-divider bg-brand-navy px-3 py-2 text-sm"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <FileText className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden />
                  <span className="truncate">{file.fileName}</span>
                  <span className="shrink-0 text-xs text-brand-muted">
                    ({formatFileSize(file.fileSize)})
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => removeAttachment(idx)}
                  aria-label={`${file.fileName} eltávolítása`}
                  className="text-brand-muted transition-colors hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-brand-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded border-brand-divider bg-brand-navy text-brand-yellow focus:ring-brand-yellow"
          />
          <span>
            Elolvastam az{' '}
            <Link href="/adatkezeles" className="text-brand-yellow underline hover:text-brand-yellow-hover">
              Adatkezelési tájékoztatót
            </Link>
            , és hozzájárulok a megadott adatok kezeléséhez az ajánlatkérés megválaszolása
            céljából. <span className="text-brand-yellow">*</span>
          </span>
        </label>
        {fieldErrors.consent?.[0] && (
          <p className="mt-1 text-xs text-destructive">{fieldErrors.consent[0]}</p>
        )}
      </div>

      <div className="mt-7">
        <button
          type="submit"
          disabled={submitting || uploading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-yellow px-6 py-3.5 text-[15px] font-semibold text-brand-navy transition-colors hover:bg-brand-yellow-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {submitting ? 'Küldés folyamatban...' : 'Ajánlatkérés elküldése'}
        </button>
      </div>
    </form>
  );
}
