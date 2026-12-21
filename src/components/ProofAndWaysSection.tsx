import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { RECEIPT_ROWS } from '../data/siteData';
import { Reveal } from './Reveal';

interface ProofAndWaysSectionProps {
  onCtaClick: () => void;
}

const VERIFIED_ITEMS = [
  'Placing an order',
  'Tax and tip added correctly',
  'Choosing a pickup time',
  'Taking a card payment',
  'Issuing a refund',
];

export function ProofAndWaysSection({ onCtaClick }: ProofAndWaysSectionProps) {
  const [screenshotError, setScreenshotError] = useState(false);

  return (
    <>
      {/* Part A — Proof */}
      <section
        id="proof"
        className="relative overflow-hidden bg-[#111318] text-[#F5EFE3] py-16 sm:py-24 border-t border-[#3A4661]"
      >
        <div
          aria-hidden="true"
          className="proof-ambient-layer pointer-events-none absolute -inset-12 z-0"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-[clamp(1.7rem,3.1vw,2.4rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-[#F5EFE3]">
              Proof from my test build
            </h2>
            <p className="text-[15px] sm:text-base font-normal leading-[1.68] text-[#F5EFE3]/80">
              Not a promise. A receipt.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Receipt Card on cream paper with clean unclipped bottom edge */}
            <Reveal className="lg:col-span-6">
              <div className="rounded-2xl bg-[#F5EFE3] text-[#232C42] border border-[#3A4661] shadow-2xl p-6 sm:p-8 space-y-5">
                <div className="pb-4 border-b border-dashed border-[#3A4661]/30 space-y-3">
                  <span className="inline-block px-3 py-1 rounded-md bg-[#1A2233] border border-[#D4A24C] text-[#D4A24C] font-mono text-[11px] font-semibold uppercase tracking-wider">
                    SQUARE TEST SYSTEM · 17 DECEMBER 2026
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#232C42]/75">
                    Payment slip example
                  </p>
                </div>

                <div className="font-mono text-sm space-y-2.5 tabular-nums">
                  {RECEIPT_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className={`flex items-baseline justify-between gap-4 ${
                        row.bold
                          ? 'pt-2.5 border-t border-dashed border-[#3A4661]/30 font-bold text-[#232C42] text-[15px]'
                          : 'text-[#232C42]/85'
                      }`}
                    >
                      <span className="min-w-0">{row.label}</span>
                      <span className="whitespace-nowrap shrink-0">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="pt-4 border-t border-dashed border-[#3A4661]/30 text-sm font-normal leading-relaxed text-[#232C42]/80">
                  This is what a direct order costs to process. No commission on top. Your card company&apos;s normal fee still applies.
                </p>
              </div>
            </Reveal>

            {/* Verified card beside the receipt */}
            <Reveal delayMs={100} className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl bg-[#1A2233] border border-[#3A4661] p-6 sm:p-7 space-y-4 shadow-xl">
                <h3 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-[#D4A24C]">
                  Verified in Square Test Mode
                </h3>
                <ul className="space-y-3">
                  {VERIFIED_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base font-normal text-[#F7F2E7]"
                    >
                      <Check
                        className="w-5 h-5 text-[#4ADE80] shrink-0 mt-0.5"
                        strokeWidth={2.75}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-base font-semibold text-[#D4A24C] leading-snug">
                That is why your final balance isn&apos;t due until we run a test order together on your own account.
              </p>
            </Reveal>
          </div>

          {/* Square Sandbox screenshot figure (hidden if image fails to load) */}
          {!screenshotError && (
            <Reveal delayMs={140}>
              <figure className="space-y-3">
                <img
                  src="https://i.ibb.co/SX58KrKs/Screenshot-2026-12-17-224203.png"
                  alt="Square Sandbox dashboard showing four test transactions and refund #47KZ"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-lg border border-[#3A4661]"
                  onError={() => setScreenshotError(true)}
                />
                <figcaption className="text-xs sm:text-sm font-normal text-[#F5EFE3]/75 text-center">
                  Square test dashboard — sandbox banner visible. Dec 17, 2026: 4 test transactions, 1 refund (#47KZ).
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>

      {/* Part B — Two ways I can help (Pure white contrast section) */}
      <section className="bg-white text-stone-900 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-[clamp(1.7rem,3.1vw,2.4rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-stone-900">
              Two ways I can help
            </h2>
            <p className="text-[15px] sm:text-base font-normal leading-[1.68] text-stone-600">
              You keep your ordering system either way.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Card A — FAST FIX */}
            <Reveal className="flex">
              <div className="relative flex flex-col justify-between w-full rounded-2xl bg-stone-50 border border-stone-200 p-6 sm:p-8 shadow-sm">
                <div className="space-y-5">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-md bg-[#1A2233] border border-[#D4A24C] text-[#D4A24C] text-xs font-bold uppercase tracking-wider">
                      FAST FIX
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[1.45rem] font-semibold leading-[1.25] tracking-[-0.01em] text-stone-900">
                      Fix what guests run into
                    </h3>
                    <p className="text-sm font-semibold text-[#8A6118]">
                      Toast, Square, Clover, or no ordering
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {[
                      'A menu that is easy to read and tap on a phone',
                      'Your Order button opens the right page, on the food',
                      'A real form for party and catering questions',
                      'Text me a change, get a dated picture back when it is live',
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] font-normal text-stone-800"
                      >
                        <Check
                          className="w-5 h-5 text-[#3F7D5A] shrink-0 mt-0.5"
                          strokeWidth={2.6}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-sm font-normal text-stone-600 leading-relaxed">
                    Guests still pay in your current system. I do not send orders into Toast.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-stone-200 space-y-4">
                  <p className="text-sm sm:text-[15px] font-semibold text-stone-900 leading-snug">
                    $250 total — $100 (40%) to start, $150 once live and approved. Add Essential or Managed Care later if you want ongoing updates.
                  </p>

                  <button
                    type="button"
                    onClick={onCtaClick}
                    className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#D4A24C] hover:bg-[#E0B45F] text-[#1A2233] border border-[#E0B45F]/40 font-bold text-sm sm:text-base transition-colors cursor-pointer"
                  >
                    Show me my free picture
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Card B — DIRECT BUILD */}
            <Reveal delayMs={100} className="flex">
              <div className="relative flex flex-col justify-between w-full rounded-2xl bg-[#0b121e] text-[#f1f5f9] border border-slate-800/80 p-6 sm:p-8 shadow-xl">
                <div className="space-y-5">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-md bg-[#1A2233] border border-[#D4A24C] text-[#D4A24C] text-xs font-bold uppercase tracking-wider">
                      DIRECT BUILD
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[1.45rem] font-semibold leading-[1.25] tracking-[-0.01em] text-[#f1f5f9]">
                      Order on your own website
                    </h3>
                    <p className="text-sm font-semibold text-[#D4A24C]">
                      Square Direct (Sandbox-Verified)
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {[
                      'A menu and order page on your own website',
                      'Guests stay on your website the whole way',
                      'Orders reach your Square system',
                      'We place one test order together before your final balance',
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] font-normal text-slate-200"
                      >
                        <Check
                          className="w-5 h-5 text-[#3F7D5A] shrink-0 mt-0.5"
                          strokeWidth={2.6}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-sm font-normal text-slate-400 leading-relaxed">
                    Verified in Square Sandbox — you run a test order before final balance. No third-party commission.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.08] space-y-4">
                  <p className="text-sm sm:text-[15px] font-semibold text-[#f1f5f9] leading-snug">
                    From $399 — 50% deposit to start, balance after your test order passes, plus optional Care.
                  </p>

                  <button
                    type="button"
                    onClick={onCtaClick}
                    className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#D4A24C] hover:bg-[#E0B45F] text-[#1A2233] border border-[#E0B45F]/40 font-bold text-sm sm:text-base transition-colors cursor-pointer"
                  >
                    Show me my free picture
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
