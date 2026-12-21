import React, {
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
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
  const currentRouteRef = useRef<RoutePath>(currentRoute);
  const scrollPositionsRef = useRef<Record<string, number>>({});
  const pendingRestoreRef = useRef<number | null>(null);
  const inAppDepthRef = useRef<number>(0);

  useEffect(() => {
    currentRouteRef.current = currentRoute;
  }, [currentRoute]);

  // Disable browser automatic scroll reset so we can restore exact position cleanly
  useEffect(() => {
    const prevRestoration =
      'scrollRestoration' in window.history
        ? window.history.scrollRestoration
        : null;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    return () => {
      if (prevRestoration && 'scrollRestoration' in window.history) {
        window.history.scrollRestoration = prevRestoration;
      }
    };
  }, []);

  // Restore saved scroll position immediately when returning via Back / popstate
  useLayoutEffect(() => {
    const targetY = pendingRestoreRef.current;
    if (targetY === null) return;
    pendingRestoreRef.current = null;

    let cancelled = false;
    let attempts = 0;

    const applyScroll = () => {
      if (cancelled) return;
      window.scrollTo({ top: targetY, behavior: 'auto' });
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll < targetY && attempts < 12) {
        attempts += 1;
        window.requestAnimationFrame(applyScroll);
      }
    };

    applyScroll();
    return () => {
      cancelled = true;
    };
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const leavingRoute = currentRouteRef.current;
      scrollPositionsRef.current[leavingRoute] = window.scrollY;

      const next = normalizeRoute(window.location.pathname);
      if (inAppDepthRef.current > 0) {
        inAppDepthRef.current -= 1;
      }

      const savedFromState =
        event.state && typeof event.state.scrollY === 'number'
          ? event.state.scrollY
          : undefined;
      const savedY =
        savedFromState ?? scrollPositionsRef.current[next] ?? 0;

      pendingRestoreRef.current = savedY;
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
      window.history.replaceState(
        { scrollY: window.scrollY },
        '',
        '/' + window.location.hash
      );
    } else if (!window.history.state || typeof window.history.state.scrollY !== 'number') {
      window.history.replaceState(
        { ...(window.history.state || {}), scrollY: window.scrollY },
        ''
      );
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
      const target =
        document.getElementById('hero-form') || document.getElementById('top');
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
      window.history.replaceState(
        { ...(window.history.state || {}), scrollY: window.scrollY },
        ''
      );
      window.history.pushState({ scrollY: 0 }, '', '/');
      inAppDepthRef.current += 1;
      pendingRestoreRef.current = 0;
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
    const normalizedUrl = targetUrl.startsWith('//')
      ? targetUrl.slice(1)
      : targetUrl;

    const leavingRoute = currentRouteRef.current;
    const isRouteChange = route !== leavingRoute;

    if (isRouteChange) {
      const savedY = window.scrollY;
      scrollPositionsRef.current[leavingRoute] = savedY;
      window.history.replaceState(
        { ...(window.history.state || {}), scrollY: savedY },
        ''
      );
    }

    if (window.location.pathname + window.location.hash !== normalizedUrl) {
      window.history.pushState({ scrollY: 0 }, '', normalizedUrl);
      if (isRouteChange) {
        inAppDepthRef.current += 1;
      }
    }

    if (isRouteChange && !(hash && hash !== 'top')) {
      pendingRestoreRef.current = 0;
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
    } else if (!isRouteChange) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleBack = useCallback(
    (fallbackRoute: RoutePath, fallbackHash?: string) => {
      if (inAppDepthRef.current > 0) {
        window.history.back();
        return;
      }
      navigate(fallbackRoute, fallbackHash);
    },
    [navigate]
  );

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
          <ProblemDetailPage
            route={currentRoute}
            onNavigate={navigate}
            onBack={() => handleBack('/', 'problems')}
          />
        )}

        {currentRoute === '/privacy' && (
          <PrivacyPage
            onNavigate={navigate}
            onBack={() => handleBack('/')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
