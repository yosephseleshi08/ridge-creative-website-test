import React, { useState } from 'react';
import { Check, ChevronDown, RotateCcw, ShoppingBag } from 'lucide-react';
import { PhoneFrame } from './PhoneFrame';
import { RidgeLogoMark } from './RidgeLogoMark';

interface InteractivePhoneExampleProps {
  onSendMeThis: () => void;
}

type ExampleTab = 'order' | 'menu' | 'prices';

interface OrderFoodItem {
  id: string;
  name: string;
  price: number;
  desc: string;
  gradient: string;
}

const ORDER_ITEMS: OrderFoodItem[] = [
  {
    id: 'burger',
    name: 'Cheeseburger',
    price: 12,
    desc: 'Grilled beef, cheddar, pickles on a toasted bun.',
    gradient: 'linear-gradient(135deg, #1f2937 0%, #374151 60%, #10b981 100%)',
  },
  {
    id: 'fries',
    name: 'Fries',
    price: 4,
    desc: 'Crisp golden cut potatoes with sea salt.',
    gradient: 'linear-gradient(135deg, #44403c 0%, #78716c 65%, #d6d3d1 100%)',
  },
  {
    id: 'tea',
    name: 'Iced Tea',
    price: 3,
    desc: 'Fresh-brewed black tea over ice with lemon.',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #047857 65%, #10b981 100%)',
  },
];

const CLEAR_MENU_ITEMS = [
  {
    id: 'burger',
    name: 'Cheeseburger',
    price: '$12',
    desc: 'Grilled patty, melted cheddar, lettuce, tomato, and house sauce on a warm bun.',
  },
  {
    id: 'fries',
    name: 'Fries',
    price: '$4',
    desc: 'Cut fresh and salted to order. Easy to share or keep for yourself.',
  },
  {
    id: 'tea',
    name: 'Iced Tea',
    price: '$3',
    desc: 'Brewed daily. Served unsweetened or lightly sweetened with a lemon slice.',
  },
  {
    id: 'chicken',
    name: 'Chicken Sandwich',
    price: '$11',
    desc: 'Crispy chicken breast with pickles and slaw on a toasted bun.',
  },
  {
    id: 'salad',
    name: 'Side Salad',
    price: '$5',
    desc: 'Crisp greens, cherry tomatoes, cucumber, and simple house dressing.',
  },
];

