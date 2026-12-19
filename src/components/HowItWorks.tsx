import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RoutePath } from '../data/siteData';

interface HowItWorksProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export function HowItWorks({ onNavigate }: HowItWorksProps) {
  const diagnosisForks: Array<{
    route: Exclude<RoutePath, '/'>;
    kicker: string;
    title: string;
  }> = [
    {
      route: '/the-handoff',
      kicker: 'Seam 01 · Checkout Handoff',
      title: '“My Order button sends guests away.”',
    },
    {
      route: '/menu-on-a-phone',
      kicker: 'Seam 02 · Mobile Menu Format',
      title: '“My menu is hard to use on a phone.”',
    },
    {
      route: '/price-consistency',
      kicker: 'Seam 03 · Cross-Channel Price Parity',
      title: "“My prices don't match everywhere.”",
    },
  ];

  const steps = [
    {
      num: '01.',
      title: 'Send your restaurant link and contact',
      desc: 'Paste your website, Instagram, or Google Maps link into the form on this page along with where to deliver your preview.',
    },
    {
      num: '02.',
      title: 'Inspect your 48-hour guest-view preview',
      desc: 'I open your site on a phone, inspect your menu and handoff, and send a working branded ordering preview for $0.',
    },
    {
      num: '03.',
      title: 'Confirm POS routing before switching links',
      desc: 'Only after technical confirmation and a verified first live test order do we switch your links and start $99/month.',
    },
  ];

  return (
    <>
      {/* Video Walkthrough & 3-Button Self-Diagnosis Fork */}
      <section
        id="video-showcase"
        className="py-16 sm:py-24 border-t border-slate-800/80 bg-[#080c14] font-dmsans scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#10b981] mb-2">
            The 15-Second Walkthrough
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
            Watch the Address Bar.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mt-3 mb-10 leading-relaxed">
            Follow the guest journey from menu tap to bag summary — the restaurant domain, photography, and look stay intact without switching systems.
          </p>

          {/* 16:9 Video Player */}
          <div className="relative w-full aspect-video bg-[#0b121e] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
            <video
              src="https://res.cloudinary.com/yv51pkrh/video/upload/v1793629389/1102_1.mp4"
              poster="/og-address-bar.jpg"
              autoPlay
              muted
              loop
              playsInline
              onLoadedMetadata={(e) => {
                e.currentTarget.currentTime = 0;
              }}
              onTimeUpdate={(e) => {
                const vid = e.currentTarget;
                if (vid.duration && vid.currentTime >= vid.duration - 0.1) {
                  vid.currentTime = 0;
                }
              }}
              className="w-full h-full object-cover block"
            />
          </div>

          <p className="text-xs sm:text-sm text-slate-400 mt-4">
            Concept. No payment collected. No order transmitted. POS connection subject to technical confirmation.
          </p>

          {/* 3-Button Self-Diagnosis Fork */}
          <div className="mt-16 pt-12 border-t border-slate-800/80">
            <p className="text-xs font-bold tracking-widest uppercase text-emerald-400 mb-2">
              Choose What Matches Your Site Today
            </p>
            <h3 className="font-playfair text-2xl sm:text-3xl font-extrabold text-white mb-8">
              Which Guest Seam Do You Want Fixed First?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
              {diagnosisForks.map((item) => (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  className="bg-[#0b121e] hover:bg-[#0f1829] border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all group"
                >
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                      {item.kicker}
                    </p>
                    <h4 className="font-playfair font-bold text-lg sm:text-xl text-white leading-snug">
                      {item.title}
                    </h4>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-300 group-hover:text-emerald-200">
                    <span>Inspect this pattern →</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verification & Launch Steps */}
      <section
        id="how-it-works"
        className="py-16 sm:py-24 border-t border-slate-800/80 bg-[#080c14] font-dmsans scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#10b981] mb-2">
              How Verification &amp; Launch Work
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
              01 to 03. Built Around Your Kitchen Schedule.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-[#0b121e] border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4"
              >
                <span className="font-mono text-xl font-bold text-emerald-400 tabular-nums">
                  {step.num}
                </span>
                <div className="space-y-2">
                  <h3 className="font-playfair font-bold text-xl text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/', 'free-mockup')}
              className="min-h-[44px] bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-sm sm:text-base px-7 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-all glow-emerald cursor-pointer"
            >
              <span>Show me my guest view →</span>
            </button>

            <a
              href="/#guest-check"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'guest-check');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 hover:text-emerald-200 underline underline-offset-4 transition-colors"
            >
              <span>Or run the 12-Point Guest Journey Check first</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
