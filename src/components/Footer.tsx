import React from 'react';
import { CONTACT_EMAIL, PROBLEM_PAGES, RoutePath } from '../data/siteData';
import { RidgeLogoMark } from './RidgeLogoMark';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-50 text-stone-900 border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <RidgeLogoMark className="w-7 h-7 shrink-0" strokeColor="#047857" />
              <span className="font-bold text-base tracking-tight text-stone-900">
                Ridge Creative Web Studio
              </span>
            </div>

            <p className="text-sm font-normal leading-relaxed text-stone-600 max-w-xs">
              Online ordering that stays on your restaurant&apos;s website. For independent restaurants in the United States.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center min-h-[44px] text-sm font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4 transition-colors"
            >
              {CONTACT_EMAIL}
            </a>

            <SocialLinks variant="light" className="pt-1" />
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
              WHAT I FIX
            </p>
            <ul className="space-y-1">
              {PROBLEM_PAGES.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="inline-flex items-center min-h-[44px] text-sm font-medium text-stone-800 hover:text-emerald-700 transition-colors"
                  >
                    {item.footerLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
              ACTIONS
            </p>
            <ul className="space-y-1">
              <li>
                <a
                  href="/check"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/check');
                  }}
                  className="inline-flex items-center min-h-[44px] text-sm font-medium text-stone-800 hover:text-emerald-700 transition-colors"
                >
                  Check your website in 60 seconds
                </a>
              </li>
              <li>
                <a
                  href="/#price"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'price');
                  }}
                  className="inline-flex items-center min-h-[44px] text-sm font-medium text-stone-800 hover:text-emerald-700 transition-colors"
                >
                  Four prices, no surprises
                </a>
              </li>
              <li>
                <a
                  href="/#top"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'top');
                  }}
                  className="inline-flex items-center min-h-[44px] text-sm font-medium text-stone-800 hover:text-emerald-700 transition-colors"
                >
                  Show me my free picture
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
          <span>© {currentYear} Ridge Creative Web Studio</span>
          <span aria-hidden="true">·</span>
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy');
            }}
            className="inline-flex items-center min-h-[44px] px-1 text-emerald-700 hover:text-emerald-800 underline underline-offset-4 transition-colors"
          >
            Privacy
          </a>
          <span aria-hidden="true">·</span>
          <span>Addis Ababa, Ethiopia</span>
        </div>
      </div>
    </footer>
  );
}
