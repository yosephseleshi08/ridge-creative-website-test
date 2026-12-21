import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { CONTACT_EMAIL, RoutePath } from '../data/siteData';

interface PrivacyPageProps {
  onNavigate: (route: RoutePath) => void;
  onBack?: () => void;
}

export function PrivacyPage({ onNavigate, onBack }: PrivacyPageProps) {
  return (
    <section className="pt-28 pb-20 bg-stone-50 text-stone-900 min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (onBack) {
                onBack();
              } else {
                onNavigate('/');
              }
            }}
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to home</span>
          </a>
        </div>

        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
            PLAIN LANGUAGE
          </p>
          <h1 className="text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-stone-900">
            Privacy
          </h1>
        </header>

        <div className="rounded-2xl bg-white border border-stone-200 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-1.5">
            <h2 className="text-base sm:text-lg font-bold text-stone-900">
              What is collected
            </h2>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-stone-600">
              Your website or Instagram URL, your email or Instagram name, and your self-check score if you take the six-question check.
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-base sm:text-lg font-bold text-stone-900">
              Why
            </h2>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-stone-600">
              To look at your restaurant website on a phone and send your free picture.
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-base sm:text-lg font-bold text-stone-900">
              Who sees it
            </h2>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-stone-600">
              Yoseph Seleshi only. Not shared, not sold.
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-base sm:text-lg font-bold text-stone-900">
              How long
            </h2>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-stone-600">
              Until you ask to delete it via{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <p className="text-sm sm:text-base font-semibold text-stone-900">
              No tracking cookies. No advertising pixels.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
