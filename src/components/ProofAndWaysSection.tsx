import React from 'react';
import { Check, Circle, Image } from 'lucide-react';
import { RECEIPT_ROWS } from '../data/siteData';
import { Reveal } from './Reveal';

interface ProofAndWaysSectionProps {
  onCtaClick: () => void;
}

const WORKING_TODAY = [
  'Placing an order',
  'Tax and tip added correctly',
  'Choosing a pickup time',
  'Taking a card payment',
  'Issuing a refund',
];

const NOT_DONE_YET = [
  'A live restaurant using it',
  'Sending orders into Toast — Toast does not allow it',
  'Printing to a kitchen printer',
];

export function ProofAndWaysSection({ onCtaClick }: ProofAndWaysSectionProps) {
  return (
    <>
      {/* Part A — Proof (Midnight dark field) */}
      <section
        id="proof"
        className="midnight-surface text-[#f1f5f9] py-16 sm:py-24 border-t border-white/[0.08]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-[clamp(1.7rem,3.1vw,2.4rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-[#f1f5f9]">
              What I have actually tested
            </h2>
            <p className="text-[15px] sm:text-base font-normal leading-[1.68] text-slate-300">
              Not a promise. A receipt.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Receipt Card on warm paper */}
            <Reveal className="lg:col-span-6">
              <div className="receipt-edge rounded-t-2xl overflow-hidden shadow-2xl">
                <div className="bg-[#faf8f5] text-stone-900 p-6 sm:p-8 space-y-5">
                  <div className="pb-4 border-b border-dashed border-stone-300 space-y-3">
                    <span className="inline-block px-3 py-1 rounded-md bg-[#0b121e] text-emerald-400 font-mono text-[11px] font-semibold uppercase tracking-wider">
                      SQUARE TEST SYSTEM · 17 DECEMBER 2026
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      Payment slip example
                    </p>
                  </div>

                  <div className="font-mono text-sm space-y-2.5 tabular-nums">
                    {RECEIPT_ROWS.map((row) => (
                      <div
                        key={row.label}
                        className={`flex items-baseline justify-between gap-4 ${
                          row.bold
                            ? 'pt-2.5 border-t border-dashed border-stone-300 font-bold text-stone-900 text-[15px]'
                            : 'text-stone-700'
                        }`}
                      >
                        <span className="min-w-0">{row.label}</span>
                        <span className="whitespace-nowrap shrink-0">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="pt-4 border-t border-dashed border-stone-300 text-sm font-normal leading-relaxed text-stone-600">
                    This is what a direct order costs to process. No commission on top. Your card company&apos;s normal fee still applies.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Two lists beside the receipt */}
            <Reveal delayMs={100} className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl bg-[#0b1717] border border-emerald-500/35 p-6 space-y-4">
                <h3 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-emerald-400">
                  Working today
                </h3>
                <ul className="space-y-3">
                  {WORKING_TODAY.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base font-normal text-slate-100"
                    >
                      <Check
                        className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                        strokeWidth={2.6}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#0b121e] border border-slate-800/80 p-6 space-y-4">
                <h3 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-amber-500">
                  Not done yet
                </h3>
                <ul className="space-y-3">
                  {NOT_DONE_YET.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base font-normal text-slate-200"
                    >
                      <Circle
                        className="w-4 h-4 text-amber-500 shrink-0 mt-1"
                        strokeWidth={2.4}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-base font-semibold text-emerald-400 leading-snug">
                That is why you pay nothing until we test it together on your own account.
              </p>
            </Reveal>
          </div>

          {/* Square screenshot drop-in boundary (never crop, mask, or overlay banner) */}
          <Reveal delayMs={140}>
            <div className="rounded-2xl border-2 border-dashed border-slate-700/80 bg-[#0b121e] p-8 sm:p-10 text-center space-y-3">
              <div className="mx-auto w-12 h-12 rounded-xl bg-[#080c14] border border-slate-700 flex items-center justify-center text-emerald-400">
                <Image className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-sm sm:text-base font-bold text-[#f1f5f9]">
                Square test dashboard — sandbox banner visible
              </p>
              <p className="text-xs sm:text-sm font-normal text-slate-400 max-w-lg mx-auto">
                Drop-in frame reserved for the uncropped test dashboard screenshot showing the test-mode banner.
              </p>
            </div>
          </Reveal>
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
            {/* Card A — READY TODAY */}
            <Reveal className="flex">
              <div className="relative flex flex-col justify-between w-full rounded-2xl bg-stone-50 border border-stone-200 p-6 sm:p-8 shadow-sm">
                <div className="space-y-5">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-md bg-[#10b981] text-stone-950 text-xs font-bold uppercase tracking-wider">
                      READY TODAY
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[1.45rem] font-semibold leading-[1.25] tracking-[-0.01em] text-stone-900">
                      Fix what guests run into
                    </h3>
                    <p className="text-sm font-semibold text-emerald-700">
                      Anyone — Toast, Square, Clover, or no online ordering at all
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
                          className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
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
                    $250, once. You see it working before you pay. Add Essential or Managed Care later if you want me to keep it current.
                  </p>

                  <button
                    type="button"
                    onClick={onCtaClick}
                    className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-sm sm:text-base transition-colors cursor-pointer glow-emerald"
                  >
                    Show me my free picture
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Card B — IN TESTING */}
            <Reveal delayMs={100} className="flex">
              <div className="relative flex flex-col justify-between w-full rounded-2xl bg-[#0b121e] text-[#f1f5f9] border border-slate-800/80 p-6 sm:p-8 shadow-xl">
                <div className="space-y-5">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-md bg-slate-800 text-amber-500 text-xs font-bold uppercase tracking-wider">
                      IN TESTING
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[1.45rem] font-semibold leading-[1.25] tracking-[-0.01em] text-[#f1f5f9]">
                      Order on your own website
                    </h3>
                    <p className="text-sm font-semibold text-emerald-400">
                      Restaurants using Square
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {[
                      'A menu and order page on your own website',
                      'Guests stay on your website the whole way',
                      'Orders reach your Square system',
                      'We place one test order together before you pay',
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] font-normal text-slate-200"
                      >
                        <Check
                          className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.6}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-sm font-normal text-slate-400 leading-relaxed">
                    Working in Square&apos;s test system. Not live for a restaurant yet. Clover is next.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.08] space-y-4">
                  <p className="text-sm sm:text-[15px] font-semibold text-[#f1f5f9] leading-snug">
                    Quoted from $399 once when it is ready, plus care if you want it.
                  </p>

                  <button
                    type="button"
                    onClick={onCtaClick}
                    className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-sm sm:text-base transition-colors cursor-pointer glow-emerald"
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
