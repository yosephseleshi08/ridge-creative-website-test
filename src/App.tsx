/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InteractivePhoneMockup } from './components/InteractivePhoneMockup';
import { HowItWorks } from './components/HowItWorks';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { SocialProof } from './components/SocialProof';
import { PricingGrid } from './components/PricingGrid';
import { GuestJourneyCheck } from './components/GuestJourneyCheck';
import { FreeMockupFunnel } from './components/FreeMockupFunnel';
import { DiagnosisPage } from './components/DiagnosisPage';
import { InteractiveSalesGuide } from './components/InteractiveSalesGuide';
import { Footer } from './components/Footer';
import { RoutePath } from './data/siteData';

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/the-handoff' ||
    clean === '/menu-on-a-phone' ||
    clean === '/price-consistency'
  ) {
    return clean;
  }
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }, []);

  const navigate = useCallback((route: RoutePath, hash?: string) => {
    const nextUrl = hash ? `${route === '/' ? '' : route}/#${hash}` : route;
    const normalizedUrl = nextUrl.startsWith('//') ? nextUrl.slice(1) : nextUrl;

    if (window.location.pathname + window.location.hash !== normalizedUrl) {
      window.history.pushState({}, '', normalizedUrl);
    }

    setCurrentRoute(route);

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handlePrimaryCta = useCallback(() => {
    if (currentRoute === '/') {
      const target =
        document.getElementById('free-mockup') || document.getElementById('hero-form');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      const target = document.getElementById('diagnosis-form');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [currentRoute]);

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 selection:bg-emerald-500 selection:text-slate-950 flex flex-col font-dmsans relative">
      <Header onNavigate={navigate} onPrimaryCta={handlePrimaryCta} />

      <main className="flex-1">
        {currentRoute === '/' ? (
          <>
            <Hero />
            <InteractivePhoneMockup />
            <HowItWorks onNavigate={navigate} />
            <ProblemSolutionSection />
            <SocialProof />
            <PricingGrid />
            <GuestJourneyCheck />
            <FreeMockupFunnel />
          </>
        ) : (
          <DiagnosisPage route={currentRoute} onNavigate={navigate} />
        )}
      </main>

      <InteractiveSalesGuide currentRoute={currentRoute} onNavigate={navigate} />
      <Footer onNavigate={navigate} />
    </div>
  );
}
