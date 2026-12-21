import React, { useEffect, useState } from 'react';
import {
  BatteryCharging,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Home,
  Lock,
  MoreVertical,
  Plus,
  RotateCw,
  Wifi,
} from 'lucide-react';
import cheeseburgerImg from '../assets/images/dish_cheeseburger_1797856498446.jpg';
import friesImg from '../assets/images/dish_fries_1797856498360.jpg';
import icedTeaImg from '../assets/images/dish_iced_tea_1797856499666.jpg';
import chickenSandwichImg from '../assets/images/dish_chicken_sandwich_1797856499044.jpg';
import sideSaladImg from '../assets/images/dish_side_salad_1797856500433.jpg';

interface InteractivePhoneExampleProps {
  onSendMeThis: () => void;
}

type ExampleTab = 'menu' | 'prices';

const CLEAR_MENU_ITEMS = [
  {
    id: 'burger',
    name: 'Cheeseburger',
    price: '$12',
    desc: 'Grilled patty, melted cheddar, lettuce, tomato, and house sauce on a warm bun.',
    image: cheeseburgerImg,
  },
  {
    id: 'fries',
    name: 'Fries',
    price: '$4',
    desc: 'Cut fresh and salted to order. Easy to share or keep for yourself.',
    image: friesImg,
  },
  {
    id: 'tea',
    name: 'Iced Tea',
    price: '$3',
    desc: 'Brewed daily. Served unsweetened or lightly sweetened with a lemon slice.',
    image: icedTeaImg,
  },
  {
    id: 'chicken',
    name: 'Chicken Sandwich',
    price: '$11',
    desc: 'Crispy chicken breast with pickles and slaw on a toasted bun.',
    image: chickenSandwichImg,
  },
  {
    id: 'salad',
    name: 'Side Salad',
    price: '$5',
    desc: 'Crisp greens, cherry tomatoes, cucumber, and simple house dressing.',
    image: sideSaladImg,
  },
];

const AUTO_SWITCH_MS = 7000;

