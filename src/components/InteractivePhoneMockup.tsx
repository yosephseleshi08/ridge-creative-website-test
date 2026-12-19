import React, { useState } from 'react';
import { Lock, Plus, Minus, ShoppingBag, Check, FileText, ArrowLeft } from 'lucide-react';
import {
  CUISINE_PRESETS,
  CuisineMenuItem,
  getDynamicCaptureDate,
} from '../data/siteData';

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

type SimulatorTab = 'handoff' | 'menu' | 'prices';

export function InteractivePhoneMockup() {
  const [selectedCuisineId, setSelectedCuisineId] = useState<string>(CUISINE_PRESETS[0].id);
  const [activeTab, setActiveTab] = useState<SimulatorTab>('handoff');
  const [handoffMode, setHandoffMode] = useState<'before' | 'after'>('after');
  const [menuFormatMode, setMenuFormatMode] = useState<'file' | 'html'>('html');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showBagDrawer, setShowBagDrawer] = useState(false);
  const [showCheckoutPreview, setShowCheckoutPreview] = useState(false);

  const activeCuisine =
    CUISINE_PRESETS.find((c) => c.id === selectedCuisineId) || CUISINE_PRESETS[0];
  const captureDate = getDynamicCaptureDate();

  const handleSelectCuisine = (id: string) => {
    setSelectedCuisineId(id);
    setCart([]);
    setShowBagDrawer(false);
    setShowCheckoutPreview(false);
  };

  const addToCart = (item: CuisineMenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const cartItemCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const isOffDomain = activeTab === 'handoff' && handoffMode === 'before';
  const addressBarHost = isOffDomain
    ? activeCuisine.thirdPartyHost
    : `${activeCuisine.sampleDomain}/order`;

  const tabHeading =
    activeTab === 'handoff'
      ? 'Seam 1 · Domain & Checkout Continuity'
      : activeTab === 'menu'
      ? 'Seam 2 · Tappable HTML vs. Downloaded File'
      : 'Seam 3 · Cross-Channel Price Comparison';

  const tabContextCopy =
    activeTab === 'handoff'
      ? `When a guest taps Order on ${activeCuisine.sampleDomain}, a broken handoff sends them to ${activeCuisine.thirdPartyHost}. ${activeCuisine.exitFriction}`
      : activeTab === 'menu'
      ? `Instead of forcing mobile visitors to download ${activeCuisine.pdfFilename} (${activeCuisine.pdfSizeLabel}), the ordering layer renders readable categories directly inside their browser.`
      : 'Side-by-side comparison shows identical dish prices as displayed to guests on each surface — helping you spot mismatches without guessing or altering what you charge.';

  return (
    <section
      id="seam-demo"
      className="py-16 sm:py-24 border-t border-slate-800/80 font-dmsans scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#10b981] mb-2">
            Interactive Guest-Journey Simulator
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-[1.12] text-balance">
            Inspect the Three Seams Guests Actually Hit on a Phone.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mt-3 leading-relaxed">
            Switch cuisines below to test the ordering handoff, compare PDF vs. mobile HTML menus, and review neutral cross-channel dish pricing with empty-cart controls.
          </p>
        </div>

        {/* Cuisine Switcher Bar */}
        <div className="mb-10 pb-6 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 shrink-0">
            Sample Kitchen Cuisine:
          </span>
          <div className="flex flex-wrap gap-2">
            {CUISINE_PRESETS.map((preset) => {
              const isSelected = preset.id === activeCuisine.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectCuisine(preset.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#10b981] text-stone-950 font-bold'
                      : 'bg-[#0b121e] text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Simulator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 5 Cols: Context + Checklist + Honesty Disclosure */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="bg-[#0b121e] border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
              <p className="text-xs font-mono text-emerald-400 break-all">
                Sample Domain: {activeCuisine.sampleDomain} · Captured {captureDate}
              </p>

              <h3 className="font-playfair font-bold text-2xl text-white leading-snug">
                {tabHeading}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                {tabContextCopy}
              </p>

              <ul className="space-y-2.5 pt-2 border-t border-slate-800">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <Check className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                  <span>
                    Starts with an empty bag — tap Add to verify item controls and inline checkout preview.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <Check className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                  <span>
                    Existing POS terminal and kitchen workflow remain untouched underneath.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-[#0e1626] border border-slate-800 rounded-2xl p-5 space-y-2">
              <h4 className="font-playfair font-bold text-base text-white">
                Concept Disclosure
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Concept. No payment collected. No order transmitted. POS connection subject to technical confirmation.
              </p>
            </div>
          </div>

          {/* Right 7 Cols: Interactive Mobile Chassis */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="w-full max-w-[380px] bg-[#0d131f] border-[5px] border-slate-700/80 rounded-[38px] p-2.5 shadow-2xl">
              <div className="relative bg-[#faf8f5] text-stone-900 rounded-[28px] pt-4 pb-4 px-3.5 min-h-[540px] flex flex-col justify-between overflow-hidden">
                <div className="flex flex-col flex-1 min-h-0">
                  {/* Address Bar Chrome */}
                  <div className="bg-stone-200/80 rounded-xl px-2.5 py-1.5 mb-3 flex items-center justify-between gap-2 text-[11px] font-mono text-stone-700 min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Lock
                        className={`w-3 h-3 shrink-0 ${
                          isOffDomain ? 'text-stone-500' : 'text-emerald-700'
                        }`}
                      />
                      <span className="truncate">{addressBarHost}</span>
                    </div>
                    <span
                      className={`shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                        isOffDomain
                          ? 'bg-stone-300 text-stone-700'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {isOffDomain ? 'Off-domain' : 'Your domain'}
                    </span>
                  </div>

                  {/* Tab Switcher */}
                  <div
                    role="tablist"
                    aria-label="Inspect guest seams"
                    className="grid grid-cols-3 gap-1 bg-stone-200/80 p-1 rounded-xl mb-3"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'handoff'}
                      onClick={() => {
                        setActiveTab('handoff');
                        setShowBagDrawer(false);
                        setShowCheckoutPreview(false);
                      }}
                      className={`min-h-[36px] py-1.5 px-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        activeTab === 'handoff'
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      Handoff
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'menu'}
                      onClick={() => {
                        setActiveTab('menu');
                        setShowBagDrawer(false);
                        setShowCheckoutPreview(false);
                      }}
                      className={`min-h-[36px] py-1.5 px-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        activeTab === 'menu'
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      Phone Menu
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'prices'}
                      onClick={() => {
                        setActiveTab('prices');
                        setShowBagDrawer(false);
                        setShowCheckoutPreview(false);
                      }}
                      className={`min-h-[36px] py-1.5 px-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        activeTab === 'prices'
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      Price Check
                    </button>
                  </div>

                  {/* TAB 1: Handoff */}
                  {activeTab === 'handoff' && (
                    <div className="flex-1 flex flex-col justify-between min-h-0">
                      <div className="space-y-2.5 overflow-y-auto pr-0.5">
                        {/* Before / After Sub-toggle */}
                        <div className="flex items-center justify-between gap-2 bg-stone-100 border border-stone-200 rounded-xl p-1">
                          <button
                            type="button"
                            onClick={() => {
                              setHandoffMode('before');
                              setShowBagDrawer(false);
                              setShowCheckoutPreview(false);
                            }}
                            className={`flex-1 min-h-[32px] text-[11px] font-semibold rounded-lg px-2 py-1 transition-colors cursor-pointer ${
                              handoffMode === 'before'
                                ? 'bg-stone-900 text-white'
                                : 'text-stone-600 hover:text-stone-900'
                            }`}
                          >
                            Current Exit
                          </button>
                          <button
                            type="button"
                            onClick={() => setHandoffMode('after')}
                            className={`flex-1 min-h-[32px] text-[11px] font-bold rounded-lg px-2 py-1 transition-colors cursor-pointer ${
                              handoffMode === 'after'
                                ? 'bg-[#10b981] text-stone-950'
                                : 'text-stone-600 hover:text-stone-900'
                            }`}
                          >
                            Ridge Layer
                          </button>
                        </div>

                        {handoffMode === 'before' ? (
                          <div className="space-y-2.5 text-left">
                            <div className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                              <p className="text-[10px] font-mono uppercase tracking-wider text-stone-500">
                                External Portal · Off-Domain
                              </p>
                              <h4 className="font-playfair font-bold text-sm text-stone-900">
                                Beverages &amp; Retail Bottles
                              </h4>
                              <p className="text-xs text-stone-600 leading-relaxed">
                                {activeCuisine.exitFriction}
                              </p>
                            </div>

                            <div className="bg-stone-100 border border-stone-200 rounded-xl p-3 flex items-center justify-between gap-2">
                              <div>
                                <p className="text-xs font-semibold text-stone-800">
                                  Signature Entrees Below Fold
                                </p>
                                <p className="text-[11px] text-stone-500">
                                  Placeholder tiles · Brand header removed
                                </p>
                              </div>
                              <span className="text-[10px] font-mono bg-stone-200 text-stone-700 px-2 py-1 rounded">
                                No img
                              </span>
                            </div>

                            <div className="bg-white border border-stone-200 rounded-xl p-3 text-[11px] text-stone-600">
                              Tap <strong className="text-stone-900">Ridge Layer</strong> above to compare ordering inside {activeCuisine.sampleDomain}.
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2 text-left">
                            <div className="flex items-center justify-between text-[11px] text-stone-600 px-0.5">
                              <span className="font-semibold text-stone-900">
                                {activeCuisine.restaurantName}
                              </span>
                              <span className="font-mono text-emerald-800 font-semibold">
                                Mains First
                              </span>
                            </div>

                            {activeCuisine.items.map((item) => (
                              <div
                                key={item.id}
                                className="bg-white border border-stone-200 rounded-xl p-2.5 flex items-start justify-between gap-2.5"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <h4 className="font-playfair font-bold text-xs text-stone-950">
                                      {item.name}
                                    </h4>
                                    <span className="text-[10px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded">
                                      {item.category}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-stone-600 mt-0.5 leading-snug">
                                    {item.desc}
                                  </p>
                                </div>

                                <div className="flex flex-col items-end shrink-0 gap-1">
                                  <span className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
                                    ${item.price.toFixed(2)}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => addToCart(item)}
                                    className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#10b981] hover:bg-[#0da371] text-stone-950 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                                    aria-label={`Add ${item.name}`}
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>Add</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Footer Container inside Handoff -> After (Ridge Layer) */}
                      {handoffMode === 'after' && (
                        <div className="mt-3 pt-2 border-t border-stone-200">
                          <div className="bg-stone-900 text-white rounded-xl p-2.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <div className="w-7 h-7 rounded-lg bg-stone-800 text-emerald-400 flex items-center justify-center shrink-0">
                                <ShoppingBag className="w-3.5 h-3.5" />
                              </div>
                              <div className="text-left min-w-0">
                                <div className="text-[11px] font-bold leading-tight truncate">
                                  {cartItemCount === 0
                                    ? 'Bag is empty'
                                    : `${cartItemCount} ${cartItemCount === 1 ? 'item' : 'items'} selected`}
                                </div>
                                <div className="text-[10px] text-stone-300 font-mono tabular-nums leading-tight">
                                  Subtotal: ${cartSubtotal.toFixed(2)}
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setShowBagDrawer(!showBagDrawer);
                                setShowCheckoutPreview(false);
                              }}
                              className="bg-[#10b981] hover:bg-[#0da371] text-stone-950 text-[11px] font-bold px-3 py-1.5 rounded-lg shrink-0 cursor-pointer transition-colors"
                            >
                              {showBagDrawer ? 'Close Bag' : 'View Bag'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 2: Phone Menu */}
                  {activeTab === 'menu' && (
                    <div className="flex-1 flex flex-col space-y-2.5 text-left">
                      <div className="flex items-center justify-between gap-2 bg-stone-100 border border-stone-200 rounded-xl p-1">
                        <button
                          type="button"
                          onClick={() => setMenuFormatMode('file')}
                          className={`flex-1 min-h-[32px] text-[11px] font-semibold rounded-lg px-2 py-1 transition-colors cursor-pointer ${
                            menuFormatMode === 'file'
                              ? 'bg-stone-900 text-white'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          Downloaded File
                        </button>
                        <button
                          type="button"
                          onClick={() => setMenuFormatMode('html')}
                          className={`flex-1 min-h-[32px] text-[11px] font-bold rounded-lg px-2 py-1 transition-colors cursor-pointer ${
                            menuFormatMode === 'html'
                              ? 'bg-[#10b981] text-stone-950'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          Mobile HTML
                        </button>
                      </div>

                      {menuFormatMode === 'file' ? (
                        <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <FileText className="w-5 h-5 text-stone-500 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <p className="font-mono text-xs font-semibold text-stone-900 break-all">
                                {activeCuisine.pdfFilename}
                              </p>
                              <p className="text-[11px] text-stone-600 mt-0.5">
                                {activeCuisine.pdfSizeLabel}
                              </p>
                            </div>
                          </div>

                          <div className="bg-stone-100 border border-stone-200 rounded-lg p-3 space-y-1.5 text-[11px] text-stone-700">
                            <p className="font-semibold text-stone-900">
                              Mobile Sidewalk Experience:
                            </p>
                            <p>
                              Requires cellular file download, horizontal pinch-and-zoom, and manual back navigation before ordering.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[11px] text-stone-600 px-0.5">
                            <span className="font-semibold text-stone-900">
                              Instant Mobile HTML
                            </span>
                            <span className="font-mono text-emerald-800 font-semibold">
                              0 KB PDF
                            </span>
                          </div>
                          {activeCuisine.items.map((item) => (
                            <div
                              key={item.id}
                              className="bg-white border border-stone-200 rounded-xl p-2.5 space-y-1"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="font-playfair font-bold text-xs text-stone-950">
                                  {item.name}
                                </h4>
                                <span className="font-mono text-xs font-semibold text-stone-900 tabular-nums">
                                  ${item.price.toFixed(2)}
                                </span>
                              </div>
                              <p className="text-[11px] text-stone-600 leading-snug">
                                {item.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: Price Check */}
                  {activeTab === 'prices' && (
                    <div className="flex-1 flex flex-col space-y-3 text-left">
                      <div className="flex items-center justify-between text-[11px] text-stone-600 px-0.5">
                        <span className="font-semibold text-stone-900">
                          {activeCuisine.restaurantName}
                        </span>
                        <span className="font-mono tabular-nums">
                          Captured {captureDate}
                        </span>
                      </div>

                      <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
                        <div className="grid grid-cols-12 gap-2 bg-stone-100 border-b border-stone-200 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-stone-700">
                          <div className="col-span-6">Dish</div>
                          <div className="col-span-3 text-right">Website</div>
                          <div className="col-span-3 text-right">App</div>
                        </div>

                        <div className="divide-y divide-stone-200">
                          {activeCuisine.priceRows.map((row) => (
                            <div
                              key={row.dish}
                              className="grid grid-cols-12 gap-2 px-3 py-2.5 items-center"
                            >
                              <div className="col-span-6 text-xs font-medium text-stone-900 leading-snug">
                                {row.dish}
                              </div>
                              <div className="col-span-3 text-right font-mono text-xs font-semibold text-stone-900 tabular-nums">
                                {row.websitePrice}
                              </div>
                              <div className="col-span-3 text-right font-mono text-xs font-semibold text-stone-900 tabular-nums">
                                {row.appPrice}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="text-[11px] text-stone-600 leading-relaxed px-0.5">
                        Displayed side-by-side in neutral tabular typography so you can verify menu consistency across every surface guests open.
                      </p>
                    </div>
                  )}
                </div>

                {/* Bag Drawer & Inline Concept Checkout Panel */}
                {showBagDrawer && activeTab === 'handoff' && handoffMode === 'after' && (
                  <div className="absolute inset-x-3 bottom-3 top-14 bg-white border border-stone-300 rounded-2xl p-3.5 shadow-2xl z-20 flex flex-col justify-between text-left">
                    {showCheckoutPreview ? (
                      <>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                            <h4 className="font-playfair font-bold text-sm text-stone-950">
                              Inline Concept Checkout Preview
                            </h4>
                            <button
                              type="button"
                              onClick={() => {
                                setShowCheckoutPreview(false);
                                setShowBagDrawer(false);
                              }}
                              className="text-stone-500 hover:text-stone-900 text-xs font-bold px-2 py-1 cursor-pointer"
                              aria-label="Close checkout preview"
                            >
                              ✕
                            </button>
                          </div>

                          <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 space-y-1.5 text-xs">
                            <div className="flex justify-between">
                              <span className="text-stone-600">Selected items:</span>
                              <span className="font-mono font-semibold text-stone-900 tabular-nums">
                                {cartItemCount}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-600">Subtotal:</span>
                              <span className="font-mono font-semibold text-stone-900 tabular-nums">
                                ${cartSubtotal.toFixed(2)}
                              </span>
                            </div>
                            <div className="pt-1.5 border-t border-stone-200">
                              <span className="text-stone-600 block">Target domain path:</span>
                              <span className="font-mono text-[11px] font-semibold text-emerald-800 break-all">
                                {activeCuisine.sampleDomain}/order
                              </span>
                            </div>
                          </div>

                          <p className="text-[11px] text-stone-600 leading-relaxed bg-stone-100 rounded-xl p-3">
                            Concept. No payment collected. No order transmitted. POS connection subject to technical confirmation.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setShowCheckoutPreview(false)}
                          className="w-full min-h-[38px] rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Back to Bag Items</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="flex-1 min-h-0 flex flex-col">
                          <div className="flex items-center justify-between border-b border-stone-200 pb-2 mb-2.5">
                            <h4 className="font-playfair font-bold text-sm text-stone-950">
                              Order Concept Bag
                            </h4>
                            <button
                              type="button"
                              onClick={() => setShowBagDrawer(false)}
                              className="text-stone-500 hover:text-stone-900 text-xs font-bold px-2 py-1 cursor-pointer"
                              aria-label="Close bag drawer"
                            >
                              ✕
                            </button>
                          </div>

                          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                            {cart.length === 0 ? (
                              <p className="text-xs text-stone-500 text-center py-8">
                                Your bag is empty. Tap + Add on any dish to test quantity controls.
                              </p>
                            ) : (
                              cart.map((item) => (
                                <div
                                  key={item.id}
                                  className="flex items-center justify-between gap-2 py-2 border-b border-stone-100"
                                >
                                  <div className="min-w-0">
                                    <p className="text-xs font-semibold text-stone-900 truncate">
                                      {item.name}
                                    </p>
                                    <p className="text-[11px] font-mono text-stone-500 tabular-nums">
                                      ${item.price.toFixed(2)} each
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-1 bg-stone-100 rounded-lg p-0.5 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => updateQty(item.id, -1)}
                                      className="w-6 h-6 flex items-center justify-center rounded text-stone-700 hover:bg-white cursor-pointer"
                                      aria-label={`Decrease ${item.name} quantity`}
                                    >
                                      <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="font-mono text-xs font-bold px-1.5 tabular-nums">
                                      {item.qty}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => updateQty(item.id, 1)}
                                      className="w-6 h-6 flex items-center justify-center rounded text-stone-700 hover:bg-white cursor-pointer"
                                      aria-label={`Increase ${item.name} quantity`}
                                    >
                                      <Plus className="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        <div className="pt-2.5 border-t border-stone-200 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-stone-600">Subtotal:</span>
                            <span className="font-mono font-bold text-stone-950 tabular-nums">
                              ${cartSubtotal.toFixed(2)}
                            </span>
                          </div>
                          <button
                            type="button"
                            disabled={cart.length === 0}
                            onClick={() => setShowCheckoutPreview(true)}
                            className="w-full min-h-[38px] rounded-xl bg-[#10b981] hover:bg-[#0da371] disabled:bg-stone-200 disabled:text-stone-500 text-stone-950 text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            Review Concept Checkout
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Home Indicator Bar */}
                <div className="w-20 h-1 bg-stone-300 rounded-full mx-auto mt-2.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
