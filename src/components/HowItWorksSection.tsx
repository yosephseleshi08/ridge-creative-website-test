import React from 'react';
import { Reveal } from './Reveal';
import { WhatStaysTheSame } from './WhatStaysTheSame';

const STEPS = [
  {
    number: '1',
    title: 'Send me your link.',
    body: "That's it. Your website or your Instagram. No card, no call.",
  },
  {
    number: '2',
    title: 'I send you a picture in 48 hours.',
    body: 'I open your website on a phone, find one real problem, and send you a picture of it. You can check it yourself in ten seconds.',
  },
  {
    number: '3',
    title: 'You decide.',
    body: 'If you want it fixed, I do it on your own website. One fix is $250 ($100 to start, $150 once live and approved). Custom builds start from $399 (50% deposit to start, balance after test-order sign-off).',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-white text-stone-900 py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Part A — How it works */}
        <div>
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-[clamp(1.7rem,3.1vw,2.4rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-stone-900">
              How it works
            </h2>
          </Reveal>

          <div className="relative">
            {/* Horizontal connecting emerald line on desktop */}
            <div
              className="hidden md:block absolute top-6 left-[12%] right-[12%] h-[2px] bg-stone-200"
              aria-hidden="true"
            />
            {/* Vertical connecting line on mobile */}
            <div
              className="md:hidden absolute top-6 bottom-6 left-6 w-[2px] bg-stone-200"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
              {STEPS.map((step, index) => (
                <Reveal key={step.number} delayMs={index * 90}>
                  <div className="flex md:flex-col items-start md:items-center text-left md:text-center gap-4">
                    <div className="relative z-10 w-12 h-12 rounded-full bg-[#0b121e] text-emerald-400 border-2 border-[#10b981] flex items-center justify-center font-mono font-bold text-lg shrink-0 tabular-nums shadow-md">
                      {step.number}
                    </div>
                    <div className="space-y-2 pt-1 md:pt-2">
                      <h3 className="text-lg sm:text-[1.2rem] font-semibold leading-[1.3] tracking-[-0.01em] text-stone-900">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] font-normal leading-[1.68] text-stone-600 max-w-sm mx-auto">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Part B — What stays the same */}
        <Reveal>
          <WhatStaysTheSame />
        </Reveal>
      </div>
    </section>
  );
}
