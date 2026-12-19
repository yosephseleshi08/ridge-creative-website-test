import React from 'react';
import { Check } from 'lucide-react';

export function ProblemSolutionSection() {
  const frictionCards = [
    {
      title: 'The guest chose you — then the checkout changed address bars',
      desc: 'A visitor browses your dining room website, taps Order, and lands on an outside portal that drops your navigation, switches into beverage retail, or removes dish photos.',
    },
    {
      title: 'Menus open as multi-megabyte file downloads on a phone',
      desc: 'A guest standing outside on 4G taps Dinner Menu and gets a 15 MB PDF, a narrow screenshot image, or a Word file requiring pinch-and-zoom.',
    },
    {
      title: 'Prices across your own surfaces disagree',
      desc: 'Your website menu shows one figure while your linked POS ordering page or marketplace listing shows another — creating hesitation before an order is ever placed.',
    },
    {
      title: 'Private dining & catering inquiries drop into a blank mailto draft',
      desc: 'Large-group event inquiries for 20 to 300 guests trigger an unformatted email app draft or a 404 page instead of a structured form.',
    },
  ];

  const untouchedItems = [
    'Your existing POS (Toast, Square, Clover, SpotOn) remains intact',
    'Your kitchen printers and back-of-house ticket flow stay identical',
    'Zero second tablet and zero staff retraining',
    'Your pricing on every channel remains strictly yours',
  ];

  const changesItems = [
    'Ordering layer styled to match your domain and photography',
    'Instant mobile HTML menus without PDF or PNG file downloads',
    'Structured catering & private dining intake form on your domain',
    'Consistent dish names and menu pricing across every link on your site',
  ];

  const mechanics = [
    {
      num: '01.',
      title: 'The Switch Kit (Post-Confirmation Only)',
      desc: 'Once your POS connection is technically confirmed and a first live test order succeeds, we point your Instagram bio link, Google Business Order link, and table QR cards to your verified channel. Never before.',
    },
    {
      num: '02.',
      title: 'The Anti-Dashboard',
      desc: 'Never log into a CMS or wrestle with PDF uploads after a 12-hour shift. Text menu edits, sold-out tags, or price adjustments directly.',
    },
    {
      num: '03.',
      title: 'Dated Change Receipts',
      desc: 'Every time you request a menu change, we update the live page and text you back a timestamped screenshot of the live update so you never have to wonder.',
    },
    {
      num: '04.',
      title: 'Pre-Holiday Sweeps',
      desc: 'Before major holidays and seasonal weekends, we audit your live hours and specials so expired holiday banners never greet guests.',
    },
  ];

  return (
    <section
      id="what-changes"
      className="py-16 sm:py-24 border-t border-slate-800/80 font-dmsans scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-20">
        {/* Block 1: Observable Guest Friction */}
        <div>
          <div className="max-w-3xl mb-10 text-left">
            <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#10b981] mb-2">
              Observable Guest Friction
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-[1.12] text-balance">
              What Your Guest Actually Sees When the Seams Break.
            </h2>
            <p className="text-slate-300 text-base sm:text-lg mt-3 leading-relaxed">
              Your agency built your homepage. Your POS company built its checkout. Neither product is built to keep the transition between them intact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {frictionCards.map((card) => (
              <div
                key={card.title}
                className="bg-[#0b121e] border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-2.5"
              >
                <h3 className="font-playfair font-bold text-lg sm:text-xl text-white leading-snug">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Block 2: Boundary Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
          <div className="bg-[#0b121e] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1 border-b border-slate-800 pb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Boundary Promise
              </p>
              <h3 className="font-playfair font-bold text-2xl text-white">
                What Stays Untouched
              </h3>
            </div>
            <ul className="space-y-3.5">
              {untouchedItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#0b1717] border border-emerald-500/35 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1 border-b border-emerald-500/20 pb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                Ordering Layer Scope
              </p>
              <h3 className="font-playfair font-bold text-2xl text-white">
                What Changes on Your Domain
              </h3>
            </div>
            <ul className="space-y-3.5">
              {changesItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-200">
                  <Check className="w-4 h-4 text-[#10b981] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Block 3: Four Habits Included With Your Ordering Layer */}
        <div>
          <div className="max-w-3xl mb-10 text-left">
            <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#10b981] mb-2">
              What $99/Month Operates
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl font-extrabold text-white leading-[1.12]">
              Four Habits Included With Your Ordering Layer.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {mechanics.map((mech) => (
              <div
                key={mech.num}
                className="bg-[#0b121e] border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-3"
              >
                <span className="font-mono text-lg font-bold text-emerald-400 tabular-nums block">
                  {mech.num}
                </span>
                <h3 className="font-playfair font-bold text-xl text-white">
                  {mech.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {mech.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