export default function InteractivePhoneExample({
  onSendMeThis,
}: InteractivePhoneExampleProps) {
  const [activeTab, setActiveTab] = useState<ExampleTab>('menu');
  const [isBuiltMyWay, setIsBuiltMyWay] = useState(false);
  const [expandedMenuId, setExpandedMenuId] = useState<string | null>('burger');

  // Auto-switch between Menu and Prices every 7 seconds; resets when tab changes
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveTab((prev) => (prev === 'menu' ? 'prices' : 'menu'));
    }, AUTO_SWITCH_MS);

    return () => window.clearInterval(timer);
  }, [activeTab]);

  const getUrl = () => {
    if (activeTab === 'menu') {
      return isBuiltMyWay
        ? 'yourrestaurant.com/menu'
        : 'yourrestaurant.com/menu-file.pdf';
    }
    return isBuiltMyWay
      ? 'yourrestaurant.com/menu'
      : 'delivery-app.com/example';
  };

  const urlSecure = isBuiltMyWay;

  return (
    <section
      id="see-it-work"
      className="midnight-surface text-[#f1f5f9] py-16 sm:py-24 border-y border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <h2 className="text-[clamp(1.7rem,3.1vw,2.4rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-[#f1f5f9]">
            See the difference on a phone
          </h2>
          <p className="text-[15px] sm:text-base font-normal leading-[1.68] text-slate-300">
            This is an example restaurant with made-up food and prices. Tap through it yourself.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 items-center">
          {/* Phone Frame Column */}
          <div className="md:col-span-6 flex flex-col items-center">
            {/* Two-tab switcher: Menu & Prices only */}
            <div
              role="tablist"
              aria-label="Choose a screen to test"
              className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-stone-200/80 mb-6 w-full max-w-[332px]"
            >
              {(
                [
                  { id: 'menu', label: 'Menu' },
                  { id: 'prices', label: 'Prices' },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[44px] px-3 rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#10b981] text-stone-950 shadow-sm'
                        : 'text-stone-700 hover:text-stone-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Fancy realistic phone shell with mobile Chrome browser chrome */}
            <div className="relative w-full max-w-[332px] mx-auto">
              {/* Subtle metallic side buttons */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -left-[3px] top-24 w-[3px] h-7 rounded-l bg-slate-500/70"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -left-[3px] top-36 w-[3px] h-11 rounded-l bg-slate-500/70"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -right-[3px] top-32 w-[3px] h-14 rounded-r bg-slate-500/70"
              />

              {/* Outer titanium bezel */}
              <div className="rounded-[44px] bg-gradient-to-b from-slate-600/70 via-slate-800 to-slate-900 p-[2px] shadow-[0_30px_70px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.06)]">
                <div className="rounded-[42px] bg-[#0a0f18] p-2.5">
                  <div className="rounded-[33px] bg-[#faf8f5] text-stone-900 overflow-hidden flex flex-col ring-1 ring-black/10">
                    {/* Realistic Status Bar + Dynamic Island */}
                    <div className="bg-[#0a0f18] text-[#f1f5f9] px-5 pt-2.5 pb-2 flex items-center justify-between text-[11px] font-semibold">
                      <span className="font-mono tabular-nums">9:41</span>
                      <div
                        className="w-[88px] h-[22px] rounded-full bg-black border border-white/[0.08] flex items-center justify-end pr-2"
                        aria-hidden="true"
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-900 ring-1 ring-sky-400/35" />
                      </div>
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <Wifi className="w-3.5 h-3.5" />
                        <BatteryCharging className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Mobile Chrome top browser toolbar */}
                    <div className="bg-[#f1f3f4] px-2.5 py-2 border-b border-stone-300/80 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveTab((prev) =>
                            prev === 'menu' ? 'prices' : 'menu'
                          )
                        }
                        aria-label="Switch screen"
                        className="w-7 h-7 rounded-full inline-flex items-center justify-center text-stone-600 hover:bg-stone-200/80 transition-colors cursor-pointer shrink-0"
                      >
                        <Home className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      {/* Omnibox URL pill */}
                      <div
                        className={`flex-1 min-w-0 h-8 px-2.5 rounded-full border flex items-center gap-1.5 transition-colors ${
                          urlSecure
                            ? 'bg-white border-emerald-600/40 text-emerald-900'
                            : 'bg-white border-stone-300 text-stone-700'
                        }`}
                      >
                        <Lock
                          className={`w-3 h-3 shrink-0 ${
                            urlSecure ? 'text-emerald-700' : 'text-stone-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[10.5px] font-medium truncate">
                          {getUrl()}
                        </span>
                      </div>

                      {/* Chrome tab counter badge */}
                      <div
                        className="w-5 h-5 rounded-[5px] border-[1.5px] border-stone-600 flex items-center justify-center font-mono text-[10px] font-bold text-stone-700 shrink-0"
                        aria-hidden="true"
                      >
                        2
                      </div>

                      <MoreVertical
                        className="w-4 h-4 text-stone-600 shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Inner screen (scrollbar hidden so auto-switch stays smooth with zero width jump) */}
                    <div className="w-full h-[416px] overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar bg-[#faf8f5] text-stone-900">
                      {/* TAB 1: MENU */}
                      {activeTab === 'menu' && !isBuiltMyWay && (
                        <div
                          key="menu-before"
                          className="p-3.5 min-h-full bg-stone-100 flex flex-col justify-between gap-3 screen-fade-in"
                        >
                          <div className="relative rounded-lg bg-white border border-stone-300 shadow-inner p-2.5 overflow-hidden flex-1 flex flex-col justify-center">
                            <div className="grid grid-cols-3 gap-1.5 text-[4.5px] leading-[1.3] text-stone-700 opacity-80 select-none font-mono">
                              <div className="space-y-1">
                                <p className="font-bold">APPETIZERS</p>
                                <p>Garlic Knots .... 7.99</p>
                                <p>Mozz Sticks ..... 8.50</p>
                                <p>Wings (6) ....... 11.25</p>
                                <p>Wings (12) ...... 19.50</p>
                                <p>Calamari ........ 13.00</p>
                                <p className="font-bold pt-1">SOUPS</p>
                                <p>Tomato Basil .... 6.00</p>
                                <p>Chicken Noodle .. 6.00</p>
                                <p>Clam Chowder .... 7.50</p>
                              </div>
                              <div className="space-y-1">
                                <p className="font-bold">BURGERS</p>
                                <p>Classic ......... 12.00</p>
                                <p>Double Cheese ... 15.00</p>
                                <p>Mushroom Swiss .. 13.50</p>
                                <p>Veggie Melt ..... 12.50</p>
                                <p className="font-bold pt-1">SANDWICHES</p>
                                <p>Chicken ......... 11.00</p>
                                <p>BLT Club ........ 11.50</p>
                                <p>Steak Sub ....... 13.99</p>
                              </div>
                              <div className="space-y-1">
                                <p className="font-bold">SIDES</p>
                                <p>Fries ........... 4.00</p>
                                <p>Onion Rings ..... 5.50</p>
                                <p>Side Salad ...... 5.00</p>
                                <p className="font-bold pt-1">DRINKS</p>
                                <p>Iced Tea ........ 3.00</p>
                                <p>Lemonade ........ 3.50</p>
                                <p>Soda ............ 2.75</p>
                              </div>
                            </div>

                            {/* Pinch-zoom hint overlay */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                              <div className="pinch-hint rounded-full bg-stone-900/85 text-emerald-400 p-3 shadow-lg">
                                <svg
                                  viewBox="0 0 32 32"
                                  fill="none"
                                  className="w-7 h-7"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M7 25L14 18M14 18H9M14 18V23"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                  <path
                                    d="M25 7L18 14M18 14H23M18 14V9"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </div>
                            </div>
                          </div>

                          <p className="text-center text-sm font-bold text-stone-900">
                            Pinch to read. Most people don&apos;t.
                          </p>
                        </div>
                      )}

                      {activeTab === 'menu' && isBuiltMyWay && (
                        <div
                          key="menu-after"
                          className="p-3 space-y-1.5 bg-[#faf8f5] min-h-full screen-fade-in"
                        >
                          <div className="pb-1.5 px-0.5 border-b border-stone-200">
                            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                              Tap any dish
                            </p>
                          </div>

                          {CLEAR_MENU_ITEMS.map((item) => {
                            const isOpen = expandedMenuId === item.id;
                            return (
                              <div
                                key={item.id}
                                className="rounded-xl bg-white border border-stone-200 overflow-hidden"
                              >
                                <button
                                  type="button"
                                  aria-expanded={isOpen}
                                  onClick={() =>
                                    setExpandedMenuId(isOpen ? null : item.id)
                                  }
                                  className="w-full min-h-[52px] px-2.5 py-1.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-stone-50 transition-colors"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      referrerPolicy="no-referrer"
                                      className="w-10 h-10 rounded-lg object-cover shrink-0 border border-stone-200/80"
                                    />
                                    <span className="text-[13.5px] font-bold text-stone-900 truncate">
                                      {item.name}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <span className="text-[13.5px] font-mono font-semibold text-stone-900 tabular-nums">
                                      {item.price}
                                    </span>
                                    <ChevronDown
                                      className={`w-4 h-4 text-emerald-700 transition-transform ${
                                        isOpen ? 'rotate-180' : ''
                                      }`}
                                      aria-hidden="true"
                                    />
                                  </div>
                                </button>
                                {isOpen && (
                                  <div className="px-3 pb-2.5 pt-0.5 text-[12.5px] font-normal text-stone-600 leading-snug">
                                    {item.desc}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* TAB 2: PRICES */}
                      {activeTab === 'prices' && !isBuiltMyWay && (
                        <div
                          key="prices-before"
                          className="p-4 min-h-full bg-[#faf8f5] flex flex-col justify-center gap-4 screen-fade-in"
                        >
                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="rounded-xl bg-white border border-stone-200 p-3 text-center space-y-2">
                              <img
                                src={cheeseburgerImg}
                                alt="Cheeseburger"
                                referrerPolicy="no-referrer"
                                className="w-full aspect-[4/3] rounded-lg object-cover border border-stone-200/70"
                              />
                              <p className="font-mono text-[11px] font-semibold text-stone-900 tabular-nums">
                                On your website
                              </p>
                              <p className="text-xs font-medium text-stone-600">
                                Cheeseburger
                              </p>
                              <p className="font-mono text-sm font-bold text-stone-900 tabular-nums">
                                $12
                              </p>
                            </div>

                            <div className="rounded-xl bg-white border border-stone-200 p-3 text-center space-y-2">
                              <img
                                src={cheeseburgerImg}
                                alt="Cheeseburger"
                                referrerPolicy="no-referrer"
                                className="w-full aspect-[4/3] rounded-lg object-cover border border-stone-200/70"
                              />
                              <p className="font-mono text-[11px] font-semibold text-stone-900 tabular-nums">
                                On the app
                              </p>
                              <p className="text-xs font-medium text-stone-600">
                                Cheeseburger
                              </p>
                              <p className="font-mono text-sm font-bold text-stone-900 tabular-nums">
                                $15.60
                              </p>
                            </div>
                          </div>

                          <div className="rounded-xl bg-stone-100 border border-stone-200 p-4 text-center">
                            <p className="text-sm font-bold text-stone-900 font-mono tabular-nums">
                              Same burger. $3.60 apart.
                            </p>
                          </div>
                        </div>
                      )}

                      {activeTab === 'prices' && isBuiltMyWay && (
                        <div
                          key="prices-after"
                          className="p-5 min-h-full bg-[#faf8f5] flex flex-col justify-center items-center text-center gap-4 screen-fade-in"
                        >
                          <div className="w-full rounded-2xl bg-white border border-stone-200 p-5 space-y-3 shadow-sm">
                            <div className="relative mx-auto w-24 h-24">
                              <img
                                src={cheeseburgerImg}
                                alt="Cheeseburger"
                                referrerPolicy="no-referrer"
                                className="w-24 h-24 rounded-2xl object-cover border border-stone-200/80 shadow-sm"
                              />
                              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#10b981] text-stone-950 flex items-center justify-center ring-2 ring-white">
                                <Check className="w-5 h-5" strokeWidth={3} aria-hidden="true" />
                              </div>
                            </div>
                            <p className="text-sm font-semibold text-stone-600 pt-1">
                              Cheeseburger
                            </p>
                            <p className="text-4xl font-bold font-mono text-stone-900 tabular-nums">
                              $12
                            </p>
                            <p className="text-sm font-bold text-emerald-700">
                              One price, everywhere.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Mobile Chrome bottom navigation bar */}
                    <div className="bg-[#f1f3f4] border-t border-stone-300/80 px-4 pt-1.5 pb-1 flex items-center justify-between text-stone-700">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveTab((prev) =>
                            prev === 'menu' ? 'prices' : 'menu'
                          )
                        }
                        aria-label="Previous page"
                        className="w-8 h-8 rounded-full inline-flex items-center justify-center text-stone-700 hover:bg-stone-200/90 active:bg-stone-300/80 transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveTab((prev) =>
                            prev === 'menu' ? 'prices' : 'menu'
                          )
                        }
                        aria-label="Next page"
                        className="w-8 h-8 rounded-full inline-flex items-center justify-center text-stone-700 hover:bg-stone-200/90 active:bg-stone-300/80 transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span
                        className="w-6 h-6 rounded-full bg-stone-200 inline-flex items-center justify-center text-stone-700"
                        aria-hidden="true"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </span>
                      <RotateCw
                        className="w-3.5 h-3.5 text-stone-600"
                        aria-hidden="true"
                      />
                      <span
                        className="font-mono text-[9px] font-bold text-stone-500"
                        aria-hidden="true"
                      >
                        7s
                      </span>
                    </div>

                    {/* Gesture bar */}
                    <div
                      className="bg-[#f1f3f4] pb-2 pt-0.5 flex justify-center"
                      aria-hidden="true"
                    >
                      <div className="w-24 h-1 rounded-full bg-stone-400/75" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Control Column — only TRY IT YOURSELF toggle buttons + primary CTA */}
          <div className="md:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
              TRY IT YOURSELF
            </p>

            {/* Master Toggle */}
            <div className="rounded-2xl bg-[#0b121e] border border-slate-800/80 p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  aria-pressed={!isBuiltMyWay}
                  onClick={() => setIsBuiltMyWay(false)}
                  className={`flex-1 min-h-[52px] px-4 py-3 rounded-xl text-sm font-bold text-left sm:text-center border transition-colors cursor-pointer ${
                    !isBuiltMyWay
                      ? 'bg-[#0f1829] border-slate-500 text-[#f1f5f9]'
                      : 'bg-[#080c14] border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                  }`}
                >
                  Show it the way most sites work today
                </button>
                <button
                  type="button"
                  aria-pressed={isBuiltMyWay}
                  onClick={() => setIsBuiltMyWay(true)}
                  className={`flex-1 min-h-[52px] px-4 py-3 rounded-xl text-sm font-bold text-left sm:text-center border transition-colors cursor-pointer ${
                    isBuiltMyWay
                      ? 'bg-[#10b981] border-[#10b981] text-stone-950'
                      : 'bg-[#080c14] border-slate-800 text-slate-400 hover:border-emerald-500/50 hover:text-slate-200'
                  }`}
                >
                  Show it the way I build it
                </button>
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              type="button"
              onClick={onSendMeThis}
              className="w-full min-h-[50px] px-6 py-3.5 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 text-sm sm:text-base font-bold inline-flex items-center justify-center transition-colors cursor-pointer glow-emerald"
            >
              Send me this for my restaurant
            </button>
          </div>
        </div>

        <p className="mt-12 text-center text-xs sm:text-sm font-normal text-slate-400 max-w-2xl mx-auto">
          Example Restaurant is not a real business. All food, prices and screens are made up to show how the difference feels.
        </p>
      </div>
    </section>
  );
}
