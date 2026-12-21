import React, { useState } from 'react';
import { Reveal } from './Reveal';

interface FeedbackItem {
  id: string;
  index: string;
  tag: string;
  quote: string;
  attribution: string;
  logoUrl: string;
  logoAlt: string;
  monogram: string;
}

const FEATURED_FEEDBACK: FeedbackItem = {
  id: 'sammys-tap-grill',
  index: '01',
  tag: 'Early Outreach · Sports Bar',
  quote:
    'Thank you so much for taking the time to work on this for us. We’re truly honored that you’d like to help us with our website! We really love your work and appreciate you reaching out.',
  attribution: '— Sammy’s Tap & Grill (Raleigh, NC)',
  logoUrl: 'https://i.ibb.co/YFyBbwRL/asset-17977786874787fq4ohmw6.jpg',
  logoAlt: "Sammy's Tap & Grill logo",
  monogram: 'ST',
};

const SECONDARY_FEEDBACK: FeedbackItem[] = [
  {
    id: 'foreign-grill',
    index: '02',
    tag: 'Early Outreach · Independent',
    quote:
      'We already offer direct ordering through Toast on our website, but We’d be happy to see what you’d change to make ordering easier for our guests.',
    attribution: '— Irina, Foreign Grill',
    logoUrl: 'https://i.ibb.co/4ZSxNKyQ/asset-1797778657863d40iikppy.jpg',
    logoAlt: 'Foreign Grill logo',
    monogram: 'FG',
  },
  {
    id: 'jamaica-fried-chicken',
    index: '03',
    tag: 'Mockup Preview · Miami, FL',
    quote: 'Nice — let me send this to my team.',
    attribution: '— Jamaica Fried Chicken Miami',
    logoUrl: 'https://i.ibb.co/7Nrdgt01/asset-1797778677918ij03auakt.jpg',
    logoAlt: 'Jamaica Fried Chicken Miami logo',
    monogram: 'JF',
  },
];

