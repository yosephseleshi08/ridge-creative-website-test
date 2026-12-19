import React from 'react';
import { RoutePath } from '../data/siteData';

interface HeaderProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
  onPrimaryCta: () => void;
}

export function Header({ onNavigate, onPrimaryCta }: HeaderProps) {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: RoutePath,
    hash?: string
  ) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#080c14]/92 border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg py-1"
          aria-label="Ridge Creative Home"
        >
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border border-emerald-500/40 bg-slate-900 shrink-0">
            <img
              src="/logo.png"
              alt="Ridge Creative Logo"
              className="w-full h-full object-cover rounded-full"
              loading="eager"
            />
          </div>
          <span className="font-playfair font-bold text-base sm:text-lg tracking-tight text-white whitespace-nowrap group-hover:text-emerald-300 transition-colors">
            Ridge Creative
          </span>
        </a>

        {/* Zone 2: Center Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <a
            href="/#seam-demo"
            onClick={(e) => handleLinkClick(e, '/', 'seam-demo')}
            className="hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            Seam Demo
          </a>
          <a
            href="/#video-showcase"
            onClick={(e) => handleLinkClick(e, '/', 'video-showcase')}
            className="hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            Walkthrough
          </a>
          <a
            href="/#guest-check"
            onClick={(e) => handleLinkClick(e, '/', 'guest-check')}
            className="hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            Guest Check
          </a>
          <a
            href="/#offer"
            onClick={(e) => handleLinkClick(e, '/', 'offer')}
            className="hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            Offer
          </a>
        </nav>

        {/* Zone 3: Right Primary Action */}
        <button
          type="button"
          onClick={onPrimaryCta}
          className="min-h-[40px] px-3.5 sm:px-5 py-2 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-all glow-emerald-subtle cursor-pointer"
        >
          Show me my guest view →
        </button>
      </div>
    </header>
  );
}
