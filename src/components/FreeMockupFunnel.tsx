import React from 'react';
import { GuestViewForm } from './GuestViewForm';

export function FreeMockupFunnel() {
  return (
    <section
      id="free-mockup"
      className="py-16 sm:py-24 bg-stone-50 text-stone-900 border-t border-stone-200 font-dmsans scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-8">
        <div className="space-y-3 max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-emerald-800">
            48-Hour Custom Preview · $0 Upfront
          </p>

          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-950 tracking-tight leading-[1.1] text-balance">
            See Ordering Framed Inside Your Own Website.
          </h2>

          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Send your website, Instagram, or Google Maps link and where to reach you. I will open it on a phone and build a working preview using your real dishes and menu prices.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <GuestViewForm
            id="main-funnel-form"
            variant="light"
            seamTag="general"
            source="Main Concept Request Funnel - Ridge Creative"
            submitLabel="Show me my guest view →"
            reassuranceText="Concept. No payment collected. No order transmitted. POS connection subject to technical confirmation."
          />
        </div>
      </div>
    </section>
  );
}
