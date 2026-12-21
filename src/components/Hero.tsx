import React, { useCallback } from 'react';
import { LeadForm } from './LeadForm';
import { PhoneReviewCard } from './PhoneReviewCard';

interface HeroProps {
  heroInputRef: React.RefObject<HTMLInputElement | null>;
}

export function Hero({ heroInputRef }: HeroProps) {
  const handleRequestReview = useCallback(() => {
    const formEl = document.getElementById('hero-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      heroInputRef.current?.focus({ preventScroll: true });
    }, 360);
  }, [heroInputRef]);

  return (
    <section
      id="top"
      className="relative midnight-surface pt-22 pb-14 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 overflow-hidden"
    >
      {/* Slow radial emerald glow behind the right column */}
      <div
        className="hero-emerald-glow pointer-events-none absolute -top-16 right-[-10%] w-[520px] h-[520px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.05) 45%, rgba(8,12,20,0) 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[700px] lg:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-9 lg:gap-10 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-5 md:text-center lg:text-left fade-in-up">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
            FOR INDEPENDENT RESTAURANTS
          </p>

          <h1 className="text-[clamp(1.95rem,3.4vw,2.95rem)] leading-[1.16] font-semibold tracking-[-0.01em] text-[#f1f5f9]">
            I open your website on a phone and show you what&apos;s broken.
          </h1>

          <p className="text-[15px] lg:text-[16.5px] font-normal leading-[1.68] text-slate-300 max-w-[50ch] md:mx-auto lg:mx-0">
            You get a picture of the exact problem — not a sales pitch. Then I fix it on your own website. Your ordering system, your kitchen and your menu stay the same. One fix is $250. Care starts at $49 a month.
          </p>

          <p className="text-[13px] sm:text-sm font-medium text-emerald-400 font-mono tabular-nums">
            $250 for one fix · care from $49 a month · no contract
          </p>

          <div className="w-full max-w-full lg:max-w-xl pt-0.5 text-left">
            <LeadForm
              id="hero-form"
              sourceRoute="/"
              variant="dark"
              buttonLabel="Show me my free picture"
              underButtonText="Free. No card. I send it in 48 hours."
              websiteInputRef={heroInputRef}
            />
          </div>
        </div>

        {/* Right Column — Auto-playing phone review */}
        <div className="lg:col-span-6 flex justify-center fade-in-up" style={{ animationDelay: '120ms' }}>
          <PhoneReviewCard onRequestReview={handleRequestReview} />
        </div>
      </div>
    </section>
  );
}
