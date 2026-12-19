import React, { useState } from 'react';
import { CheckCircle2, Loader2, RotateCcw } from 'lucide-react';
import { SeamTag } from '../data/siteData';

interface GuestViewFormProps {
  variant?: 'dark' | 'light';
  seamTag?: SeamTag;
  source: string;
  submitLabel?: string;
  reassuranceText?: string;
  extraPayload?: Record<string, unknown>;
  id?: string;
}

export function GuestViewForm({
  variant = 'dark',
  seamTag = 'general',
  source,
  submitLabel = 'Show me my guest view →',
  reassuranceText = '48-hour custom preview on your real menu and domain framing. No contract. Cancel anytime.',
  extraPayload,
  id,
}: GuestViewFormProps) {
  const [linkInput, setLinkInput] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [submittedLink, setSubmittedLink] = useState('');
  const [submittedContact, setSubmittedContact] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const isLight = variant === 'light';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedLink = linkInput.trim();
    const trimmedContact = contactInput.trim();

    if (!trimmedLink) {
      setError('Paste your website, Instagram, or Google Maps link.');
      return;
    }

    if (!trimmedContact) {
      setError('Enter your email or Instagram handle so I can send your guest view.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/xwllbkpo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          link: trimmedLink,
          contact: trimmedContact,
          seamTag,
          source,
          ...(extraPayload || {}),
          submittedAt: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        setSubmittedLink(trimmedLink);
        setSubmittedContact(trimmedContact);
        setSubmitted(true);
      } else {
        const data = await response.json().catch(() => null);
        if (data && data.errors && data.errors.length > 0) {
          setError(
            `${data.errors.map((err: { message: string }) => err.message).join(', ')} Email yoseph@ridgewebstudio.com if this continues.`
          );
        } else {
          setError('Submission could not be completed right now. Email yoseph@ridgewebstudio.com directly.');
        }
      }
    } catch {
      setError('Network error while sending. Please check your connection or email yoseph@ridgewebstudio.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setLinkInput('');
    setContactInput('');
    setSubmittedLink('');
    setSubmittedContact('');
    setError('');
  };

  if (submitted) {
    return (
      <div
        id={id}
        className={`rounded-2xl p-5 sm:p-6 border text-left space-y-4 ${
          isLight
            ? 'bg-white border-emerald-500/60 text-stone-900 shadow-lg'
            : 'bg-[#0b1717] border-emerald-500/50 text-slate-100 shadow-2xl'
        }`}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className={`w-5 h-5 shrink-0 mt-0.5 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}
          />
          <h4
            className={`font-playfair font-bold text-lg sm:text-xl leading-snug ${
              isLight ? 'text-stone-950' : 'text-white'
            }`}
          >
            Request received. Your guest-view preview is queued.
          </h4>
        </div>

        <div
          className={`rounded-xl p-3.5 text-xs sm:text-sm space-y-1.5 border ${
            isLight
              ? 'bg-stone-50 border-stone-200 text-stone-700'
              : 'bg-[#080c14]/70 border-slate-800 text-slate-300'
          }`}
        >
          <p className="min-w-0">
            <span className="font-semibold">Restaurant inspected:</span>{' '}
            <span className={`font-mono break-all ${isLight ? 'text-emerald-800' : 'text-emerald-300'}`}>
              {submittedLink}
            </span>
          </p>
          <p className="min-w-0">
            <span className="font-semibold">Delivery contact:</span>{' '}
            <span className={`font-mono break-all ${isLight ? 'text-emerald-800' : 'text-emerald-300'}`}>
              {submittedContact}
            </span>
          </p>
        </div>

        <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? 'text-stone-600' : 'text-slate-300'}`}>
          Concept preview delivered in 48 hours. No payment collected, no order transmitted, and POS connection is confirmed before anything goes live. Need to add notes? Email{' '}
          <a
            href="mailto:yoseph@ridgewebstudio.com"
            className={`underline underline-offset-4 font-medium ${
              isLight ? 'text-emerald-800 hover:text-emerald-700' : 'text-emerald-400 hover:text-emerald-300'
            }`}
          >
            yoseph@ridgewebstudio.com
          </a>
          .
        </p>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Submit another restaurant</span>
        </button>
      </div>
    );
  }

  return (
    <div
      id={id}
      className={`rounded-2xl p-4 sm:p-5 border text-left ${
        isLight
          ? 'bg-white border-stone-200 text-stone-900 shadow-lg'
          : 'bg-[#0e1626] border-slate-700/80 text-slate-100 shadow-2xl'
      }`}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="min-w-0">
            <label
              htmlFor={`${id || source}-link`}
              className={`block text-xs font-semibold mb-1.5 ${
                isLight ? 'text-stone-700' : 'text-slate-200'
              }`}
            >
              Website, Instagram, or Google Maps link
            </label>
            <input
              id={`${id || source}-link`}
              name="link"
              type="text"
              value={linkInput}
              onChange={(e) => {
                setLinkInput(e.target.value);
                if (error) setError('');
              }}
              placeholder="yourrestaurant.com or Google Maps link"
              disabled={isSubmitting}
              className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 transition-colors disabled:opacity-60 ${
                isLight
                  ? 'bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-400 focus:border-emerald-600 focus:ring-emerald-600/20'
                  : 'bg-[#080c14] border-slate-700 text-white placeholder:text-slate-400 focus:border-emerald-400 focus:ring-emerald-400/20'
              }`}
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor={`${id || source}-contact`}
              className={`block text-xs font-semibold mb-1.5 ${
                isLight ? 'text-stone-700' : 'text-slate-200'
              }`}
            >
              Where should I send your preview?
            </label>
            <input
              id={`${id || source}-contact`}
              name="contact"
              type="text"
              value={contactInput}
              onChange={(e) => {
                setContactInput(e.target.value);
                if (error) setError('');
              }}
              placeholder="Email or @instagram handle"
              disabled={isSubmitting}
              className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 transition-colors disabled:opacity-60 ${
                isLight
                  ? 'bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-400 focus:border-emerald-600 focus:ring-emerald-600/20'
                  : 'bg-[#080c14] border-slate-700 text-white placeholder:text-slate-400 focus:border-emerald-400 focus:ring-emerald-400/20'
              }`}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-[44px] bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-sm sm:text-base px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition-all glow-emerald cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <span>{submitLabel}</span>
          )}
        </button>

        {error && (
          <p
            role="alert"
            className={`text-xs font-medium ${isLight ? 'text-red-700' : 'text-red-300'}`}
          >
            {error}
          </p>
        )}

        <p className={`text-xs leading-relaxed ${isLight ? 'text-stone-600' : 'text-slate-400'}`}>
          {reassuranceText}
        </p>
      </form>
    </div>
  );
}
