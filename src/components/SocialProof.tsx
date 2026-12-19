import React from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { getDynamicCaptureDate } from '../data/siteData';

export function SocialProof() {
  const captureDate = getDynamicCaptureDate();

  const scrollToFunnel = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('free-mockup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="proof"
      className="py-16 sm:py-24 bg-white text-stone-900 border-t border-stone-200 font-dmsans scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 5 Cols: Hosted Concept Preview Card */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-stone-50 border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-5 text-left">
              <p className="text-xs font-mono text-emerald-800 font-semibold">
                Hosted Concept Reference · Updated {captureDate}
              </p>

              <h3 className="font-playfair font-extrabold text-2xl sm:text-3xl text-stone-950 leading-snug">
                Inspect a Real Custom Ordering Layer Concept
              </h3>

              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                Built from an existing independent restaurant’s public menu and photography in roughly 24 hours — preserving their POS setup while placing ordering inside their own look and address-bar frame.
              </p>

              <div className="bg-white border border-stone-200 rounded-2xl p-4 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-800">
                  Disclosure
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Uncommissioned concept preview — not a client, no payment collected, no order transmitted. POS connection subject to technical confirmation.
                </p>
              </div>

              <a
                href="https://foreign-grill.ridgewebstudio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Open Hosted Concept Preview</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right 7 Cols: Audit Discipline & Founder Bio */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-5">
            <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-emerald-800">
              Audit Discipline &amp; Direct Accountability
            </p>

            <h2 className="font-playfair font-extrabold text-3xl sm:text-4xl lg:text-5xl text-stone-950 tracking-tight leading-[1.1] text-balance">
              Built by Yoseph Seleshi. One Person From Audit to Support.
            </h2>

            <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
              After manually inspecting over 235 independent U.S. restaurant websites on mobile phones, the same pattern appeared repeatedly: capable kitchens and good websites let down by the handoff between pages, PDFs, and outside checkouts.
            </p>

            <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
              Ridge Creative is intentionally solo. The person who opens your restaurant site on a phone and builds your 48-hour preview is the same person who answers your text when a menu price changes on Friday afternoon — and the same person who texts back a dated screenshot when it is live.
            </p>

            <div className="w-full pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Direct Founder Contact
                </p>
                <a
                  href="mailto:yoseph@ridgewebstudio.com"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-stone-900 hover:text-emerald-800 underline underline-offset-4 break-all transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-emerald-700" />
                  <span>yoseph@ridgewebstudio.com</span>
                </a>
              </div>

              <a
                href="#free-mockup"
                onClick={scrollToFunnel}
                className="min-h-[44px] px-6 py-3 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-sm inline-flex items-center justify-center shrink-0 transition-colors"
              >
                Show me my guest view →
              </a>
            </div>

            <p className="text-xs text-stone-500 leading-relaxed">
              Concept. No payment collected. No order transmitted. POS connection subject to technical confirmation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
