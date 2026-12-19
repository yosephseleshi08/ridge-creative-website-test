import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { STAYS_THE_SAME_ITEMS, WHAT_I_CHANGE_ITEMS } from '../data/siteData';

export function WhatStaysTheSame() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Left card — #0b121e with emerald checks */}
        <div className="rounded-2xl bg-[#0b121e] text-[#f1f5f9] border border-slate-800/80 p-6 sm:p-8 flex flex-col justify-between shadow-lg">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400 mb-5">
              WHAT STAYS THE SAME
            </p>
            <ul className="space-y-4">
              {STAYS_THE_SAME_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base font-normal leading-snug text-slate-100"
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
        </div>

        {/* Right card — bg-stone-50 with emerald arrows */}
        <div className="rounded-2xl bg-stone-50 text-stone-900 border border-stone-200 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 mb-5">
              WHAT I CHANGE
            </p>
            <ul className="space-y-4">
              {WHAT_I_CHANGE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base font-normal leading-snug text-stone-800"
                >
                  <ArrowRight
                    className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="text-center text-sm sm:text-base font-medium text-stone-600">
        Nothing gets replaced. I fix the part your guests touch.
      </p>
    </div>
  );
}
