import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import {
  CONTACT_EMAIL,
  FORMSPREE_ENDPOINT,
  LEADS_API_ENDPOINT,
  LEAD_STORAGE_KEY,
} from '../data/siteData';

export interface StoredLeadSubmission {
  website: string;
  contact: string;
  sourceRoute: string;
  submittedAt: string;
  checkScore?: number;
  scoreBand?: string;
  failedQuestions?: string[];
}

function readStoredLead(): StoredLeadSubmission | null {
  try {
    const raw = window.localStorage.getItem(LEAD_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredLeadSubmission;
    if (parsed && typeof parsed.website === 'string' && typeof parsed.contact === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function saveStoredLead(data: StoredLeadSubmission): void {
  try {
    window.localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

function clearStoredLead(): void {
  try {
    window.localStorage.removeItem(LEAD_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export const LEAD_SUBMITTED_EVENT = 'ridge-creative-lead-submitted';

interface LeadFormProps {
  id?: string;
  sourceRoute: string;
  variant?: 'dark' | 'light';
  buttonLabel?: string;
  underButtonText?: string;
  checkScore?: number;
  scoreBand?: string;
  failedQuestions?: string[];
  websiteInputRef?: React.RefObject<HTMLInputElement | null>;
  stacked?: boolean;
}

export function LeadForm({
  id,
  sourceRoute,
  variant = 'dark',
  buttonLabel = 'Show me my free picture',
  underButtonText,
  checkScore,
  scoreBand,
  failedQuestions,
  websiteInputRef,
  stacked = false,
}: LeadFormProps) {
  const [website, setWebsite] = useState('');
  const [contact, setContact] = useState('');
  const [company, setCompany] = useState(''); // hidden honeypot field
  const [websiteError, setWebsiteError] = useState('');
  const [contactError, setContactError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stored, setStored] = useState<StoredLeadSubmission | null>(() => {
    if (typeof window === 'undefined') return null;
    return readStoredLead();
  });

  useEffect(() => {
    const handleSync = (event: Event) => {
      if (event.type === LEAD_SUBMITTED_EVENT) {
        const customEvent = event as CustomEvent<StoredLeadSubmission | null>;
        setStored(customEvent.detail ?? null);
      } else {
        setStored(readStoredLead());
      }
    };

    window.addEventListener(LEAD_SUBMITTED_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(LEAD_SUBMITTED_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const handleResubmit = () => {
    if (stored) {
      setWebsite(stored.website);
      setContact(stored.contact);
    }
    setWebsiteError('');
    setContactError('');
    setSubmitError('');
    clearStoredLead();
    setStored(null);
    window.dispatchEvent(new CustomEvent(LEAD_SUBMITTED_EVENT, { detail: null }));
  };

  const isLight = variant === 'light';

  const buildMailtoHref = () => {
    const subject = encodeURIComponent('Free phone review for my restaurant');
    const lines = [
      `Restaurant website or Instagram: ${website.trim() || '(not added yet)'}`,
      `Send the picture to: ${contact.trim() || '(not added yet)'}`,
      `Page: ${sourceRoute}`,
    ];
    if (typeof checkScore === 'number') {
      lines.push(`Self-check score: ${checkScore} of 6`);
    }
    if (scoreBand) {
      lines.push(`Result: ${scoreBand}`);
    }
    if (failedQuestions && failedQuestions.length > 0) {
      lines.push(`Items marked no: ${failedQuestions.join(' | ')}`);
    }
    const body = encodeURIComponent(lines.join('\n'));
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedWebsite = website.trim();
    const trimmedContact = contact.trim();

    let hasError = false;
    if (!trimmedWebsite) {
      setWebsiteError('Please add your restaurant website or Instagram.');
      hasError = true;
    } else {
      setWebsiteError('');
    }

    if (!trimmedContact) {
      setContactError('Please add your email or Instagram name so I can send it.');
      hasError = true;
    } else {
      setContactError('');
    }

    if (hasError) {
      setSubmitError('');
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    const payload: Record<string, unknown> = {
      website: trimmedWebsite,
      link: trimmedWebsite,
      contact: trimmedContact,
      sourceRoute,
      source: sourceRoute,
      submittedAt: new Date().toISOString(),
      company: company.trim(),
    };

    if (typeof checkScore === 'number') {
      payload.checkScore = checkScore;
    }
    if (scoreBand) {
      payload.scoreBand = scoreBand;
    }
    if (failedQuestions && failedQuestions.length > 0) {
      payload.failedQuestions = failedQuestions.join('; ');
    }

    const markSubmitted = () => {
      const record: StoredLeadSubmission = {
        website: trimmedWebsite,
        contact: trimmedContact,
        sourceRoute,
        submittedAt: String(payload.submittedAt),
        checkScore,
        scoreBand,
        failedQuestions,
      };
      saveStoredLead(record);
      setStored(record);
      window.dispatchEvent(new CustomEvent(LEAD_SUBMITTED_EVENT, { detail: record }));
    };

    try {
      // 1) Try our Cloudflare Pages Function (/api/leads -> instant Telegram alert)
      let delivered = false;
      let shouldFallback = false;

      try {
        const apiRes = await fetch(LEADS_API_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (apiRes.ok) {
          delivered = true;
        } else if (
          apiRes.status === 404 ||
          apiRes.status === 405 ||
          apiRes.status === 502 ||
          apiRes.status === 503
        ) {
          shouldFallback = true;
        }
      } catch {
        shouldFallback = true;
      }

      if (delivered) {
        markSubmitted();
        return;
      }

      // 2) Safe fallback to Formspree before Telegram secrets are added (or in Vite preview)
      if (shouldFallback && !company.trim()) {
        const fallbackPayload = { ...payload };
        delete fallbackPayload.company;

        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(fallbackPayload),
        });

        if (response.ok) {
          markSubmitted();
          return;
        }
      } else if (shouldFallback && company.trim()) {
        markSubmitted();
        return;
      }

      setSubmitError(
        `It did not send. Please try again, or email ${CONTACT_EMAIL}.`
      );
    } catch {
      setSubmitError(
        `It did not send. Please try again, or email ${CONTACT_EMAIL}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (stored) {
    return (
      <div
        id={id}
        role="status"
        aria-live="polite"
        className={`rounded-2xl p-6 border text-left space-y-4 ${
          isLight
            ? 'bg-white border-emerald-500/50 text-stone-900 shadow-lg'
            : 'bg-[#0b1717] border-emerald-500/45 text-[#f1f5f9] shadow-2xl'
        }`}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className={`w-6 h-6 shrink-0 mt-0.5 ${
              isLight ? 'text-emerald-700' : 'text-emerald-400'
            }`}
            aria-hidden="true"
          />
          <h3
            className={`text-xl font-bold tracking-tight ${
              isLight ? 'text-stone-900' : 'text-[#f1f5f9]'
            }`}
          >
            Got it. Your picture is on the way.
          </h3>
        </div>

        <div
          className={`rounded-xl p-4 space-y-2 text-sm border ${
            isLight
              ? 'bg-stone-50 border-stone-200 text-stone-800'
              : 'bg-[#080c14]/70 border-slate-800/80 text-slate-200'
          }`}
        >
          <p className="min-w-0 break-words">
            <span className="font-semibold">Restaurant:</span>{' '}
            <span className="font-mono">{stored.website}</span>
          </p>
          <p className="min-w-0 break-words">
            <span className="font-semibold">I&apos;ll send it to:</span>{' '}
            <span className="font-mono">{stored.contact}</span>
          </p>
        </div>

        <p
          className={`text-sm leading-relaxed ${
            isLight ? 'text-stone-600' : 'text-slate-300'
          }`}
        >
          I look at your site on a phone and send you a picture of one real problem within 48 hours. No card, no charge.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={handleResubmit}
            className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isLight
                ? 'bg-stone-50 hover:bg-stone-100 border-stone-300 text-stone-900'
                : 'bg-[#080c14]/70 hover:bg-[#0f1829] border-slate-700 text-slate-100'
            }`}
          >
            Edit and send again
          </button>

          <p
            className={`text-sm ${
              isLight ? 'text-stone-600' : 'text-slate-300'
            }`}
          >
            Question? Email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={`font-semibold underline underline-offset-4 ${
                isLight
                  ? 'text-emerald-700 hover:text-emerald-800'
                  : 'text-emerald-400 hover:text-emerald-300'
              }`}
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    );
  }

  const websiteId = `${id || sourceRoute}-website`.replace(/[^a-zA-Z0-9-_]/g, '');
  const contactId = `${id || sourceRoute}-contact`.replace(/[^a-zA-Z0-9-_]/g, '');

  return (
    <div
      className={`@container rounded-2xl p-4 sm:p-5 border text-left ${
        isLight
          ? 'bg-white border-stone-200 text-stone-900 shadow-lg'
          : 'bg-[#0e1626] border-slate-800/80 text-[#f1f5f9] shadow-2xl'
      }`}
    >
      <form id={id} onSubmit={handleSubmit} noValidate className="space-y-3.5 text-left">
        <div
          className={
            stacked
              ? 'space-y-3.5'
              : 'grid grid-cols-1 @md:grid-cols-2 gap-3.5 items-start'
          }
        >
          <div className="min-w-0 flex flex-col">
            <label
              htmlFor={websiteId}
              className={`text-[11px] leading-[1.35] font-semibold uppercase tracking-[0.06em] mb-1.5 ${
                stacked ? 'block' : 'block @md:min-h-[2.05rem] @md:flex @md:items-end'
              } ${isLight ? 'text-stone-700' : 'text-slate-300'}`}
            >
              Your restaurant website or Instagram
            </label>
            <input
              ref={websiteInputRef}
              id={websiteId}
              name="website"
              type="text"
              value={website}
              onChange={(e) => {
                setWebsite(e.target.value);
                if (websiteError) setWebsiteError('');
              }}
              placeholder="yourrestaurant.com"
              disabled={isSubmitting}
              aria-invalid={Boolean(websiteError)}
              aria-describedby={websiteError ? `${websiteId}-error` : undefined}
              className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl text-[15px] font-normal border transition-colors disabled:opacity-60 ${
                isLight
                  ? 'bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-400 focus:border-emerald-700'
                  : 'bg-[#080c14] border-slate-700 text-[#f1f5f9] placeholder:text-slate-500 focus:border-[#10b981]'
              }`}
            />
            {websiteError && (
              <p
                id={`${websiteId}-error`}
                role="alert"
                className={`mt-1.5 text-xs font-semibold ${
                  isLight ? 'text-red-700' : 'text-red-300'
                }`}
              >
                {websiteError}
              </p>
            )}
          </div>

          <div className="min-w-0 flex flex-col">
            <label
              htmlFor={contactId}
              className={`text-[11px] leading-[1.35] font-semibold uppercase tracking-[0.06em] mb-1.5 ${
                stacked ? 'block' : 'block @md:min-h-[2.05rem] @md:flex @md:items-end'
              } ${isLight ? 'text-stone-700' : 'text-slate-300'}`}
            >
              Where should I send the picture?
            </label>
            <input
              id={contactId}
              name="contact"
              type="text"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                if (contactError) setContactError('');
              }}
              placeholder="Email or Instagram name"
              disabled={isSubmitting}
              aria-invalid={Boolean(contactError)}
              aria-describedby={contactError ? `${contactId}-error` : undefined}
              className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl text-[15px] font-normal border transition-colors disabled:opacity-60 ${
                isLight
                  ? 'bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-400 focus:border-emerald-700'
                  : 'bg-[#080c14] border-slate-700 text-[#f1f5f9] placeholder:text-slate-500 focus:border-[#10b981]'
              }`}
            />
            {contactError && (
              <p
                id={`${contactId}-error`}
                role="alert"
                className={`mt-1.5 text-xs font-semibold ${
                  isLight ? 'text-red-700' : 'text-red-300'
                }`}
              >
                {contactError}
              </p>
            )}
          </div>
        </div>

        {/* Hidden honeypot field to filter automated bots silently */}
        <input
          type="text"
          name="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        {/* Hidden fields for Formspree context */}
        <input type="hidden" name="sourceRoute" value={sourceRoute} />
        {typeof checkScore === 'number' && (
          <input type="hidden" name="checkScore" value={String(checkScore)} />
        )}
        {scoreBand && <input type="hidden" name="scoreBand" value={scoreBand} />}
        {failedQuestions && failedQuestions.length > 0 && (
          <input type="hidden" name="failedQuestions" value={failedQuestions.join('; ')} />
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-[50px] px-6 py-3.5 rounded-xl bg-[#10b981] hover:bg-[#0da371] active:translate-y-px text-stone-950 font-bold text-base transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed glow-emerald"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
              <span>Sending…</span>
            </>
          ) : (
            <span>{buttonLabel}</span>
          )}
        </button>

        {submitError && (
          <div
            role="alert"
            className={`rounded-xl p-3.5 border text-sm font-medium space-y-1.5 ${
              isLight
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-red-950/50 border-red-500/40 text-red-300'
            }`}
          >
            <p>{submitError}</p>
            <a
              href={buildMailtoHref()}
              className={`inline-block font-semibold underline underline-offset-4 ${
                isLight ? 'text-red-700' : 'text-emerald-300'
              }`}
            >
              Open prefilled email to {CONTACT_EMAIL}
            </a>
          </div>
        )}

        {underButtonText && (
          <p
            className={`text-sm font-normal ${
              isLight ? 'text-stone-600' : 'text-slate-400'
            }`}
          >
            {underButtonText}
          </p>
        )}
      </form>
    </div>
  );
}
