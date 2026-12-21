import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RoutePath } from '../data/siteData';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath, hash?: string) => void;
  onCtaClick: () => void;
}

const NAV_LINKS = [
  { id: 'problems', label: 'What I fix' },
  { id: 'see-it-work', label: 'See it work' },
  { id: 'price', label: 'Price' },
] as const;

export function Header({ currentRoute, onNavigate, onCtaClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (currentRoute !== '/') {
      if (
        currentRoute === '/the-handoff' ||
        currentRoute === '/menu-on-a-phone' ||
        currentRoute === '/price-consistency'
      ) {
        setActiveSection('problems');
      } else {
        setActiveSection('');
      }
      return;
    }

    const sectionIds = NAV_LINKS.map((l) => l.id);

    const handleScroll = () => {
      const offset = 140;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentRoute]);

  const handleLinkClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigate('/', sectionId);
  };

  const handlePrimaryClick = () => {
    setMenuOpen(false);
    onCtaClick();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#080c14]/92 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-8">
        {/* Left: logo image + wordmark (falls back to wordmark if image fails) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate('/', 'top');
          }}
          className="inline-flex items-center gap-2.5 min-h-[44px] whitespace-nowrap shrink-0 group"
          aria-label="Ridge Creative home"
        >
          {!logoError && (
            <img
              src="https://i.ibb.co/8Dp46NRW/asset-17964221518582sebzodpu.jpg"
              alt="Ridge Creative logo"
              className="h-8 w-auto rounded-sm object-contain shrink-0"
              onError={() => setLogoError(true)}
            />
          )}
          <span className="text-[#f1f5f9] font-bold text-xs sm:text-sm tracking-[0.14em] uppercase whitespace-nowrap">
            RIDGE CREATIVE
          </span>
        </a>

        {/* Right (Desktop): 3 links + gold CTA */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7 shrink-0">
          <nav aria-label="Main navigation" className="flex items-center gap-5 lg:gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative min-h-[44px] inline-flex items-center text-[13px] lg:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#D4A24C]'
                      : 'text-slate-300 hover:text-[#D4A24C]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute bottom-2 left-0 right-0 h-[2px] bg-[#D4A24C] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handlePrimaryClick}
            className="min-h-[44px] px-4 lg:px-5 py-2 rounded-xl bg-[#D4A24C] hover:bg-[#E0B45F] text-[#1A2233] border border-[#E0B45F]/40 font-semibold text-[13px] lg:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Show me my free picture
          </button>
        </div>

        {/* Right (Mobile): Compact gold button + menu toggle */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryClick}
            className="min-h-[44px] px-3 py-2 rounded-lg bg-[#D4A24C] hover:bg-[#E0B45F] text-[#1A2233] border border-[#E0B45F]/40 font-bold text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Free picture
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-slate-700/80 text-[#f1f5f9] hover:text-[#D4A24C] hover:border-[#D4A24C]/60 transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down panel */}
      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden bg-[#0b121e] border-b border-slate-800/80 shadow-2xl"
        >
          <nav aria-label="Mobile navigation" className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`min-h-[44px] px-3 rounded-lg inline-flex items-center text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1A2233] text-[#D4A24C]'
                      : 'text-slate-200 hover:bg-[#1A2233] hover:text-[#D4A24C]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="mt-2 min-h-[46px] px-4 py-3 rounded-xl bg-[#D4A24C] hover:bg-[#E0B45F] text-[#1A2233] border border-[#E0B45F]/40 font-bold text-sm text-center transition-colors cursor-pointer"
            >
              Show me my free picture
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
