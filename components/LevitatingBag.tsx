'use client';

import React from 'react';
import { useApp } from '../context/AppContext';

export default function LevitatingBag() {
  const { bag, setIsBagOpen } = useApp();

  // Only appears when there is at least one item in the bag
  if (bag.length === 0) return null;

  const totalCredits = bag.reduce((sum, item) => sum + item.credits, 0);

  return (
    <button
      type="button"
      onClick={() => setIsBagOpen(true)}
      aria-label="Open Swap Bag"
      className="fixed bottom-6 right-6 z-40 animate-float-gentle bg-[var(--fuchsia)] hover:bg-[var(--deep)] text-white rounded-full px-5 py-3.5 shadow-[0_12px_32px_rgba(118,36,69,0.45)] border border-white/20 flex items-center gap-3 transition-colors group"
    >
      <div className="relative">
        <svg
          className="w-5 h-5 stroke-white fill-none stroke-[1.75]"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
        <span className="absolute -top-2 -right-2.5 bg-white text-[var(--fuchsia)] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
          {bag.length}
        </span>
      </div>

      <div className="text-left leading-tight pr-1">
        <span className="block text-[9px] uppercase tracking-widest text-white/80 font-bold">
          Swap Bag
        </span>
        <span className="block text-xs font-bold text-white">
          {totalCredits} CR
        </span>
      </div>
    </button>
  );
}
