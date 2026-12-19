import React, { useState } from 'react';
import { Check, Mail, MessageCircle, Plus } from 'lucide-react';
import {
  CONTACT_EMAIL,
  FAQ_ITEMS,
  FOUR_PRICES,
  WHATSAPP_PHONE,
} from '../data/siteData';
import { Reveal } from './Reveal';

interface PricingFaqAboutProps {
  onCtaClick: () => void;
}

const PRICE_CHECKS = [
  'I quote the exact number for a new site after I look. The number I quote is the number you pay.',
  'You see a fix working before you pay for it.',
  'No contract on any of them. Stop any time.',
  "I don't take a cut of your orders. Your card company still charges its normal card fees.",
  "If a fix can't work with your system, I tell you and you pay nothing.",
];

export function PricingFaqAbout({ onCtaClick }: PricingFaqAboutProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const whatsappDigits = WHATSAPP_PHONE.replace(/[^0-9]/g, '');

  return (
    <>
      {/* Part A — Price (Midnight dark field) */}
      <section
        id="price"
        className="midnight-surface text-[#f1f5f9] py-16 sm:py-24 border-t border-white/[0.08]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-[560px] mx-auto space-y-5">
            <div className="rounded-2xl bg-[#0b121e] border border-slate-800/80 p-6 sm:p-8 shadow-2xl space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400 text-center">
                FOUR PRICES. NO SURPRISES.
              </p>

              {/* Price rows with dotted leaders and tabular numbers */}
              <div className="space-y-4">
                {FOUR_PRICES.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap sm:flex-nowrap items-baseline justify-between gap-x-1 gap-y-0.5 text-sm sm:text-[15px]"
                  >
                    <span className="font-medium text-slate-100">
                      {item.label}
                    </span>
                    <span
                      className="hidden sm:block dotted-leader"
                      aria-hidden="true"
                    />
                    <span className="font-mono font-bold text-emerald-400 tabular-nums whitespace-nowrap shrink-0">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="h-px bg-white/[0.08]" aria-hidden="true" />

              {/* Guarantee / grouped request panel */}
              <div className="rounded-xl bg-[#0e1626] border border-slate-700/80 p-4 sm:p-5">
                <p className="text-sm font-normal leading-relaxed text-slate-200">
                  A grouped update request is one message with every change you want that month — dishes, prices, hours, photos. I make them together and send a dated picture back.
                </p>
              </div>

              {/* Five rows with emerald checks */}
              <ul className="space-y-3">
                {PRICE_CHECKS.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-sm font-normal leading-snug text-slate-200"
                  >
                    <Check
                      className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={onCtaClick}
                className="w-full min-h-[50px] px-6 py-3.5 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 font-bold text-base transition-colors cursor-pointer glow-emerald"
              >
                Show me my free picture
              </button>

              <p className="text-center text-sm font-normal text-slate-400">
                Or email{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-emerald-400 font-semibold underline underline-offset-4 hover:text-emerald-300"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>

            <p className="text-center text-sm font-medium text-slate-300">
              I take 3 new restaurants a month so I can answer every message.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Part B — Questions (Soft stone-50 accordion) */}
      <section
        id="questions"
        className="bg-stone-50 text-stone-900 py-16 sm:py-24"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center mb-10 sm:mb-12">
            <h2 className="text-[clamp(1.7rem,3.1vw,2.4rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-stone-900">
              Questions
            </h2>
          </Reveal>

          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <div key={faq.question}>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(idx)}
                    className="w-full min-h-[56px] py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-base sm:text-lg font-bold tracking-tight text-stone-900 group-hover:text-emerald-700 transition-colors">
                      {faq.question}
                    </span>
                    <Plus
                      className={`w-5 h-5 text-emerald-700 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    data-open={isOpen ? 'true' : 'false'}
                    className="accordion-panel"
                  >
                    <div className="accordion-inner">
                      <p className="pb-5 pr-8 text-sm sm:text-base font-normal leading-relaxed text-stone-600">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Part C — About (Midnight dark field) */}
      <section
        id="about"
        className="midnight-surface text-[#f1f5f9] py-16 sm:py-24 border-t border-white/[0.08]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
            {/* Left: circular placeholder photo frame with emerald ring */}
            <div className="md:col-span-4 flex justify-center">
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full border-4 border-[#10b981] bg-[#0b121e] flex flex-col items-center justify-center text-center p-6 shadow-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Add a photo of Yoseph.
                </span>
              </div>
            </div>

            {/* Right: Copy & contact */}
            <div className="md:col-span-8 space-y-5 text-center md:text-left">
              <h2 className="text-[clamp(1.7rem,3.1vw,2.35rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-[#f1f5f9]">
                One person. Not a call centre.
              </h2>

              <p className="text-sm sm:text-base font-normal leading-relaxed text-slate-300">
                I&apos;m Yoseph Seleshi. I look at restaurant websites on a phone, find the thing that is costing you orders, and send you a picture of it. The person who sends that picture is the same person who builds the fix, and the same person who answers your text on a Friday when your chef changes a price. You get a dated picture back when it is live. I&apos;m based in Addis Ababa and I work with independent restaurants in the United States.
              </p>

              <div className="flex flex-col sm:flex-row items-center md:items-start gap-3 pt-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="min-h-[44px] inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>

                {whatsappDigits && (
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#f1f5f9] hover:text-emerald-400 underline underline-offset-4 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {WHATSAPP_PHONE}</span>
                  </a>
                )}
              </div>

              <p className="text-sm font-medium text-slate-400">
                I reply within one working day.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
