import React, { useState, useEffect } from 'react';
import { X, ChevronUp } from 'lucide-react';
import { RoutePath } from '../data/siteData';

export type LandingSectionKey =
  | 'hero'
  | 'seam-demo'
  | 'video-showcase'
  | 'what-changes'
  | 'proof'
  | 'offer'
  | 'guest-check'
  | 'free-mockup';

interface GuideEntry {
  pillPreview: string;
  sectionLabel: string;
  message: string;
  nextSectionId: LandingSectionKey;
}

const LANDING_GUIDE: Record<LandingSectionKey, GuideEntry> = {
  hero: {
    pillPreview: 'Keep your POS · $0 setup',
    sectionLabel: 'Overview',
    message:
      'Keep your POS, kitchen, menu, and prices. Inspect the simulator below or send your link for a 48-hour preview on your own domain.',
    nextSectionId: 'seam-demo',
  },
  'seam-demo': {
    pillPreview: 'Test the three seams',
    sectionLabel: 'Interactive Simulator',
    message:
      'Switch cuisines to inspect domain continuity, mobile HTML menus vs. PDFs, and cross-channel menu pricing.',
    nextSectionId: 'video-showcase',
  },
  'video-showcase': {
    pillPreview: 'Watch the address bar',
    sectionLabel: 'Walkthrough & Diagnosis',
    message:
      'Watch the 15-second address-bar walkthrough or select which guest seam matches your current site.',
    nextSectionId: 'what-changes',
  },
  'what-changes': {
    pillPreview: 'What stays untouched',
    sectionLabel: 'Scope & Service Habits',
    message:
      'Your POS and staff workflow remain intact while your domain, mobile menu, and text-based updates stay consistent.',
    nextSectionId: 'proof',
  },
  proof: {
    pillPreview: 'Audit craft & founder contact',
    sectionLabel: 'Hosted Concept & Founder',
    message:
      'Inspect the uncommissioned concept preview or reach Yoseph directly at yoseph@ridgewebstudio.com.',
    nextSectionId: 'offer',
  },
  offer: {
    pillPreview: '$0 setup · $99/month',
    sectionLabel: 'One Straightforward Scope',
    message:
      '$0 setup and $99/month, billed only after technical POS confirmation and a verified first live test order.',
    nextSectionId: 'guest-check',
  },
  'guest-check': {
    pillPreview: 'Score your guest path',
    sectionLabel: '12-Point Guest Check',
    message:
      'Check off what passes on your phone today for an instant score, or optionally request an annotated screenshot report.',
    nextSectionId: 'free-mockup',
  },
  'free-mockup': {
    pillPreview: 'Send link & contact',
    sectionLabel: '48-Hour Preview Request',
    message:
      'Paste your restaurant link and delivery contact to receive your custom concept preview in 48 hours.',
    nextSectionId: 'hero',
  },
};

const SECTION_ORDER: LandingSectionKey[] = [
  'hero',
  'seam-demo',
  'video-showcase',
  'what-changes',
  'proof',
  'offer',
  'guest-check',
  'free-mockup',
];

interface InteractiveSalesGuideProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export function InteractiveSalesGuide({
  currentRoute,
  onNavigate,
}: InteractiveSalesGuideProps) {
  const [activeSection, setActiveSection] = useState<LandingSectionKey>('hero');
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (currentRoute !== '/') {
      return;
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      let detected: LandingSectionKey = 'hero';

      for (const key of SECTION_ORDER) {
        const el = document.getElementById(key);
        if (el && scrollPosition >= el.offsetTop) {
          detected = key;
        }
      }
      setActiveSection(detected);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentRoute]);

  const isLanding = currentRoute === '/';
  const currentGuide = LANDING_GUIDE[activeSection] || LANDING_GUIDE.hero;

  const pillLabel = isLanding
    ? currentGuide.pillPreview
    : currentRoute === '/the-handoff'
    ? 'Seam 01 · Checkout Handoff'
    : currentRoute === '/menu-on-a-phone'
    ? 'Seam 02 · Mobile Menu Format'
    : 'Seam 03 · Price Consistency';

  const cardMessage = isLanding
    ? currentGuide.message
    : 'Send your restaurant link below to receive a 48-hour custom preview focused on this seam using your real menu and prices.';

  const handlePrimaryAction = () => {
    if (isLanding) {
      const el = document.getElementById(currentGuide.nextSectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      const formEl = document.getElementById('diagnosis-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        onNavigate('/', 'free-mockup');
      }
    }
  };

  return (
    <aside
      aria-label="Ridge Creative Walkthrough"
      className="hidden sm:block fixed bottom-5 left-5 z-50 font-dmsans select-none"
    >
      {isExpanded && (
        <div className="mb-3 w-[340px] bg-[#0c1220] border border-emerald-500/70 rounded-2xl p-5 shadow-2xl text-white text-left space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-emerald-400/70 shrink-0">
                <img
                  src="/logo.png"
                  alt="Ridge Creative Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-playfair font-bold text-sm text-white leading-tight">
                  Ridge Creative Walkthrough
                </h4>
                <p className="text-[11px] font-mono text-emerald-400 mt-0.5">
                  {isLanding ? currentGuide.sectionLabel : 'Diagnosis View'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close walkthrough"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {cardMessage}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="flex-1 min-h-[38px] px-4 py-2 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-xs transition-colors cursor-pointer"
            >
              {isLanding ? 'Next Section →' : 'Request Guest View →'}
            </button>

            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="min-h-[38px] px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        aria-label="Toggle Ridge Creative Walkthrough"
        className="h-11 rounded-full bg-[#0c1220] hover:bg-[#11192b] border border-emerald-500/70 text-white pl-1.5 pr-3.5 flex items-center gap-2.5 shadow-xl transition-colors cursor-pointer"
      >
        <div className="w-8 h-8 rounded-full overflow-hidden border border-emerald-400/70 shrink-0">
          <img
            src="/logo.png"
            alt="Ridge Creative Logo"
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-xs font-medium text-slate-100 whitespace-nowrap">
          {pillLabel}
        </span>
        <ChevronUp
          className={`w-3.5 h-3.5 text-emerald-400 transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>
    </aside>
  );
}
