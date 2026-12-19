import React, { useState } from 'react';
import { Lock, ArrowDown, Mail } from 'lucide-react';
import { GuestViewForm } from './GuestViewForm';
import { getDynamicCaptureDate } from '../data/siteData';

export function Hero() {
  const [proofView, setProofView] = useState<'exit' | 'layer'>('layer');
  const captureDate = getDynamicCaptureDate();

  const scrollToSeamDemo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('seam-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 overflow-hidden font-dmsans scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Headline, Subheadline, 2-Field Form, Secondary Links */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#10b981]">
              Ordering layer · Your domain · Your POS stays
            </p>

            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.08] text-balance">
              Keep your POS. Make ordering feel like your restaurant.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              I add an ordering layer to the website you already have. Your POS, kitchen, menu and prices stay exactly as they are. $0 setup, $99/month.
            </p>

            <div className="w-full">
              <GuestViewForm
                id="hero-form"
                variant="dark"
                seamTag="general"
                source="Hero Guest View Form - Ridge Creative"
                submitLabel="Show me my guest view →"
                reassuranceText="48-hour custom preview on your real menu and domain framing. No contract. Cancel anytime."
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
              <a
                href="#seam-demo"
                onClick={scrollToSeamDemo}
                className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-medium underline underline-offset-4 transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                <span>Inspect the guest-journey simulator ↓</span>
              </a>

              <a
                href="mailto:yoseph@ridgewebstudio.com"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white font-mono text-xs underline underline-offset-4 transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                <span>yoseph@ridgewebstudio.com</span>
              </a>
            </div>
          </div>

          {/* Right Column: Address-Bar Proof Object */}
          <div className="lg:col-span-6 w-full">
            <div className="bg-[#0b121e] border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                    Address-Bar Proof Object
                  </p>
                  <h2 className="font-playfair font-bold text-xl sm:text-2xl text-white mt-0.5">
                    Same tap. Different destination.
                  </h2>
                </div>

                {/* Tab Switcher */}
                <div
                  role="tablist"
                  aria-label="Compare ordering destination"
                  className="inline-grid grid-cols-2 gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={proofView === 'exit'}
                    onClick={() => setProofView('exit')}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      proofView === 'exit'
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Current Exit
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={proofView === 'layer'}
                    onClick={() => setProofView('layer')}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      proofView === 'layer'
                        ? 'bg-[#10b981] text-stone-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Ridge Layer
                  </button>
                </div>
              </div>

              {/* Chrome Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 pt-1">
                <span>Step 1: Guest taps &quot;Order&quot; on homepage</span>
                <span className="tabular-nums">Captured {captureDate}</span>
              </div>

              {/* Simulated Browser Chrome + Screen */}
              <div className="rounded-2xl overflow-hidden border border-slate-700/80 bg-[#080c14]">
                {/* URL Bar */}
                <div className="bg-slate-900/90 border-b border-slate-800 px-3 py-2.5 flex items-center gap-2 min-w-0">
                  <Lock
                    className={`w-3.5 h-3.5 shrink-0 ${
                      proofView === 'layer' ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  />
                  <span
                    className={`font-mono text-xs truncate ${
                      proofView === 'layer' ? 'text-emerald-300 font-semibold' : 'text-slate-300'
                    }`}
                  >
                    {proofView === 'exit'
                      ? 'order.thirdparty-portal.com/checkout/menu-842'
                      : 'yourrestaurant.com/order'}
                  </span>
                </div>

                {/* Body */}
                {proofView === 'exit' ? (
                  <div className="p-4 sm:p-5 bg-[#0b121e] space-y-3.5 text-left">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                        External Checkout Portal
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        Left yourrestaurant.com
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#0e1626] border border-slate-800 p-3.5 flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="font-playfair font-bold text-sm text-white">
                          Default Category: Beverages &amp; Retail Bottles
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Dinner mains sit below fold; dish photography missing.
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-700 px-2 py-1 rounded-md shrink-0">
                        No img
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#0e1626] border border-slate-800 p-3.5 flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="font-playfair font-bold text-sm text-white">
                          Your Site Navigation Removed
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Hours, private dining, and brand look disappear on handoff.
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-700 px-2 py-1 rounded-md shrink-0">
                        Exit
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 sm:p-5 bg-[#faf8f5] text-stone-900 space-y-3.5 text-left">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-stone-900">
                        Your Restaurant · Direct Menu
                      </span>
                      <span className="text-[11px] font-mono text-emerald-800 font-semibold">
                        Same domain · Same POS
                      </span>
                    </div>

                    <div className="rounded-xl bg-white border border-stone-200 p-3.5 flex items-start justify-between gap-3 shadow-xs">
                      <div className="space-y-1">
                        <h3 className="font-playfair font-bold text-sm text-stone-950">
                          Mains Loaded First · Tappable Mobile HTML
                        </h3>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          Real kitchen photos, your existing menu prices, zero PDF downloads.
                        </p>
                      </div>
                      <span className="text-xs font-mono font-bold text-stone-900 bg-stone-100 border border-stone-200 px-2.5 py-1 rounded-md shrink-0 tabular-nums">
                        $24.00
                      </span>
                    </div>

                    <div className="rounded-xl bg-white border border-stone-200 p-3.5 flex items-start justify-between gap-3 shadow-xs">
                      <div className="space-y-1">
                        <h3 className="font-playfair font-bold text-sm text-stone-950">
                          Your POS Stays Underneath
                        </h3>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          Existing kitchen flow and staff routine remain unchanged.
                        </p>
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md shrink-0">
                        Verified pre-launch
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Honesty Card Disclosure */}
              <p className="text-xs text-slate-400 leading-relaxed pt-1">
                Concept. No payment collected. No order transmitted. POS connection subject to technical confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
