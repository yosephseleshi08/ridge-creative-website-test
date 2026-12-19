import React from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import {
  DIAGNOSIS_ROUTES,
  RoutePath,
  getDynamicCaptureDate,
} from '../data/siteData';
import { GuestViewForm } from './GuestViewForm';

interface DiagnosisPageProps {
  route: Exclude<RoutePath, '/'>;
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export function DiagnosisPage({ route, onNavigate }: DiagnosisPageProps) {
  const data = DIAGNOSIS_ROUTES[route];
  const captureDate = getDynamicCaptureDate();

  const siblingRoutes = (Object.keys(DIAGNOSIS_ROUTES) as Array<Exclude<RoutePath, '/'>>).filter(
    (r) => r !== route
  );

  return (
    <div className="bg-[#080c14] text-slate-100 font-dmsans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20 space-y-14 sm:space-y-16">
        {/* Back Link */}
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300 hover:text-emerald-200 underline underline-offset-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to main overview</span>
          </a>
        </div>

        {/* Route Header & Scenario Card */}
        <header className="space-y-6 text-left">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#10b981]">
            {data.kicker}
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] text-balance">
            {data.headline}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            {data.subheadline}
          </p>

          <div className="bg-[#0b121e] border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-2.5">
            <p className="text-xs font-mono text-emerald-400">
              Observable Guest Experience · Patterns Verified {captureDate}
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {data.scenario}
            </p>
          </div>
        </header>

        {/* Anonymized Patterns */}
        <section className="space-y-6 text-left">
          <div className="space-y-2">
            <h2 className="font-playfair text-2xl sm:text-3xl font-extrabold text-white">
              Anonymized Patterns Observed in Real U.S. Restaurant Audits
            </h2>
            <p className="text-sm text-slate-400">
              All restaurant names are kept private on public pages. Findings below come strictly from mobile guest click-path inspections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.patterns.map((pattern) => (
              <div
                key={pattern.title}
                className="bg-[#0b121e] hover:bg-[#0f1829] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <h3 className="font-playfair font-bold text-lg text-white">
                    {pattern.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pattern.description}
                  </p>
                </div>
                <p className="text-xs text-slate-400 border-t border-slate-800 pt-3 leading-relaxed">
                  {pattern.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2-Column Boundary Split */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="bg-[#0b121e] border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="font-playfair font-bold text-xl sm:text-2xl text-white">
              What Stays Untouched
            </h2>
            <ul className="space-y-3">
              {data.untouched.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#0b1717] border border-emerald-500/35 rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="font-playfair font-bold text-xl sm:text-2xl text-white">
              What Changes With the Layer
            </h2>
            <ul className="space-y-3">
              {data.changes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Light stone-50 Pre-tagged GuestViewForm */}
        <section
          id="diagnosis-form"
          className="bg-stone-50 text-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-200 scroll-mt-20 text-left space-y-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              $0 Setup · $99/Month Once Live &amp; Confirmed
            </p>
            <h2 className="font-playfair text-2xl sm:text-4xl font-extrabold text-stone-950 leading-tight">
              See How Your Own Menu Looks Without Leaving Your Domain.
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Send your restaurant link and contact below. I will build a 48-hour preview focused on this seam using your own menu items and prices.
            </p>
          </div>

          <GuestViewForm
            variant="light"
            seamTag={data.seamTag}
            source={`Diagnosis Page (${route}) - Ridge Creative`}
            submitLabel="Show me my guest view →"
            reassuranceText="Concept. No payment collected. No order transmitted. POS connection subject to technical confirmation."
          />
        </section>

        {/* Sibling Diagnosis Routes */}
        <section className="space-y-5 text-left pt-4 border-t border-slate-800/80">
          <h2 className="font-playfair font-bold text-xl sm:text-2xl text-white">
            Inspect Another Seam
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {siblingRoutes.map((sibRoute) => {
              const sib = DIAGNOSIS_ROUTES[sibRoute];
              return (
                <a
                  key={sibRoute}
                  href={sibRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(sibRoute);
                  }}
                  className="bg-[#0b121e] hover:bg-[#0f1829] border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors group"
                >
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                      {sib.kicker}
                    </p>
                    <h3 className="font-playfair font-bold text-xl text-white">
                      {sib.headline}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {sib.shortTitle} · {sib.shortDesc}
                    </p>
                  </div>

                  <span className="text-xs sm:text-sm font-semibold text-emerald-300 group-hover:text-emerald-200">
                    Inspect this seam →
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
