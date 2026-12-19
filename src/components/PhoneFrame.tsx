import React from 'react';
import { Wifi, BatteryCharging } from 'lucide-react';

interface PhoneFrameProps {
  url: string;
  urlTone?: 'bad' | 'good' | 'neutral';
  children: React.ReactNode;
  className?: string;
}

export function PhoneFrame({
  url,
  urlTone = 'neutral',
  children,
  className = '',
}: PhoneFrameProps) {
  const urlToneClasses =
    urlTone === 'good'
      ? 'bg-white text-emerald-800 border-emerald-600/35'
      : 'bg-white text-stone-700 border-stone-300';

  return (
    <div
      className={`w-full max-w-[332px] mx-auto rounded-[40px] bg-[#0d131f] border-[2px] border-slate-700/80 p-2.5 shadow-[0_24px_56px_rgba(0,0,0,0.55)] ${className}`}
    >
      <div className="rounded-[31px] bg-[#faf8f5] text-stone-900 overflow-hidden flex flex-col">
        {/* Top Notch & Static Status Bar */}
        <div className="bg-[#0d131f] text-[#f1f5f9] px-5 pt-2.5 pb-2 flex items-center justify-between text-[11px] font-semibold">
          <span className="font-mono tabular-nums">12:14</span>
          <div className="w-16 h-3.5 rounded-full bg-black" aria-hidden="true" />
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <Wifi className="w-3.5 h-3.5" />
            <BatteryCharging className="w-4 h-4" />
          </div>
        </div>

        {/* Live URL Bar Chrome */}
        <div className="bg-stone-200/80 px-3 py-2 border-b border-stone-300">
          <div
            className={`px-3 py-1.5 rounded-lg border font-mono text-[11px] font-medium truncate text-center transition-colors ${urlToneClasses}`}
          >
            {url}
          </div>
        </div>

        {/* Inner scrollable warm paper screen */}
        <div className="w-full h-[400px] overflow-y-auto overflow-x-hidden bg-[#faf8f5] text-stone-900">
          {children}
        </div>

        {/* Home indicator */}
        <div className="bg-[#faf8f5] py-2 flex justify-center border-t border-stone-200/60" aria-hidden="true">
          <div className="w-24 h-1 rounded-full bg-stone-300" />
        </div>
      </div>
    </div>
  );
}
