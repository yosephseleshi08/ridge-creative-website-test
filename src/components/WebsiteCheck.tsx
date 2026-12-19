import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { CHECK_QUESTIONS, getScoreBand } from '../data/siteData';
import { LeadForm } from './LeadForm';

interface WebsiteCheckProps {
  sourceRoute: string;
  isStandalonePage?: boolean;
}

export default function WebsiteCheck({
  sourceRoute,
  isStandalonePage = false,
}: WebsiteCheckProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Array<boolean | null>>(() =>
    Array(CHECK_QUESTIONS.length).fill(null)
  );
  const [displayScore, setDisplayScore] = useState(0);
  const [showLeadForm, setShowLeadForm] = useState(false);

  const isFinished = step >= CHECK_QUESTIONS.length;
  const score = answers.filter((a) => a === true).length;
  const band = getScoreBand(score);
  const failedItems = CHECK_QUESTIONS.filter((_, idx) => answers[idx] === false);

  useEffect(() => {
    if (!isFinished) {
      setDisplayScore(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || score === 0) {
      setDisplayScore(score);
      return;
    }

    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setDisplayScore(current);
      if (current >= score) {
        window.clearInterval(timer);
      }
    }, 110);

    return () => window.clearInterval(timer);
  }, [isFinished, score]);

  const handleAnswer = (value: boolean) => {
    const next = [...answers];
    next[step] = value;
    setAnswers(next);
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  };

  const handleStartOver = () => {
    setAnswers(Array(CHECK_QUESTIONS.length).fill(null));
    setStep(0);
    setDisplayScore(0);
    setShowLeadForm(false);
  };

  const progressPct = isFinished
    ? 100
    : ((step + 1) / CHECK_QUESTIONS.length) * 100;

  // Emerald semicircle arc gauge geometry
  const radius = 64;
  const circumference = Math.PI * radius;
  const arcOffset =
    circumference * (1 - displayScore / CHECK_QUESTIONS.length);

  return (
    <section
      id="check"
      className={`bg-[#080c14] text-[#f1f5f9] ${
        isStandalonePage ? 'pt-28 pb-20 min-h-[78vh]' : 'py-16 sm:py-24'
      }`}
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 space-y-3">
          {isStandalonePage ? (
            <h1 className="text-[clamp(1.85rem,3.4vw,2.6rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-[#f1f5f9]">
              Check your own website in 60 seconds
            </h1>
          ) : (
            <h2 className="text-[clamp(1.7rem,3.1vw,2.4rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-[#f1f5f9]">
              Check your own website in 60 seconds
            </h2>
          )}
          <p className="text-[15px] sm:text-base font-normal leading-[1.68] text-slate-300">
            Six questions. No email needed to see your score.
          </p>
        </div>

        {/* Progress Bar */}
        {!isFinished && (
          <div className="mb-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <span className="font-mono tabular-nums">
                Question {step + 1} of {CHECK_QUESTIONS.length}
              </span>
              <span className="font-mono tabular-nums">{Math.round(progressPct)}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#10b981] rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Question Card */}
        {!isFinished ? (
          <div
            key={step}
            className="fade-in-up rounded-2xl bg-[#0b121e] text-[#f1f5f9] border border-slate-800/80 p-6 sm:p-8 shadow-2xl space-y-7"
          >
            <h3 className="text-xl sm:text-2xl font-bold leading-snug tracking-tight text-[#f1f5f9]">
              {CHECK_QUESTIONS[step].question}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() => handleAnswer(true)}
                className="min-h-[56px] px-5 py-3 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-base transition-colors cursor-pointer glow-emerald"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => handleAnswer(false)}
                className="min-h-[56px] px-5 py-3 rounded-xl bg-transparent border border-slate-700 text-slate-200 hover:bg-slate-800 font-semibold text-base transition-colors cursor-pointer"
              >
                No / not sure
              </button>
            </div>

            {step > 0 && (
              <div>
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Result Screen — dark card with emerald accents */
          <div className="fade-in-up rounded-2xl bg-[#0b121e] text-[#f1f5f9] border border-slate-800/80 p-6 sm:p-8 shadow-2xl space-y-6">
            {/* Emerald arc gauge */}
            <div className="flex flex-col items-center text-center space-y-2">
              <svg
                viewBox="0 0 160 94"
                className="w-44 h-24 overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M 16 80 A 64 64 0 0 1 144 80"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M 16 80 A 64 64 0 0 1 144 80"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={arcOffset}
                  style={{ transition: 'stroke-dashoffset 320ms ease-out' }}
                />
              </svg>

              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f1f5f9] tabular-nums">
                You passed {displayScore} of {CHECK_QUESTIONS.length}
              </p>
              <p className="text-base sm:text-lg font-semibold text-emerald-400">
                {band}
              </p>
            </div>

            {failedItems.length > 0 && (
              <div className="rounded-xl bg-[#080c14] border border-slate-800/80 p-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  What to look at first
                </p>
                <ul className="space-y-2.5">
                  {failedItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] font-normal text-slate-200"
                    >
                      <ArrowRight
                        className="w-4 h-4 text-emerald-400 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item.issueStatement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setShowLeadForm(true)}
                className="flex-1 min-h-[50px] px-5 py-3 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-sm sm:text-base transition-colors cursor-pointer glow-emerald"
              >
                Send me pictures of what to fix
              </button>
              <button
                type="button"
                onClick={handleStartOver}
                className="min-h-[50px] px-5 py-3 rounded-xl bg-transparent border border-slate-700 hover:bg-slate-800 text-slate-200 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Start over</span>
              </button>
            </div>

            {showLeadForm && (
              <div className="pt-4 border-t border-white/[0.08]">
                <LeadForm
                  id="check-lead-form"
                  sourceRoute={sourceRoute}
                  variant="dark"
                  buttonLabel="Send me my free picture"
                  underButtonText="Free. No card. I send it in 48 hours."
                  checkScore={score}
                  scoreBand={band}
                  failedQuestions={failedItems.map((i) => i.issueStatement)}
                />
              </div>
            )}
          </div>
        )}

        <p className="mt-6 text-center text-xs sm:text-sm font-normal text-slate-400">
          This is a quick self-check, not a full review. I look at your actual website before I tell you anything is wrong.
        </p>
      </div>
    </section>
  );
}
