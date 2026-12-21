import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemsSection } from './components/ProblemsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ProofAndWaysSection } from './components/ProofAndWaysSection';
import { EarlyOutreachFeedback } from './components/EarlyOutreachFeedback';
import { PricingFaqAbout } from './components/PricingFaqAbout';
import { ProblemDetailPage } from './components/ProblemDetailPage';
import { PrivacyPage } from './components/PrivacyPage';
import { Footer } from './components/Footer';
import { normalizeRoute, RoutePath } from './data/siteData';
import { trackPageView } from './utils/analytics';

// Lazy-load the phone example and six-question check to keep first load lightweight
const InteractivePhoneExample = React.lazy(
  () => import('./components/InteractivePhoneExample')
);
const WebsiteCheck = React.lazy(() => import('./components/WebsiteCheck'));

function SectionLoadingFallback({ label }: { label: string }) {
  return (
    <div className="midnight-surface py-20 text-center text-slate-400 text-sm font-medium">
      {label}
    </div>
  );
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    normalizeRoute(window.location.pathname)
  );
  const heroInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      const next = normalizeRoute(window.location.pathname);
      setCurrentRoute(next);
      trackPageView(next);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track initial load and unknown-path normalization
  useEffect(() => {
    const clean = normalizeRoute(window.location.pathname);
    if (window.location.pathname !== clean && clean === '/') {
      window.history.replaceState({}, '', '/' + window.location.hash);
    }
    trackPageView(clean);
  }, []);

  // Scroll to hash on initial load
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, []);

  const focusHeroForm = useCallback(() => {
    const scrollAndFocus = () => {
      const target = document.getElementById('hero-form') || document.getElementById('top');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      window.setTimeout(() => {
        heroInputRef.current?.focus({ preventScroll: true });
      }, 380);
    };

    if (currentRoute === '/') {
      scrollAndFocus();
    } else if (
      currentRoute === '/the-handoff' ||
      currentRoute === '/menu-on-a-phone' ||
      currentRoute === '/price-consistency'
    ) {
      const target = document.getElementById('page-form');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      window.history.pushState({}, '', '/');
      setCurrentRoute('/');
      trackPageView('/');
      window.setTimeout(scrollAndFocus, 100);
    }
  }, [currentRoute]);

  const navigate = useCallback((route: RoutePath, hash?: string) => {
    const targetUrl =
      hash && hash !== 'top'
        ? `${route === '/' ? '' : route}/#${hash}`
        : route;
    const normalizedUrl = targetUrl.startsWith('//') ? targetUrl.slice(1) : targetUrl;

    if (window.location.pathname + window.location.hash !== normalizedUrl) {
      window.history.pushState({}, '', normalizedUrl);
    }

    setCurrentRoute(route);
    trackPageView(route);

    if (hash && hash !== 'top') {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSendMeThis = useCallback(() => {
    const el = document.getElementById('hero-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        heroInputRef.current?.focus({ preventScroll: true });
      }, 420);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#080c14] text-[#f1f5f9] font-sans overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#10b981] focus:text-stone-950 focus:font-bold"
      >
        Skip to content
      </a>

      <Header
        currentRoute={currentRoute}
        onNavigate={navigate}
        onCtaClick={focusHeroForm}
      />

      <main id="main-content" className="flex-1">
        {currentRoute === '/' && (
          <>
            <Hero heroInputRef={heroInputRef} />
            <ProblemsSection onNavigate={navigate} />
            <Suspense
              fallback={
                <SectionLoadingFallback label="Loading the phone example…" />
              }
            >
              <InteractivePhoneExample onSendMeThis={handleSendMeThis} />
            </Suspense>
            <HowItWorksSection />
            <Suspense
              fallback={
                <SectionLoadingFallback label="Loading the six-question check…" />
              }
            >
              <WebsiteCheck sourceRoute="/" />
            </Suspense>
            <ProofAndWaysSection onCtaClick={focusHeroForm} />
            <EarlyOutreachFeedback />
            <PricingFaqAbout onCtaClick={focusHeroForm} />
          </>
        )}

        {currentRoute === '/check' && (
          <Suspense
            fallback={
              <SectionLoadingFallback label="Loading the six-question check…" />
            }
          >
            <WebsiteCheck sourceRoute="/check" isStandalonePage />
          </Suspense>
        )}

        {(currentRoute === '/the-handoff' ||
          currentRoute === '/menu-on-a-phone' ||
          currentRoute === '/price-consistency') && (
          <ProblemDetailPage route={currentRoute} onNavigate={navigate} />
        )}

        {currentRoute === '/privacy' && <PrivacyPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
