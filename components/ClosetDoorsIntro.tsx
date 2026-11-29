'use client';

import React, { useEffect, useState } from 'react';

export default function ClosetDoorsIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1550);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex overflow-hidden pointer-events-none [perspective:1400px] animate-closet-overlay"
    >
      {/* Left Closet Door */}
      <div className="relative w-1/2 h-full bg-[#1C1D1B] border-r border-stone-700/80 shadow-2xl flex items-center justify-end pr-6 md:pr-10 animate-door-left">
        {/* Architectural Recessed Panel */}
        <div className="absolute inset-6 md:inset-12 border border-stone-700/50 rounded-sm pointer-events-none" />
        {/* Left Door Half-Wordmark */}
        <div className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 flex items-center gap-5">
          <span className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-[#FAF8F5]/90 select-none">
            anc
          </span>
          {/* Brass Closet Handle */}
          <div className="w-1.5 h-24 md:h-32 rounded-full bg-gradient-to-b from-[#d8c3a5] via-[#bfa07a] to-[#8c7050] shadow-md" />
        </div>
      </div>

      {/* Right Closet Door */}
      <div className="relative w-1/2 h-full bg-[#1C1D1B] border-l border-stone-800 shadow-2xl flex items-center justify-start pl-6 md:pl-10 animate-door-right">
        {/* Architectural Recessed Panel */}
        <div className="absolute inset-6 md:inset-12 border border-stone-700/50 rounded-sm pointer-events-none" />
        {/* Right Door Half-Wordmark */}
        <div className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 flex items-center gap-5">
          {/* Brass Closet Handle */}
          <div className="w-1.5 h-24 md:h-32 rounded-full bg-gradient-to-b from-[#d8c3a5] via-[#bfa07a] to-[#8c7050] shadow-md" />
          <span className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-[#FAF8F5]/90 select-none">
            ora<span className="text-[var(--fuchsia)]">.</span>
          </span>
        </div>
      </div>
    </div>
  );
}
