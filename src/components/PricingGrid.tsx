import React from 'react';
import { Check } from 'lucide-react';

export function PricingGrid() {
  const inventory = [
    'Custom ordering layer styled to match your existing website and domain',
    'Instant mobile HTML menu replacing pinch-zoom PDFs or compressed images',
    'Structured catering & private dining inquiry form instead of raw mailto links',
    'Menu and price updates by text message with dated screenshot receipts',
    'Pre-holiday audit sweeps for hours and seasonal specials',
    'Switch Kit link updates (Instagram bio, Google Business, table QR) after technical POS confirmation and a verified first live test order',
  ];

  const handleRequestClick = () => {
    const target =
      document.getElementById('free-mockup') || document.getElementById('hero-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="offer"
      className="py-16 sm:py-24 border-t border-slate-800/80 font-dmsans scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#10b981]">
            One Straightforward Scope
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
            $0 Setup. $99/Month.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            One complete ordering layer built on top of your existing website and POS — without tiers, setup surprises, or long-term lock-in.
          </p>
        </div>

        {/* Single White Offer Card */}
        <div className="bg-white text-stone-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-stone-200 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left 5 Cols: Flat Price & Terms */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-mono font-semibold text-emerald-800">
                  Capacity: 3 new builds per month
                </p>

                <div className="font-playfair font-extrabold text-3xl sm:text-4xl text-stone-950 tracking-tight tabular-nums">
                  $0 setup · $99 /month
                </div>

                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 sm:p-5 space-y-1.5">
                  <h3 className="font-playfair font-bold text-base text-stone-950">
                    No contracts · Cancel anytime
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    Free 48-hour concept preview on your own menu before you pay anything. Billing begins only after technical POS confirmation and a verified first test order.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleRequestClick}
                  className="w-full min-h-[44px] bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-sm sm:text-base px-6 py-3 rounded-xl flex items-center justify-center transition-all glow-emerald cursor-pointer"
                >
                  Show me my guest view →
                </button>

                <div className="text-center">
                  <a
                    href="mailto:yoseph@ridgewebstudio.com"
                    className="text-xs sm:text-sm text-stone-700 hover:text-emerald-800 font-medium underline underline-offset-4 break-all transition-colors"
                  >
                    Or email yoseph@ridgewebstudio.com
                  </a>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Scope Inventory */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6 lg:border-l lg:border-stone-200 lg:pl-10">
              <div className="space-y-4">
                <h3 className="font-playfair font-bold text-xl sm:text-2xl text-stone-950">
                  Included in Every Build
                </h3>

                <ul className="space-y-3.5">
                  {inventory.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                      <span className="text-sm sm:text-base text-stone-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-stone-500 pt-4 border-t border-stone-200 leading-relaxed">
                Concept. No payment collected. No order transmitted. POS connection subject to technical confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
