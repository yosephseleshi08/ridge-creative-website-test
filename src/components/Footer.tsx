import React from 'react';
import { RoutePath } from '../data/siteData';

interface FooterProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: RoutePath,
    hash?: string
  ) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="bg-stone-50 text-stone-900 border-t border-stone-200 py-14 font-dmsans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 text-left">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Column 1: Brand Block */}
          <div className="md:col-span-5 space-y-3">
            <h3 className="font-playfair font-bold text-lg text-stone-950">
              Ridge Creative Web Studio
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed max-w-sm">
              Ordering layer built for independent U.S. restaurants. Keep your POS, kitchen, menu, and prices.
            </p>
            <p className="text-xs sm:text-sm text-stone-700">
              Direct inquiries:{' '}
              <a
                href="mailto:yoseph@ridgewebstudio.com"
                className="font-mono text-emerald-800 hover:text-emerald-700 underline underline-offset-4 break-all"
              >
                yoseph@ridgewebstudio.com
              </a>
            </p>
          </div>

          {/* Column 2: Guest Journey Diagnosis */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-500">
              Guest Journey Diagnosis
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/the-handoff"
                  onClick={(e) => handleNav(e, '/the-handoff')}
                  className="text-stone-700 hover:text-emerald-800 underline-offset-4 hover:underline transition-colors"
                >
                  The Handoff · Order button exits your domain
                </a>
              </li>
              <li>
                <a
                  href="/menu-on-a-phone"
                  onClick={(e) => handleNav(e, '/menu-on-a-phone')}
                  className="text-stone-700 hover:text-emerald-800 underline-offset-4 hover:underline transition-colors"
                >
                  Menu on a Phone · PDF &amp; image friction
                </a>
              </li>
              <li>
                <a
                  href="/price-consistency"
                  onClick={(e) => handleNav(e, '/price-consistency')}
                  className="text-stone-700 hover:text-emerald-800 underline-offset-4 hover:underline transition-colors"
                >
                  Price Consistency · Cross-channel mismatches
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Actions */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-500">
              Actions
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/#guest-check"
                  onClick={(e) => handleNav(e, '/', 'guest-check')}
                  className="text-stone-700 hover:text-emerald-800 underline-offset-4 hover:underline transition-colors"
                >
                  The 12-Point Guest Journey Check
                </a>
              </li>
              <li>
                <a
                  href="/#offer"
                  onClick={(e) => handleNav(e, '/', 'offer')}
                  className="text-stone-700 hover:text-emerald-800 underline-offset-4 hover:underline transition-colors"
                >
                  $0 Setup · $99/Month Scope
                </a>
              </li>
              <li>
                <a
                  href="/#free-mockup"
                  onClick={(e) => handleNav(e, '/', 'free-mockup')}
                  className="font-bold text-emerald-800 hover:text-emerald-700 underline-offset-4 hover:underline transition-colors"
                >
                  Request Your Guest View →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-stone-600">
          <div>
            © {currentYear} Ridge Creative Web Studio. All rights reserved.
          </div>
          <div>
            Serving independent U.S. restaurants · Built by Yoseph Seleshi
          </div>
        </div>
      </div>
    </footer>
  );
}
