import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PROBLEM_PAGES, RoutePath } from '../data/siteData';
import { PhoneFrame } from './PhoneFrame';
import { RidgeLogoMark } from './RidgeLogoMark';
import { WhatStaysTheSame } from './WhatStaysTheSame';
import { LeadForm } from './LeadForm';

interface ProblemDetailPageProps {
  route: '/the-handoff' | '/menu-on-a-phone' | '/price-consistency';
  onNavigate: (route: RoutePath, hash?: string) => void;
  onBack?: () => void;
}

export function ProblemDetailPage({
  route,
  onNavigate,
  onBack,
}: ProblemDetailPageProps) {
  const data = PROBLEM_PAGES.find((p) => p.route === route) ?? PROBLEM_PAGES[0];

  return (
    <div className="pt-16">
      {/* Hero & Visual Comparison (Midnight dark field) */}
      <section className="midnight-surface text-[#f1f5f9] py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (onBack) {
                  onBack();
                } else {
                  onNavigate('/', 'problems');
                }
              }}
              className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to all three</span>
            </a>

            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400 tabular-nums">
              {data.number} · EXAMPLE
            </p>

            <h1 className="text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.18] font-semibold tracking-[-0.01em] text-[#f1f5f9]">
              {data.pageHeadline}
            </h1>

            <p className="text-[15px] sm:text-base lg:text-[17px] font-normal leading-[1.68] text-slate-300 max-w-[58ch]">
              {data.explanation}
            </p>
          </div>

          {/* Side-by-side phone frames (stacked on mobile) */}
          {route === '/the-handoff' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="space-y-3">
                <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Today
                </p>
                <PhoneFrame url="order.another-company.com" urlTone="bad">
                  <div className="p-4 bg-stone-100 min-h-full space-y-3 text-stone-800">
                    <div className="rounded-lg bg-stone-200 px-3 py-2 text-center text-xs font-bold text-stone-700">
                      Different company logo
                    </div>
                    <div className="rounded-xl bg-white border border-stone-200 p-4 space-y-2.5">
                      <p className="text-sm font-bold text-stone-900">Create an account to order</p>
                      <div className="h-9 rounded-lg bg-stone-100 border border-stone-200" />
                      <div className="h-9 rounded-lg bg-stone-100 border border-stone-200" />
                      <div className="h-10 rounded-lg bg-stone-800 text-white text-xs font-bold flex items-center justify-center">
                        Continue on another website
                      </div>
                    </div>
                    <div className="rounded-lg bg-stone-200/80 border border-stone-300 p-3 text-xs font-semibold text-stone-700 text-center">
                      Your restaurant name is small or missing.
                    </div>
                  </div>
                </PhoneFrame>
              </div>

              <div className="space-y-3">
                <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                  With me
                </p>
                <PhoneFrame url="yourrestaurant.com/order" urlTone="good">
                  <div className="bg-[#faf8f5] min-h-full flex flex-col">
                    <div className="bg-stone-100 text-stone-900 px-4 py-3 flex items-center justify-between border-b border-stone-200">
                      <div className="flex items-center gap-2">
                        <RidgeLogoMark className="w-5 h-5" strokeColor="#047857" />
                        <span className="font-bold text-xs">Your Restaurant</span>
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                        Direct
                      </span>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="rounded-xl bg-white border border-stone-200 p-3 flex justify-between items-center">
                        <span className="text-sm font-bold text-stone-900">Cheeseburger</span>
                        <span className="font-mono text-sm font-semibold text-stone-900 tabular-nums">$12</span>
                      </div>
                      <div className="rounded-xl bg-white border border-stone-200 p-3 flex justify-between items-center">
                        <span className="text-sm font-bold text-stone-900">Fries</span>
                        <span className="font-mono text-sm font-semibold text-stone-900 tabular-nums">$4</span>
                      </div>
                      <div className="rounded-xl bg-white border border-stone-200 p-3 flex justify-between items-center">
                        <span className="text-sm font-bold text-stone-900">Iced Tea</span>
                        <span className="font-mono text-sm font-semibold text-stone-900 tabular-nums">$3</span>
                      </div>
                      <div className="rounded-xl bg-[#0b1717] border border-emerald-500/40 p-3 text-center text-xs font-semibold text-emerald-300">
                        Same logo. Same website. Start to finish.
                      </div>
                    </div>
                  </div>
                </PhoneFrame>
              </div>
            </div>
          )}

          {route === '/menu-on-a-phone' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="space-y-3">
                <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Today
                </p>
                <PhoneFrame url="yourrestaurant.com/menu-file.pdf" urlTone="bad">
                  <div className="p-4 bg-stone-100 min-h-full flex flex-col justify-between gap-3">
                    <div className="relative rounded-lg bg-white border border-stone-300 p-3 flex-1 flex items-center justify-center">
                      <div className="grid grid-cols-3 gap-2 text-[4.5px] leading-tight text-stone-700 opacity-75 select-none font-mono">
                        <div className="space-y-1">
                          <p className="font-bold">STARTERS</p>
                          <p>Garlic Knots .... 7.99</p>
                          <p>Wings (6) ....... 11.25</p>
                          <p>Calamari ........ 13.00</p>
                          <p>Tomato Soup ..... 6.00</p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold">MAINS</p>
                          <p>Classic Burger .. 12.00</p>
                          <p>Chicken Sub ..... 11.00</p>
                          <p>BLT Club ........ 11.50</p>
                          <p>Steak Sub ....... 13.99</p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold">SIDES</p>
                          <p>Fries ........... 4.00</p>
                          <p>Side Salad ...... 5.00</p>
                          <p>Iced Tea ........ 3.00</p>
                          <p>Lemonade ........ 3.50</p>
                        </div>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="pinch-hint rounded-full bg-stone-900/85 text-emerald-400 p-3">
                          <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
                            <path d="M7 25L14 18M14 18H9M14 18V23" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M25 7L18 14M18 14H23M18 14V9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <p className="text-center text-sm font-bold text-stone-900">
                      Pinch to read. Most people don&apos;t.
                    </p>
                  </div>
                </PhoneFrame>
              </div>

              <div className="space-y-3">
                <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                  With me
                </p>
                <PhoneFrame url="yourrestaurant.com/menu" urlTone="good">
                  <div className="p-4 bg-[#faf8f5] min-h-full space-y-2.5">
                    {[
                      { name: 'Cheeseburger', price: '$12', note: 'Grilled patty, cheddar, warm bun.' },
                      { name: 'Fries', price: '$4', note: 'Crisp golden cut with sea salt.' },
                      { name: 'Iced Tea', price: '$3', note: 'Fresh-brewed daily with lemon.' },
                      { name: 'Chicken Sandwich', price: '$11', note: 'Crispy chicken, pickles, slaw.' },
                      { name: 'Side Salad', price: '$5', note: 'Crisp greens and house dressing.' },
                    ].map((dish) => (
                      <div
                        key={dish.name}
                        className="rounded-xl bg-white border border-stone-200 p-3 space-y-0.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-stone-900">{dish.name}</span>
                          <span className="font-mono text-sm font-semibold text-stone-900 tabular-nums">
                            {dish.price}
                          </span>
                        </div>
                        <p className="text-xs font-normal text-stone-600">{dish.note}</p>
                      </div>
                    ))}
                  </div>
                </PhoneFrame>
              </div>
            </div>
          )}

          {route === '/price-consistency' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="space-y-3">
                <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Today
                </p>
                <PhoneFrame url="delivery-app.com/example" urlTone="bad">
                  <div className="p-4 bg-[#faf8f5] min-h-full flex flex-col justify-center gap-4">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl bg-white border border-stone-200 p-3 text-center space-y-1">
                        <p className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
                          Your website
                        </p>
                        <p className="text-xs font-medium text-stone-600">Cheeseburger</p>
                        <p className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
                          $12
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-stone-200 p-3 text-center space-y-1">
                        <p className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
                          The app
                        </p>
                        <p className="text-xs font-medium text-stone-600">Cheeseburger</p>
                        <p className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
                          $15.60
                        </p>
                      </div>
                    </div>
                    <div className="rounded-xl bg-stone-100 border border-stone-200 p-4 text-center font-mono text-sm font-bold text-stone-900 tabular-nums">
                      Same burger. $3.60 apart.
                    </div>
                  </div>
                </PhoneFrame>
              </div>

              <div className="space-y-3">
                <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                  With me
                </p>
                <PhoneFrame url="yourrestaurant.com/menu" urlTone="good">
                  <div className="p-5 bg-[#faf8f5] min-h-full flex flex-col justify-center">
                    <div className="rounded-2xl bg-white border border-stone-200 p-6 text-center space-y-3">
                      <div className="mx-auto w-12 h-12 rounded-full bg-[#10b981] text-stone-950 flex items-center justify-center">
                        <Check className="w-7 h-7" strokeWidth={3} aria-hidden="true" />
                      </div>
                      <p className="text-sm font-semibold text-stone-600">Cheeseburger</p>
                      <p className="text-4xl font-bold font-mono text-stone-900 tabular-nums">
                        $12
                      </p>
                      <p className="text-sm font-bold text-emerald-700">
                        One price, everywhere.
                      </p>
                    </div>
                  </div>
                </PhoneFrame>
              </div>
            </div>
          )}

          <p className="text-center text-xs font-normal text-slate-400">
            Example only. Made-up restaurant and prices.
          </p>
        </div>
      </section>

      {/* Three real-life examples + What stays the same (Pure white / stone-50 contrast) */}
      <section className="bg-white text-stone-900 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
              What this looks like in real life
            </h2>

            <ul className="space-y-4">
              {data.examples.map((example) => (
                <li
                  key={example}
                  className="rounded-2xl bg-stone-50 border border-stone-200 p-5 sm:p-6 flex items-start gap-3.5"
                >
                  <ArrowRight
                    className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  <span className="text-base font-normal leading-relaxed text-stone-800">
                    {example}
                  </span>
                </li>
              ))}
            </ul>

            {data.honestLine && (
              <div className="rounded-2xl bg-stone-50 border border-stone-200 p-5 sm:p-6">
                <p className="text-sm sm:text-base font-medium leading-relaxed text-stone-800">
                  {data.honestLine}
                </p>
              </div>
            )}
          </div>

          <WhatStaysTheSame />
        </div>
      </section>

      {/* Lead Form (Midnight dark field) */}
      <section
        id="page-form"
        className="midnight-surface text-[#f1f5f9] py-16 sm:py-20 border-t border-white/[0.08]"
      >
        <div className="max-w-xl mx-auto px-4 sm:px-6 space-y-6 text-center">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
              FREE PHONE REVIEW
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f1f5f9]">
              Want to see what a guest sees on your site?
            </h2>
            <p className="text-sm sm:text-base font-normal text-slate-300">
              Send me your link. I send you a picture of one real problem within 48 hours.
            </p>
          </div>

          <LeadForm
            id={`form-${route.slice(1)}`}
            sourceRoute={route}
            variant="dark"
            buttonLabel="Show me my free picture"
            underButtonText="Free. No card. I send it in 48 hours."
          />
        </div>
      </section>
    </div>
  );
}
