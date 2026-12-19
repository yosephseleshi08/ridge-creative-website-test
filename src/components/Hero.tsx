import React, { useEffect, useState } from 'react';
import { LeadForm } from './LeadForm';
import { RidgeLogoMark } from './RidgeLogoMark';

interface HeroProps {
  heroInputRef: React.RefObject<HTMLInputElement | null>;
}

type ProofTab = 'today' | 'with-me';

const PROOF_DATA: Record<
  ProofTab,
  { url: string; chip: string; chipBg: string }
> = {
  today: {
    url: 'order.another-company.com/checkout',
    chip: 'Left your website',
    chipBg: 'bg-stone-800 text-stone-100',
  },
  'with-me': {
    url: 'yourrestaurant.com/order',
    chip: 'Still your website',
    chipBg: 'bg-[#10b981] text-stone-950',
  },
};

function AddressBarProof() {
  const [activeTab, setActiveTab] = useState<ProofTab>('today');
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [typedUrl, setTypedUrl] = useState(PROOF_DATA.today.url);

  // Auto-advance every 4 seconds until the user clicks either tab
  useEffect(() => {
    if (!autoAdvance) return;
    const timer = window.setInterval(() => {
      setActiveTab((prev) => (prev === 'today' ? 'with-me' : 'today'));
    }, 4000);
    return () => window.clearInterval(timer);
  }, [autoAdvance]);

  // Character-by-character URL typing when activeTab changes
  useEffect(() => {
    const fullUrl = PROOF_DATA[activeTab].url;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedUrl(fullUrl);
      return;
    }

    let index = 0;
    setTypedUrl('');
    const interval = window.setInterval(() => {
      index += 1;
      setTypedUrl(fullUrl.slice(0, index));
      if (index >= fullUrl.length) {
        window.clearInterval(interval);
      }
    }, 24);

    return () => window.clearInterval(interval);
  }, [activeTab]);

  const handleTabSelect = (tab: ProofTab) => {
    setAutoAdvance(false);
    setActiveTab(tab);
  };

  const current = PROOF_DATA[activeTab];

  return (
    <div className="w-full max-w-md lg:max-w-lg mx-auto">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400 mb-3">
        SAME TAP. DIFFERENT PLACE.
      </p>

      {/* Two tabs */}
      <div
        role="tablist"
        aria-label="Compare where your Order button sends guests"
        className="inline-flex p-1 rounded-xl bg-[#0b121e] border border-slate-800/80 mb-3"
      >
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'today'}
          onClick={() => handleTabSelect('today')}
          className={`min-h-[44px] px-5 rounded-lg text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
            activeTab === 'today'
              ? 'bg-[#10b981] text-stone-950'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Today
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'with-me'}
          onClick={() => handleTabSelect('with-me')}
          className={`min-h-[44px] px-5 rounded-lg text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
            activeTab === 'with-me'
              ? 'bg-[#10b981] text-stone-950'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          With me
        </button>
      </div>

      {/* Browser chrome card */}
      <div
        role="tabpanel"
        className="rounded-2xl bg-[#faf8f5] text-stone-900 border border-slate-700/80 shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_28px_rgba(16,185,129,0.12)] overflow-hidden"
      >
        {/* Top browser bar */}
        <div className="bg-stone-200 px-4 py-3 border-b border-stone-300 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-stone-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-stone-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>

            <span
              key={activeTab}
              className={`chip-slide-in inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold tracking-wide ${current.chipBg}`}
            >
              {current.chip}
            </span>
          </div>

          <div className="bg-white rounded-lg border border-stone-300 px-3 py-2 min-h-[38px] flex items-center overflow-hidden">
            <span className="font-mono text-xs sm:text-[13px] font-medium text-stone-800 truncate">
              {typedUrl}
              <span className="sr-only">{current.url}</span>
            </span>
          </div>
        </div>

        {/* Browser body */}
        <div className="p-5 sm:p-6 min-h-[228px] flex flex-col justify-center bg-[#faf8f5]">
          {activeTab === 'today' ? (
            <div className="rounded-xl bg-stone-200/70 border border-stone-300 p-6 text-center space-y-3">
              <div className="mx-auto w-24 h-3 rounded bg-stone-300" aria-hidden="true" />
              <p className="text-base sm:text-lg font-bold text-stone-700 font-serif">
                Another company&apos;s page
              </p>
              <div className="space-y-2 pt-2" aria-hidden="true">
                <div className="h-3 w-full rounded bg-stone-300/80" />
                <div className="h-3 w-4/5 mx-auto rounded bg-stone-300/80" />
                <div className="h-9 w-full rounded-lg bg-stone-300 mt-3" />
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-[#0b1717] text-[#f1f5f9] border border-emerald-500/40 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <RidgeLogoMark className="w-6 h-6 shrink-0" strokeColor="#10b981" />
                  <span className="font-bold text-sm tracking-tight text-[#f1f5f9]">
                    Your Restaurant
                  </span>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Order
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium">Cheeseburger</span>
                  <span className="font-mono tabular-nums text-emerald-300">$12</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium">Fries</span>
                  <span className="font-mono tabular-nums text-emerald-300">$4</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium">Iced Tea</span>
                  <span className="font-mono tabular-nums text-emerald-300">$3</span>
                </div>
              </div>

              <div className="pt-1">
                <div className="w-full py-2.5 rounded-lg bg-[#10b981] text-stone-950 text-center text-xs font-bold uppercase tracking-wider">
                  Still on your website
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="mt-3 text-xs font-medium text-slate-400 text-center sm:text-left">
        Example. Made-up restaurant and prices.
      </p>
    </div>
  );
}

export function Hero({ heroInputRef }: HeroProps) {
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

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="md:col-span-7 space-y-5 fade-in-up">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
            FOR INDEPENDENT RESTAURANTS
          </p>

          <h1 className="text-[clamp(1.95rem,3.4vw,2.95rem)] leading-[1.16] font-semibold tracking-[-0.01em] text-[#f1f5f9]">
            I open your website on a phone and show you what&apos;s broken.
          </h1>

          <p className="text-[15px] lg:text-[16.5px] font-normal leading-[1.68] text-slate-300 max-w-[50ch]">
            You get a picture of the exact problem — not a sales pitch. Then I fix it on your own website. Your ordering system, your kitchen and your menu stay the same. One fix is $250. Care starts at $49 a month.
          </p>

          <p className="text-[13px] sm:text-sm font-medium text-emerald-400 font-mono tabular-nums">
            $250 for one fix · care from $49 a month · no contract
          </p>

          <div className="max-w-xl pt-0.5">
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

        {/* Right Column — Address-bar proof */}
        <div className="md:col-span-5 fade-in-up" style={{ animationDelay: '120ms' }}>
          <AddressBarProof />
        </div>
      </div>
    </section>
  );
}