function FoodThumbSvg({ id }: { id: string }) {
  if (id === 'burger') {
    return (
      <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
        <path d="M10 22C10 14 16 10 24 10C32 10 38 14 38 22H10Z" fill="#e7e5e4" />
        <rect x="8" y="24" width="32" height="5" rx="2.5" fill="#44403c" />
        <rect x="10" y="22" width="28" height="3" fill="#f59e0b" />
        <rect x="10" y="30" width="28" height="6" rx="3" fill="#e7e5e4" />
      </svg>
    );
  }
  if (id === 'fries') {
    return (
      <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
        <rect x="16" y="10" width="4" height="16" rx="1.5" fill="#fef08a" />
        <rect x="22" y="8" width="4" height="18" rx="1.5" fill="#fde047" />
        <rect x="28" y="11" width="4" height="15" rx="1.5" fill="#facc15" />
        <path d="M13 22H35L32 38H16L13 22Z" fill="#1c1917" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
      <path d="M16 14H32L29 38H19L16 14Z" fill="#faf8f5" fillOpacity="0.92" />
      <path d="M17.5 21H30.5L28.5 36H19.5L17.5 21Z" fill="#d97706" />
      <line x1="27" y1="9" x2="23" y2="29" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="31" cy="14" r="4" fill="#fde047" />
    </svg>
  );
}

export default function InteractivePhoneExample({
  onSendMeThis,
}: InteractivePhoneExampleProps) {
  const [activeTab, setActiveTab] = useState<ExampleTab>('order');
  const [isBuiltMyWay, setIsBuiltMyWay] = useState(false);
  const [todayTaps, setTodayTaps] = useState(0);
  const [bagItems, setBagItems] = useState<OrderFoodItem[]>([]);
  const [expandedMenuId, setExpandedMenuId] = useState<string | null>('burger');

  const handleTabChange = (tab: ExampleTab) => {
    setActiveTab(tab);
    setBagItems([]);
    setTodayTaps(0);
  };

  const handleReset = () => {
    setIsBuiltMyWay(false);
    setTodayTaps(0);
    setBagItems([]);
    setExpandedMenuId('burger');
  };

  const handleTodayTap = () => {
    setTodayTaps((prev) => (prev < 7 ? prev + 1 : 7));
  };

  const handleAddItem = (item: OrderFoodItem) => {
    setBagItems((prev) => [...prev, item]);
  };

  const subtotal = bagItems.reduce((sum, item) => sum + item.price, 0);
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = Number((subtotal + tax).toFixed(2));

  const getUrl = () => {
    if (activeTab === 'order') {
      return isBuiltMyWay
        ? 'yourrestaurant.com/order'
        : 'order.another-company.com';
    }
    if (activeTab === 'menu') {
      return isBuiltMyWay
        ? 'yourrestaurant.com/menu'
        : 'yourrestaurant.com/menu-file.pdf';
    }
    return isBuiltMyWay
      ? 'yourrestaurant.com/menu'
      : 'delivery-app.com/example';
  };

  const urlTone = isBuiltMyWay ? 'good' : 'bad';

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

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 items-start">
          {/* Phone Frame Column */}
          <div className="md:col-span-6 flex flex-col items-center">
            {/* Segmented tab switcher */}
            <div
              role="tablist"
              aria-label="Choose a screen to test"
              className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-stone-200/80 mb-6 w-full max-w-[332px]"
            >
              {(
                [
                  { id: 'order', label: 'Order' },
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
                    onClick={() => handleTabChange(tab.id)}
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

            <PhoneFrame url={getUrl()} urlTone={urlTone}>
              {/* TAB 1: ORDER */}
              {activeTab === 'order' && !isBuiltMyWay && (
                <div className="p-3.5 space-y-3 bg-stone-100 min-h-full text-stone-800">
                  <div className="rounded-lg bg-stone-200 p-2.5 text-xs font-semibold text-center text-stone-700">
                    Delivery app banner: Join our app for a promo offer
                  </div>

                  <div className="rounded-xl bg-white border border-stone-200 p-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-stone-600">
                        Tap count
                      </p>
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-stone-900 text-white tabular-nums">
                        {todayTaps} / 7
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-stone-600">
                      <div className="p-2 rounded bg-stone-100">1. Another company logo</div>
                      <div className="p-2 rounded bg-stone-100">2. Create account or continue as guest</div>
                      <div className="p-2 rounded bg-stone-100">3. Extra delivery upsell screen</div>
                    </div>

                    <button
                      type="button"
                      onClick={handleTodayTap}
                      className="w-full min-h-[44px] rounded-lg bg-stone-800 hover:bg-stone-900 text-white text-xs font-bold px-3 py-2 cursor-pointer transition-colors"
                    >
                      {todayTaps < 7 ? 'Continue as guest' : 'Stopped at tap 7'}
                    </button>
                  </div>

                  {todayTaps >= 7 ? (
                    <div className="rounded-xl bg-stone-200 border border-stone-300 p-4 text-center space-y-1">
                      <p className="text-sm font-bold text-stone-900">
                        This is where most guests stop.
                      </p>
                      <p className="text-xs text-stone-600">
                        Too many steps on another website.
                      </p>
                    </div>
                  ) : (
                    <p className="text-[11px] text-center text-stone-500">
                      Keep tapping to see how many clicks it takes.
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'order' && isBuiltMyWay && (
                <div className="bg-[#faf8f5] min-h-full flex flex-col">
                  <div className="bg-stone-100 text-stone-900 px-4 py-3 flex items-center justify-between border-b border-stone-200">
                    <div className="flex items-center gap-2">
                      <RidgeLogoMark className="w-5 h-5" strokeColor="#047857" />
                      <span className="font-bold text-xs tracking-tight">
                        Example Restaurant
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                      Pickup
                    </span>
                  </div>

                  <div className="p-3 space-y-2.5 flex-1">
                    {ORDER_ITEMS.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl bg-white border border-stone-200 p-2.5 flex items-center gap-3"
                      >
                        <div
                          className="w-12 h-12 rounded-lg shrink-0 flex items-center justify-center"
                          style={{ background: item.gradient }}
                        >
                          <FoodThumbSvg id={item.id} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <p className="text-sm font-bold text-stone-900 truncate">
                              {item.name}
                            </p>
                            <span className="text-sm font-mono font-semibold text-stone-900 tabular-nums">
                              ${item.price}
                            </span>
                          </div>
                          <p className="text-[11px] text-stone-600 leading-snug">
                            {item.desc}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddItem(item)}
                          className="min-h-[44px] px-3 rounded-lg bg-[#10b981] hover:bg-[#0da371] text-stone-950 text-xs font-bold transition-colors cursor-pointer shrink-0"
                        >
                          Add
                        </button>
                      </div>
                    ))}

                    {bagItems.length >= 3 && (
                      <div className="rounded-xl bg-white text-stone-900 p-3.5 border border-stone-300 shadow-2xl space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                          Order summary
                        </p>
                        <div className="space-y-1 text-xs font-mono tabular-nums">
                          <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Tax</span>
                            <span>${tax.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between pt-1.5 border-t border-stone-200 text-sm font-bold text-stone-900">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-stone-600 pt-1">
                          Example only. No payment is taken and no order is sent.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Sticky View Bag bar */}
                  <div className="sticky bottom-0 bg-stone-900 text-white px-4 py-2.5 flex items-center justify-between border-t border-stone-800">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <ShoppingBag className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      <span className="tabular-nums">
                        Bag: {bagItems.length} {bagItems.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#10b981] hover:bg-[#0da371] text-stone-950 text-xs font-mono font-bold tabular-nums transition-colors">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              )}

              {/* TAB 2: MENU */}
              {activeTab === 'menu' && !isBuiltMyWay && (
                <div className="p-3.5 min-h-full bg-stone-100 flex flex-col justify-between gap-3">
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
                <div className="p-3.5 space-y-2.5 bg-[#faf8f5] min-h-full">
                  <div className="pb-2 border-b border-stone-200">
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
                          onClick={() => setExpandedMenuId(isOpen ? null : item.id)}
                          className="w-full min-h-[48px] px-3.5 py-3 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-stone-50 transition-colors"
                        >
                          <span className="text-[15px] font-bold text-stone-900">
                            {item.name}
                          </span>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[15px] font-mono font-semibold text-stone-900 tabular-nums">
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
                          <div className="px-3.5 pb-3 text-sm font-normal text-stone-600 leading-relaxed">
                            {item.desc}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TAB 3: PRICES — identical neutral styling for Website and App columns */}
              {activeTab === 'prices' && !isBuiltMyWay && (
                <div className="p-4 min-h-full bg-[#faf8f5] flex flex-col justify-center gap-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-white border border-stone-200 p-3 text-center space-y-1.5">
                      <p className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
                        On your website
                      </p>
                      <p className="text-xs font-medium text-stone-600">
                        Cheeseburger
                      </p>
                      <p className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
                        $12
                      </p>
                    </div>

                    <div className="rounded-xl bg-white border border-stone-200 p-3 text-center space-y-1.5">
                      <p className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
                        On the app
                      </p>
                      <p className="text-xs font-medium text-stone-600">
                        Cheeseburger
                      </p>
                      <p className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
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
                <div className="p-5 min-h-full bg-[#faf8f5] flex flex-col justify-center items-center text-center gap-4">
                  <div className="w-full rounded-2xl bg-white border border-stone-200 p-6 space-y-3 shadow-sm">
                    <div className="mx-auto w-12 h-12 rounded-full bg-[#10b981] text-stone-950 flex items-center justify-center">
                      <Check className="w-7 h-7" strokeWidth={3} aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-stone-600">Cheeseburger</p>
                    <p className="text-4xl font-bold font-mono text-stone-900 tabular-nums">
                      $12
                    </p>
                    <p className="text-sm font-bold text-emerald-700">
                      One price, everywhere.
                    </p>
                  </div>
                </div>
              )}
            </PhoneFrame>
          </div>

          {/* Control Column */}
          <div className="md:col-span-6 space-y-6 md:pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
              TRY IT YOURSELF
            </p>

            {/* Master Toggle */}
            <div className="rounded-2xl bg-[#0b121e] border border-slate-800/80 p-4 sm:p-5 space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  aria-pressed={!isBuiltMyWay}
                  onClick={() => setIsBuiltMyWay(false)}
                  className={`flex-1 min-h-[50px] px-4 py-3 rounded-xl text-sm font-bold text-left sm:text-center border transition-colors cursor-pointer ${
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
                  className={`flex-1 min-h-[50px] px-4 py-3 rounded-xl text-sm font-bold text-left sm:text-center border transition-colors cursor-pointer ${
                    isBuiltMyWay
                      ? 'bg-[#10b981] border-[#10b981] text-stone-950'
                      : 'bg-[#080c14] border-slate-800 text-slate-400 hover:border-emerald-500/50 hover:text-slate-200'
                  }`}
                >
                  Show it the way I build it
                </button>
              </div>
            </div>

            {/* Live Readout Card */}
            <div className="rounded-2xl bg-[#0b121e] text-[#f1f5f9] border border-slate-800/80 p-5 sm:p-6 space-y-3.5 shadow-lg">
              {[
                {
                  label: 'Where the guest is',
                  value: isBuiltMyWay ? 'your website' : 'another website',
                  good: isBuiltMyWay,
                },
                {
                  label: 'Taps to place an order',
                  value: isBuiltMyWay ? '3' : '7',
                  good: isBuiltMyWay,
                },
                {
                  label: 'Can they read it without zooming',
                  value: isBuiltMyWay ? 'Yes' : 'No',
                  good: isBuiltMyWay,
                },
                {
                  label: 'Same price everywhere',
                  value: isBuiltMyWay ? 'Yes' : 'No',
                  good: isBuiltMyWay,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 pb-3 border-b border-white/[0.08] last:border-b-0 last:pb-0"
                >
                  <span className="text-sm font-medium text-slate-300">
                    {row.label}
                  </span>
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums whitespace-nowrap ${
                      row.good ? 'text-emerald-400' : 'text-slate-300'
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[48px] px-5 py-3 rounded-xl border border-slate-700 text-slate-200 hover:bg-[#0f1829] hover:border-slate-500 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset the example</span>
              </button>

              <button
                type="button"
                onClick={onSendMeThis}
                className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#10b981] hover:bg-[#0da371] text-stone-950 text-sm font-bold inline-flex items-center justify-center transition-colors cursor-pointer glow-emerald"
              >
                Send me this for my restaurant
              </button>
            </div>
          </div>
        </div>

        <p className="mt-12 text-center text-xs sm:text-sm font-normal text-slate-400 max-w-2xl mx-auto">
          Example Restaurant is not a real business. All food, prices and screens are made up to show how the difference feels.
        </p>
      </div>
    </section>
  );
}
