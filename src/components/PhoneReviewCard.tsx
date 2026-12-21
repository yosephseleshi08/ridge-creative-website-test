import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, FileText } from 'lucide-react';
import { RidgeLogoMark } from './RidgeLogoMark';

interface PhoneReviewCardProps {
  onRequestReview: () => void;
}

type ReviewPhase = 'idle' | 'running' | 'done';

const STEP_DURATION_MS = 5000;
const TOTAL_CHECKS = 4;
const RIDGE_HEADER_LOGO_URL = 'https://i.ibb.co/8Dp46NRW/asset-17964221518582sebzodpu.jpg';

interface CheckStep {
  index: number;
  url: string;
  caption: string;
  shortTitle: string;
  shortFinding: string;
}

const CHECK_STEPS: CheckStep[] = [
  {
    index: 0,
    url: 'examplekitchen.com/menu',
    caption: 'Menu opens as a PDF. Guests pinch and zoom.',
    shortTitle: 'Menu',
    shortFinding: 'opens as a PDF',
  },
  {
    index: 1,
    url: 'order.another-company.com',
    caption: "Order button opens another company's page.",
    shortTitle: 'Order button',
    shortFinding: "opens another company's page",
  },
  {
    index: 2,
    url: 'examplekitchen.com/menu',
    caption: 'Same burger, two prices.',
    shortTitle: 'Prices',
    shortFinding: '$14.00 and $16.50 for the same burger',
  },
  {
    index: 3,
    url: 'examplekitchen.com/events',
    caption: 'Party requests open an email. No date or guest count.',
    shortTitle: 'Party requests',
    shortFinding: 'email link, no date or guest count',
  },
];