function LogoBadge({
  item,
  featured = false,
}: {
  item: FeedbackItem;
  featured?: boolean;
}) {
  const [logoError, setLogoError] = useState(false);
  const sizeClass = featured ? 'w-12 h-12 rounded-xl' : 'w-10 h-10 rounded-lg';

  if (logoError) {
    return (
      <div
        className={`${sizeClass} bg-[#2a2419] border border-[#d5a039]/35 shrink-0 flex items-center justify-center font-heading text-xs font-semibold tracking-wider text-[#d5a039]`}
        aria-hidden="true"
      >
        {item.monogram}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} bg-[#f6f1e8] p-1.5 ring-1 ring-[#d5a039]/30 shrink-0 flex items-center justify-center overflow-hidden shadow-md transition-transform duration-200 group-hover:scale-105`}
    >
      <img
        src={item.logoUrl}
        alt={item.logoAlt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
        onError={() => setLogoError(true)}
      />
    </div>
  );
}

function FeaturedCard({ item }: { item: FeedbackItem }) {
  return (
    <article className="group relative flex flex-col justify-between h-full rounded-[24px] bg-gradient-to-br from-[#242019] via-[#1d1b18] to-[#171614] border border-[#d5a039]/30 hover:border-[#d5a039]/55 p-7 sm:p-9 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 overflow-hidden">
      {/* Subtle brushed-gold top sheen hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#d5a039]/70 to-transparent"
      />
      {/* Warm corner ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#d5a039]/[0.07] blur-3xl"
      />

      <div className="relative space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-[11px] font-sans font-semibold uppercase tracking-[0.14em] text-[#d5a039]">
            <span className="font-mono tabular-nums text-[#d5a039]/80">
              {item.index}
            </span>
            <span
              className="h-px w-4 bg-[#d5a039]/45"
              aria-hidden="true"
            />
            <span>{item.tag}</span>
          </div>
        </div>

        {/* Sculptural opening quote mark */}
        <div className="space-y-2">
          <span
            aria-hidden="true"
            className="block font-heading text-6xl sm:text-7xl leading-[0.55] text-[#d5a039]/35 select-none"
          >
            &ldquo;
          </span>
          <blockquote className="font-heading italic text-[1.4rem] sm:text-[1.68rem] lg:text-[1.92rem] leading-[1.42] tracking-[-0.01em] text-[#f6f1e8] text-pretty">
            {item.quote}&rdquo;
          </blockquote>
        </div>
      </div>

      <footer className="relative mt-9 pt-6 border-t border-[#d5a039]/20 flex items-center gap-4">
        <LogoBadge item={item} featured />
        <div className="min-w-0">
          <p className="font-sans text-[15px] sm:text-base font-semibold text-[#f6f1e8] leading-snug">
            {item.attribution}
          </p>
        </div>
      </footer>
    </article>
  );
}

function SecondaryCard({
  item,
  pullQuote = false,
}: {
  item: FeedbackItem;
  pullQuote?: boolean;
}) {
  return (
    <article className="group relative flex flex-col justify-between h-full rounded-[20px] bg-gradient-to-b from-[#201e1a] to-[#1a1917] border border-[#d5a039]/22 hover:border-[#d5a039]/48 p-6 sm:p-7 shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 overflow-hidden">
      {/* Hairline top gold glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-[#d5a039]/45 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-200"
      />

      <div className="space-y-4">
        <div className="flex items-center gap-2.5 text-[10.5px] font-sans font-semibold uppercase tracking-[0.13em] text-[#d5a039]">
          <span className="font-mono tabular-nums text-[#d5a039]/80">
            {item.index}
          </span>
          <span
            className="h-px w-3.5 bg-[#d5a039]/40"
            aria-hidden="true"
          />
          <span className="md:whitespace-nowrap">{item.tag}</span>
        </div>

        <blockquote
          className={
            pullQuote
              ? 'font-heading italic text-[1.4rem] sm:text-[1.58rem] leading-[1.36] tracking-[-0.01em] text-[#f6f1e8] text-pretty'
              : 'font-heading text-[1.12rem] sm:text-[1.2rem] leading-[1.52] text-[#f6f1e8]/95 text-pretty'
          }
        >
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="mt-6 pt-4 border-t border-[#f6f1e8]/[0.09] flex items-center gap-3.5">
        <LogoBadge item={item} />
        <p className="font-sans text-sm font-medium text-[#f6f1e8]/90 leading-snug">
          {item.attribution}
        </p>
      </footer>
    </article>
  );
}

export function EarlyOutreachFeedback() {
  return (
    <section
      id="outreach-feedback"
      className="relative overflow-hidden bg-[#151412] text-[#f6f1e8] py-16 sm:py-24 border-y border-[#d5a039]/20"
    >
      {/* Tasteful warm radial atmosphere behind the showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_50%_at_50%_0%,rgba(213,160,57,0.085),transparent_72%),radial-gradient(ellipse_46%_42%_at_88%_82%,rgba(213,160,57,0.055),transparent_70%)]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-7 sm:w-10 bg-gradient-to-r from-transparent to-[#d5a039]/70"
            />
            <p className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#d5a039]">
              Early Outreach Feedback
            </p>
            <span
              aria-hidden="true"
              className="h-px w-7 sm:w-10 bg-gradient-to-l from-transparent to-[#d5a039]/70"
            />
          </div>

          <h2 className="text-[clamp(1.85rem,3.4vw,2.7rem)] leading-[1.15] font-semibold tracking-[-0.015em] text-[#f6f1e8]">
            What Owners Said About the Mockups
          </h2>
        </Reveal>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          <Reveal className="lg:col-span-7 h-full">
            <FeaturedCard item={FEATURED_FEEDBACK} />
          </Reveal>

          <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-6 h-full">
            <Reveal delayMs={80} className="flex-1">
              <SecondaryCard item={SECONDARY_FEEDBACK[0]} />
            </Reveal>
            <Reveal delayMs={140} className="flex-1">
              <SecondaryCard item={SECONDARY_FEEDBACK[1]} pullQuote />
            </Reveal>
          </div>
        </div>

        {/* Quiet Editorial Disclaimer */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-[#f6f1e8]/[0.07] max-w-2xl mx-auto">
          <p className="text-center font-sans text-xs sm:text-[13px] italic text-[#f6f1e8]/60 leading-relaxed">
            Real messages received during early outreach and concept previews. No payment was collected and no client relationship is implied.
          </p>
        </div>
      </div>
    </section>
  );
}
