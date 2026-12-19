import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  GUEST_CHECKLIST_ITEMS,
  GuestChecklistItem,
  getDynamicCaptureDate,
  getScoreBand,
} from '../data/siteData';
import { GuestViewForm } from './GuestViewForm';

const GROUPS: Array<GuestChecklistItem['group']> = [
  'The Handoff',
  'Menu on a Phone',
  'Price & Intake Consistency',
];

export function GuestJourneyCheck() {
  const [checkedIds, setCheckedIds] = useState<number[]>([]);
  const captureDate = getDynamicCaptureDate();

  const toggleItem = (id: number) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const score = checkedIds.length;
  const band = getScoreBand(score);
  const progressPercent = Math.round((score / GUEST_CHECKLIST_ITEMS.length) * 100);
  const uncheckedItems = GUEST_CHECKLIST_ITEMS.filter(
    (item) => !checkedIds.includes(item.id)
  ).map((item) => item.prompt);

  return (
    <section
      id="guest-check"
      className="py-16 sm:py-24 border-t border-slate-800/80 bg-[#080c14] font-dmsans scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl mb-12 text-left space-y-3">
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#10b981]">
            Self-Audit · Instant Score Without Contact
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
            The 12-Point Guest Journey Check
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Open your own restaurant link on your phone and check off what passes today. Your guest-journey score updates live below with no form required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Interactive 12-Point Checklist */}
          <div className="lg:col-span-7 bg-[#0b121e] border border-slate-800 rounded-3xl p-5 sm:p-7 space-y-8 text-left">
            {GROUPS.map((group) => {
              const items = GUEST_CHECKLIST_ITEMS.filter((item) => item.group === group);
              return (
                <div key={group} className="space-y-3">
                  <h3 className="font-playfair font-bold text-lg sm:text-xl text-emerald-300 border-b border-slate-800 pb-2">
                    {group}
                  </h3>

                  <div className="space-y-2.5">
                    {items.map((item) => {
                      const isChecked = checkedIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-pressed={isChecked}
                          className={`w-full text-left rounded-2xl p-4 border transition-colors flex items-start gap-3.5 cursor-pointer ${
                            isChecked
                              ? 'bg-[#0b1717] border-emerald-500/50'
                              : 'bg-[#080c14]/60 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isChecked
                                ? 'bg-[#10b981] border-[#10b981] text-stone-950'
                                : 'bg-transparent border-slate-600 text-transparent'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>

                          <div className="space-y-1 min-w-0">
                            <p className="text-sm sm:text-base font-semibold text-white leading-snug">
                              {item.prompt}
                            </p>
                            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 5 Cols: Sticky Live Score Band + Optional Report Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6 text-left">
            {/* Live Score Panel */}
            <div className="bg-[#0b121e] border border-slate-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-400">
                <span>Live Guest-Side Score</span>
                <span className="tabular-nums">{captureDate}</span>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <div className="font-playfair font-extrabold text-3xl sm:text-4xl text-white tabular-nums">
                  {score} / 12 passed
                </div>
              </div>

              {/* Progress Meter */}
              <div
                className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={score}
                aria-valuemin={0}
                aria-valuemax={12}
                aria-label="Guest journey checks passed"
              >
                <div
                  className="h-full bg-[#10b981] transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="pt-2 border-t border-slate-800 space-y-1.5">
                <h3 className="font-playfair font-bold text-lg text-emerald-300">
                  {band.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {band.summary}
                </p>
              </div>
            </div>

            {/* Optional Annotated Report Form */}
            <div className="bg-[#0e1626] border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="space-y-1.5">
                <h3 className="font-playfair font-bold text-xl text-white">
                  Want an Annotated Screenshot Report?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Optional: enter your restaurant link and contact below. I will inspect every unchecked item on a phone and send screenshots of what your guests see.
                </p>
              </div>

              <GuestViewForm
                id="guest-check-form"
                variant="dark"
                seamTag="general"
                source="The 12-Point Guest Journey Check - Annotated Report"
                submitLabel="Send my annotated report →"
                reassuranceText="Contact is only used to deliver your screenshot report. Zero spam, zero sales calls."
                extraPayload={{
                  checkScore: `${score}/12`,
                  scoreBand: band.title,
                  uncheckedItems,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
