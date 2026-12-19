import React from 'react';
import { PROBLEM_PAGES, RoutePath } from '../data/siteData';
import { Reveal } from './Reveal';

interface ProblemsSectionProps {
  onNavigate: (route: RoutePath) => void;
}

function ProblemIllustration({ number }: { number: string }) {
  if (number === '01') {
    return (
      <svg
        viewBox="0 0 180 96"
        fill="none"
        className="w-full h-24"
        aria-hidden="true"
      >
        <rect
          x="10"
          y="10"
          width="160"
          height="76"
          rx="12"
          fill="#faf8f5"
          stroke="#d6d3d1"
        />
        {/* Small house (your website) */}
        <path d="M32 48L48 34L64 48V68H32V48Z" fill="#0b121e" />
        <rect x="44" y="54" width="8" height="14" fill="#10b981" />
        {/* Departing arrow */}
        <path
          d="M72 52H112"
          stroke="#78716c"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
        <path
          d="M104 44L114 52L104 60"
          stroke="#78716c"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Different building (another website) */}
        <rect x="124" y="28" width="28" height="40" rx="2" fill="#a8a29e" />
        <rect x="130" y="35" width="5" height="6" fill="#faf8f5" />
        <rect x="141" y="35" width="5" height="6" fill="#faf8f5" />
        <rect x="130" y="47" width="5" height="6" fill="#faf8f5" />
        <rect x="141" y="47" width="5" height="6" fill="#faf8f5" />
        <rect x="135" y="58" width="6" height="10" fill="#1c1917" />
      </svg>
    );
  }

  if (number === '02') {
    return (
      <svg
        viewBox="0 0 180 96"
        fill="none"
        className="w-full h-24"
        aria-hidden="true"
      >
        <rect
          x="10"
          y="10"
          width="160"
          height="76"
          rx="12"
          fill="#faf8f5"
          stroke="#d6d3d1"
        />
        {/* Phone outline */}
        <rect x="64" y="16" width="52" height="64" rx="8" fill="#0d131f" />
        <rect x="70" y="24" width="40" height="48" rx="3" fill="#ffffff" />
        {/* Tiny unreadable menu lines */}
        <rect x="74" y="30" width="14" height="2" rx="1" fill="#1c1917" fillOpacity="0.35" />
        <rect x="74" y="35" width="32" height="1.5" rx="0.75" fill="#1c1917" fillOpacity="0.25" />
        <rect x="74" y="39" width="28" height="1.5" rx="0.75" fill="#1c1917" fillOpacity="0.25" />
        <rect x="74" y="43" width="30" height="1.5" rx="0.75" fill="#1c1917" fillOpacity="0.25" />
        <rect x="74" y="50" width="16" height="2" rx="1" fill="#1c1917" fillOpacity="0.35" />
        <rect x="74" y="55" width="32" height="1.5" rx="0.75" fill="#1c1917" fillOpacity="0.25" />
        <rect x="74" y="59" width="24" height="1.5" rx="0.75" fill="#1c1917" fillOpacity="0.25" />
        {/* Pinch-zoom diagonal arrows */}
        <path
          d="M42 66L58 50M58 50H48M58 50V60"
          stroke="#047857"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M138 30L122 46M122 46H132M122 46V36"
          stroke="#047857"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 96"
      fill="none"
      className="w-full h-24"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="10"
        width="160"
        height="76"
        rx="12"
        fill="#faf8f5"
        stroke="#d6d3d1"
      />
      {/* Left tag: $12 */}
      <rect x="28" y="28" width="54" height="40" rx="8" fill="#0b121e" />
      <circle cx="38" cy="38" r="3" fill="#10b981" />
      <text
        x="55"
        y="55"
        textAnchor="middle"
        fill="#f1f5f9"
        fontSize="14"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        $12
      </text>
      {/* Right tag: $15.60 */}
      <rect
        x="98"
        y="28"
        width="54"
        height="40"
        rx="8"
        fill="#ffffff"
        stroke="#78716c"
        strokeWidth="2"
      />
      <circle cx="108" cy="38" r="3" fill="#78716c" />
      <text
        x="125"
        y="55"
        textAnchor="middle"
        fill="#1c1917"
        fontSize="11"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        $15.60
      </text>
      {/* Warning badge */}
      <circle cx="90" cy="48" r="11" fill="#f59e0b" />
      <text
        x="90"
        y="52.5"
        textAnchor="middle"
        fill="#1c1917"
        fontSize="13"
        fontWeight="800"
        fontFamily="DM Sans, sans-serif"
      >
        !
      </text>
    </svg>
  );
}

export function ProblemsSection({ onNavigate }: ProblemsSectionProps) {
  return (
    <section
      id="problems"
      className="bg-stone-50 text-stone-900 py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
          <h2 className="text-[clamp(1.7rem,3.1vw,2.4rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-stone-900">
            Does this happen at your restaurant?
          </h2>
          <p className="text-[15px] sm:text-base font-normal leading-[1.68] text-stone-600">
            Three things I find on almost every restaurant website. Tap one to see it.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROBLEM_PAGES.map((item, index) => (
            <Reveal key={item.route} delayMs={index * 90}>
              <a
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className="group flex flex-col h-full bg-white border border-stone-200 rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(15,23,42,0.08)] hover:border-emerald-600/40"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-sm font-bold tracking-wider text-emerald-700 tabular-nums">
                    {item.number}
                  </span>
                </div>

                <div className="mb-5">
                  <ProblemIllustration number={item.number} />
                </div>

                <h3 className="text-lg sm:text-[1.2rem] font-semibold leading-[1.3] tracking-[-0.01em] text-stone-900 mb-3">
                  {item.cardHeadline}
                </h3>

                <p className="text-sm sm:text-[15px] font-normal leading-relaxed text-stone-600 mb-6 flex-1">
                  {item.cardBody}
                </p>

                <span className="inline-flex items-center min-h-[44px] text-sm font-bold text-emerald-700 group-hover:text-emerald-800 transition-colors">
                  See this →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
