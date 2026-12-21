import React, { useState } from 'react';
import { Reveal } from './Reveal';

interface FeedbackItem {
  id: string;
  tag: string;
  quote: string;
  attribution: string;
  logoUrl: string;
  logoAlt: string;
}

const OUTREACH_FEEDBACK: FeedbackItem[] = [
  {
    id: 'foreign-grill',
    tag: 'Early Outreach · Independent',
    quote:
      'We already offer direct ordering through Toast on our website, but We’d be happy to see what you’d change to make ordering easier for our guests.',
    attribution: '— Irina, Foreign Grill',
    logoUrl: 'https://i.ibb.co/4ZSxNKyQ/asset-1797778657863d40iikppy.jpg',
    logoAlt: 'Foreign Grill logo',
  },
  {
    id: 'sammys-tap-grill',
    tag: 'Early Outreach · Sports Bar',
    quote:
      'Thank you so much for taking the time to work on this for us. We’re truly honored that you’d like to help us with our website! We really love your work and appreciate you reaching out.',
    attribution: '— Sammy’s Tap & Grill (Raleigh, NC)',
    logoUrl: 'https://i.ibb.co/YFyBbwRL/asset-17977786874787fq4ohmw6.jpg',
    logoAlt: "Sammy's Tap & Grill logo",
  },
  {
    id: 'jamaica-fried-chicken',
    tag: 'Mockup Preview · Miami, FL',
    quote: 'Nice — let me send this to my team.',
    attribution: '— Jamaica Fried Chicken Miami',
    logoUrl: 'https://i.ibb.co/7Nrdgt01/asset-1797778677918ij03auakt.jpg',
    logoAlt: 'Jamaica Fried Chicken Miami logo',
  },
];

function FeedbackCard({ item }: { item: FeedbackItem }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <article className="flex flex-col justify-between h-full rounded-2xl bg-[#1f1f1f] border border-[#d5a039]/25 p-5 sm:p-6 shadow-lg">
      <div className="space-y-4">
        <p className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#d5a039] leading-none md:whitespace-nowrap">
          {item.tag}
        </p>

        <blockquote className="font-sans text-[15px] leading-[1.65] text-[#f6f1e8]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="mt-6 pt-4 border-t border-[#f6f1e8]/[0.08] flex items-center gap-3">
        {!logoError && (
          <div className="w-10 h-10 rounded-lg bg-[#f6f1e8] p-1.5 border border-[#f6f1e8]/15 shrink-0 flex items-center justify-center overflow-hidden">
            <img
              src={item.logoUrl}
              alt={item.logoAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain"
              onError={() => setLogoError(true)}
            />
          </div>
        )}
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
      className="bg-[#171717] text-[#f6f1e8] py-12 sm:py-16 border-t border-[#d5a039]/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#d5a039]">
            Early Outreach Feedback
          </p>
          <h2 className="text-[clamp(1.65rem,3vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-[#f6f1e8]">
            What Owners Said About the Mockups
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {OUTREACH_FEEDBACK.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70} className="h-full">
              <FeedbackCard item={item} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 sm:mt-9 pb-2 text-center font-sans text-xs sm:text-[13px] italic text-[#f6f1e8]/65 max-w-2xl mx-auto leading-relaxed">
          Real messages received during early outreach and concept previews. No payment was collected and no client relationship is implied.
        </p>
      </div>
    </section>
  );
}