function CheckScreenPreview({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    return (
      <div className="space-y-2.5">
        <div className="relative rounded-xl border border-[#1f1f1f]/15 bg-white p-2.5 shadow-sm">
          <div className="grid grid-cols-3 gap-1.5 text-[4.5px] leading-[1.35] font-mono text-[#524B42] select-none">
            <div className="space-y-1">
              <p className="font-bold text-[#171717]">STARTERS</p>
              <p>Garlic Bread ... 7.00</p>
              <p>Wings (6) ...... 11.50</p>
              <p>Soup ........... 6.00</p>
              <p>Calamari ....... 13.00</p>
              <p>House Salad .... 6.50</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-[#171717]">MAINS</p>
              <p>Cheeseburger ... 14.00</p>
              <p>Chicken Wrap ... 12.50</p>
              <p>Pasta .......... 15.00</p>
              <p>Grilled Fish ... 18.00</p>
              <p>Steak Sub ...... 14.50</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-[#171717]">SIDES</p>
              <p>Fries .......... 4.50</p>
              <p>Coleslaw ....... 4.00</p>
              <p>Iced Tea ....... 3.00</p>
              <p>Lemonade ....... 3.50</p>
              <p>Pie Slice ...... 6.50</p>
            </div>
          </div>

          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            aria-hidden="true"
          >
            <div className="phone-pinch-hint rounded-full bg-[#171717]/85 text-[#d5a039] p-2 border border-[#d5a039]/50 shadow-md">
              <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5">
                <path
                  d="M7 25L14 18M14 18H9M14 18V23"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M25 7L18 14M18 14H23M18 14V9"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-[#1f1f1f]/[0.05] border border-[#1f1f1f]/10 px-2.5 py-1.5">
          <FileText className="w-3.5 h-3.5 text-[#7A5416] shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium text-[#1f1f1f] tabular-nums">
            Dinner-Menu.pdf · 2.4 MB
          </span>
        </div>
      </div>
    );
  }

  if (stepIndex === 1) {
    return (
      <div className="rounded-xl bg-[#E5E3DE] border border-[#1f1f1f]/15 p-3 space-y-2">
        <div className="rounded-lg bg-[#D3D1CC] px-2.5 py-1.5 flex items-center justify-between gap-2">
          <span className="font-sans text-xs font-bold text-[#1f1f1f]">
            Another Company
          </span>
          <span className="font-mono text-[10px] text-[#3E3A34]">External</span>
        </div>

        <div className="rounded-lg bg-[#F4F3F0] border border-[#1f1f1f]/12 p-3 space-y-2">
          <p className="font-sans text-xs font-semibold text-[#1f1f1f]">
            Third-party ordering page
          </p>
          <div className="h-2 w-full rounded bg-[#D3D1CC]" aria-hidden="true" />
          <div className="h-2 w-4/5 rounded bg-[#D3D1CC]" aria-hidden="true" />
          <div className="h-7 w-full rounded-md bg-[#B8B5AF] mt-1" aria-hidden="true" />
        </div>

        <p className="font-sans text-[11px] font-medium text-[#3E3A34] text-center">
          Different company name at the top.
        </p>
      </div>
    );
  }

  if (stepIndex === 2) {
    return (
      <div className="space-y-2">
        <div className="rounded-xl bg-white border border-[#1f1f1f]/15 p-3 space-y-1">
          <p className="font-sans text-xs font-medium text-[#524B42]">
            On the website
          </p>
          <div className="flex items-baseline justify-between gap-2 text-sm font-semibold text-[#171717]">
            <span>Cheeseburger</span>
            <span className="font-mono tabular-nums">$14.00</span>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-[#1f1f1f]/15 p-3 space-y-1">
          <p className="font-sans text-xs font-medium text-[#524B42]">
            In a delivery app
          </p>
          <div className="flex items-baseline justify-between gap-2 text-sm font-semibold text-[#171717]">
            <span>Cheeseburger</span>
            <span className="font-mono tabular-nums">$16.50</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="rounded-lg bg-white border border-[#1f1f1f]/15 px-3 py-2 space-y-0.5">
        <p className="font-sans text-[11px] font-medium text-[#524B42]">
          For private parties, email us:
        </p>
        <p className="font-mono text-[11px] font-semibold text-[#3E6C99] underline underline-offset-2 break-all">
          events@examplekitchen.com
        </p>
      </div>

      <div className="rounded-xl bg-white border border-[#1f1f1f]/15 p-2.5 space-y-1.5">
        <div>
          <p className="font-sans text-[10px] font-semibold uppercase tracking-wider text-[#524B42] mb-1">
            Name
          </p>
          <div className="h-6 rounded-md bg-[#fbf8f1] border border-[#1f1f1f]/20" aria-hidden="true" />
        </div>
        <div>
          <p className="font-sans text-[10px] font-semibold uppercase tracking-wider text-[#524B42] mb-1">
            Message
          </p>
          <div className="h-9 rounded-md bg-[#fbf8f1] border border-[#1f1f1f]/20" aria-hidden="true" />
        </div>
        <p className="font-sans text-[10px] font-medium text-[#7A5416]">
          No date field · No guest count field
        </p>
      </div>
    </div>
  );
}

function RidgeReportLogo() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="w-11 h-11 rounded-md border border-[#7A5416]/30 bg-[#171717] p-0.5 flex items-center justify-center overflow-hidden shrink-0"
    >
      {imgFailed ? (
        <RidgeLogoMark className="w-6 h-6" strokeColor="#d5a039" />
      ) : (
        <img
          src={RIDGE_HEADER_LOGO_URL}
          alt=""
          className="w-full h-full object-contain rounded-sm"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      )}
    </div>
  );
}

export function PhoneReviewCard({ onRequestReview }: PhoneReviewCardProps) {
  const [phase, setPhase] = useState<ReviewPhase>('idle');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [elapsedMs, setElapsedMs] = useState<number>(0);

  const stepRef = useRef<number>(0);
  const elapsedRef = useRef<number>(0);
  const lastFrameRef = useRef<number | null>(null);

  const checkedDate = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date()),
    []
  );

  // Single requestAnimationFrame loop active only while phase === 'running'
  useEffect(() => {
    if (phase !== 'running') {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      } else {
        const dt = Math.min(now - lastFrameRef.current, 120);
        lastFrameRef.current = now;

        const nextElapsed = elapsedRef.current + dt;
        if (nextElapsed >= STEP_DURATION_MS) {
          if (stepRef.current >= TOTAL_CHECKS - 1) {
            elapsedRef.current = STEP_DURATION_MS;
            setElapsedMs(STEP_DURATION_MS);
            setPhase('done');
            return;
          }
          const nextStep = stepRef.current + 1;
          stepRef.current = nextStep;
          elapsedRef.current = 0;
          setStepIndex(nextStep);
          setElapsedMs(0);
        } else {
          elapsedRef.current = nextElapsed;
          setElapsedMs(nextElapsed);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [phase]);

  const startReview = () => {
    stepRef.current = 0;
    elapsedRef.current = 0;
    lastFrameRef.current = null;
    setStepIndex(0);
    setElapsedMs(0);
    setPhase('running');
  };

  const handleContinue = () => {
    elapsedRef.current = 0;
    lastFrameRef.current = null;
    setElapsedMs(0);

    if (stepRef.current >= TOTAL_CHECKS - 1) {
      setPhase('done');
      return;
    }

    const nextStep = stepRef.current + 1;
    stepRef.current = nextStep;
    setStepIndex(nextStep);
  };

  const currentStep = CHECK_STEPS[stepIndex];
  const progress =
    phase === 'running'
      ? Math.max(0, Math.min(1, elapsedMs / STEP_DURATION_MS))
      : phase === 'done'
        ? 1
        : 0;

  const addressUrl =
    phase === 'running' ? currentStep.url : 'examplekitchen.com';

  return (
    <div
      className="w-full max-w-[304px] mx-auto"
      aria-label="Interactive phone review for Example Kitchen"
    >
      {/* Standalone phone hardware frame */}
      <div className="rounded-[42px] bg-[#171717] p-2.5 border border-[#d5a039]/45 shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
        {/* Top speaker pill / notch */}
        <div className="flex justify-center pt-1 pb-2" aria-hidden="true">
          <div className="w-[88px] h-[18px] rounded-full bg-[#1f1f1f] border border-[#f6f1e8]/[0.08]" />
        </div>

        {/* Inner screen */}
        <div className="rounded-[30px] bg-[#fbf8f1] overflow-hidden border border-[#1f1f1f]/20">
          {/* Static status bar */}
          <div
            className="px-4 py-1.5 bg-[#fbf8f1] border-b border-[#1f1f1f]/10 flex items-center justify-between text-[10px] font-mono font-semibold text-[#171717] tabular-nums"
            aria-hidden="true"
          >
            <span>9:41</span>
            <span>LTE · 100%</span>
          </div>

          {/* Live address bar + thin gold progress bar */}
          <div className="px-3 py-2 bg-[#EFECE5] border-b border-[#1f1f1f]/12 space-y-1.5">
            <div className="rounded-lg bg-white border border-[#1f1f1f]/15 px-2.5 py-1.5 flex items-center gap-1.5 overflow-hidden">
              <span
                className="w-2 h-2 rounded-full bg-[#C4643C] shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium text-[#171717] truncate">
                {addressUrl}
              </span>
            </div>

            <div
              className="h-1 w-full rounded-full bg-[#1f1f1f]/12 overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="h-full bg-[#d5a039]"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>

          {/* Phone screen content */}
          <div className="phone-screen-scroll min-h-[364px] max-h-[410px] overflow-y-auto bg-[#fbf8f1] text-[#171717] p-4 flex flex-col">
            {phase === 'idle' && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-6">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A5416]">
                  4 quick checks
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-serif text-[1.6rem] font-semibold text-[#171717] leading-tight">
                    Example Kitchen
                  </h3>
                  <p className="font-sans text-sm text-[#524B42] leading-snug max-w-[205px] mx-auto">
                    See what a phone review checks.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startReview}
                  className="phone-review-focus w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#d5a039] hover:bg-[#E0B45F] text-[#171717] font-sans font-bold text-sm transition-colors cursor-pointer"
                >
                  Start the check
                </button>
              </div>
            )}

            {phase === 'running' && (
              <div
                key={stepIndex}
                className="flex-1 flex flex-col justify-between gap-2.5 fade-in-up"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-sm font-semibold text-[#171717]">
                      Example Kitchen
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold text-[#7A5416] tabular-nums whitespace-nowrap">
                      Check {stepIndex + 1} of {TOTAL_CHECKS}
                    </span>
                  </div>

                  <CheckScreenPreview stepIndex={stepIndex} />
                </div>

                <div className="space-y-2 pt-1">
                  <div className="rounded-lg bg-[#1f1f1f]/[0.05] border-l-[3px] border-l-[#C4643C] px-3 py-2">
                    <p className="font-sans text-[12px] font-medium leading-snug text-[#171717]">
                      {currentStep.caption}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleContinue}
                      className="phone-review-focus min-h-[38px] px-3.5 rounded-lg bg-[#1f1f1f] hover:bg-[#2d2d2d] text-[#f6f1e8] inline-flex items-center gap-1 font-sans text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>{stepIndex === TOTAL_CHECKS - 1 ? 'View report' : 'Continue'}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#d5a039]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {phase === 'done' && (
              <div className="flex-1 flex flex-col justify-between gap-3 fade-in-up">
                {/* Perforated / dashed ticket receipt */}
                <div className="rounded-xl border border-dashed border-[#7A5416]/45 bg-white/80 p-3 space-y-2.5">
                  <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-dashed border-[#171717]/20">
                    <div className="space-y-0.5 min-w-0">
                      <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#7A5416] block">
                        Phone Check Report
                      </span>
                      <h3 className="font-serif text-[1.15rem] font-semibold text-[#171717] leading-tight">
                        Example Kitchen
                      </h3>
                      <p className="font-mono text-[10.5px] font-medium text-[#3E6C99] tabular-nums">
                        Checked on a phone · {checkedDate}
                      </p>
                    </div>
                    <RidgeReportLogo />
                  </div>

                  <ol className="space-y-2 text-[11.5px] leading-snug">
                    {CHECK_STEPS.map((item, idx) => (
                      <li key={item.shortTitle} className="flex items-start gap-2">
                        <span className="font-mono text-[10.5px] font-bold text-[#C4643C] tabular-nums shrink-0 mt-0.5">
                          {idx + 1}.
                        </span>
                        <span className="text-[#171717]">
                          <span className="font-semibold">{item.shortTitle}</span>
                          <span className="text-[#524B42]"> — {item.shortFinding}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={onRequestReview}
                    className="phone-review-focus w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#d5a039] hover:bg-[#E0B45F] text-[#171717] font-sans font-bold text-xs sm:text-[13px] transition-colors cursor-pointer"
                  >
                    Get my free phone review
                  </button>

                  <button
                    type="button"
                    onClick={startReview}
                    className="phone-review-focus w-full min-h-[34px] text-center font-sans text-xs font-semibold text-[#7A5416] hover:text-[#171717] underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Run check again
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom home indicator */}
        <div className="flex justify-center pt-2.5 pb-1" aria-hidden="true">
          <div className="w-24 h-1 rounded-full bg-[#f6f1e8]/25" />
        </div>
      </div>

      {/* Tiny unobtrusive caption below the phone */}
      <p className="mt-2.5 text-center font-mono text-[11px] font-medium text-[#f6f1e8]/65">
        Example · Made-up restaurant
      </p>
    </div>
  );
}
