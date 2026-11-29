'use client';

import React from 'react';
import { FashionItem } from '../data/items';
import { useApp } from '../context/AppContext';

export default function ProductCard({ item }: { item: FashionItem }) {
  const { setSelectedItem, addToBag, bag, isItemSaved, toggleSaveItem } = useApp();
  const isInBag = bag.some((b) => b.id === item.id);
  const isSwapped = item.status === 'swapped';
  const isSaved = isItemSaved(item.id);

  return (
    <article
      onClick={() => setSelectedItem(item)}
      className="group cursor-pointer flex flex-col justify-between transition-all"
    >
      <div className="relative aspect-[3/4] bg-stone-100 rounded-xl overflow-hidden border border-stone-200/80 shadow-xs">
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
            isSwapped ? 'grayscale opacity-60' : ''
          }`}
        />

        {/* Top Floating Tags */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start">
          <span className="bg-white/95 backdrop-blur-sm text-[var(--deep)] font-bold text-[9px] tracking-wider uppercase px-2 py-0.5 rounded-full shadow-xs">
            {item.brand || item.category}
          </span>
        </div>

        {/* Save / Bookmark Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleSaveItem(item.id);
          }}
          title={isSaved ? 'Remove from saved' : 'Save to fit list'}
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm shadow flex items-center justify-center transition-all hover:scale-110"
        >
          <svg
            className={`w-3.5 h-3.5 transition-colors ${
              isSaved ? 'text-[var(--fuchsia)] fill-[var(--fuchsia)]' : 'text-stone-400 fill-transparent'
            }`}
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {/* Location & Size Pill */}
        <div className="absolute bottom-2.5 left-2.5">
          <span className="bg-[#1C1D1B]/80 backdrop-blur-sm text-[#FAF8F5] text-[9px] px-2 py-0.5 rounded-full font-medium">
            {item.lenderLocation.split(',')[0]} · {item.size}
          </span>
        </div>

        {/* Swapped Overlay if not available */}
        {isSwapped && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-[var(--deep)] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow">
              Swapped
            </span>
          </div>
        )}

        {/* Quick Swap CTA on hover */}
        {!isSwapped && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToBag(item);
            }}
            className={`absolute bottom-2.5 right-2.5 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full shadow-md transition-all ${
              isInBag
                ? 'bg-emerald-700 text-white'
                : 'bg-[var(--deep)] text-white hover:bg-[var(--fuchsia)] opacity-90 group-hover:opacity-100'
            }`}
          >
            {isInBag ? 'In Bag ✓' : 'Swap'}
          </button>
        )}
      </div>

      {/* Piece Information */}
      <div className="mt-3 space-y-0.5 text-left">
        <div className="flex justify-between items-baseline gap-2">
          <h3 className="font-sans font-bold text-xs text-[var(--deep)] truncate group-hover:text-[var(--fuchsia)] transition-colors">
            {item.name}
          </h3>
          <span className="font-serif text-sm font-bold text-[var(--fuchsia)] shrink-0">
            {item.credits} CR
          </span>
        </div>

        <div className="flex justify-between items-center text-[10px] text-stone-500">
          <span>{item.condition} · By {item.lenderName.split(' ')[0]}</span>
          <span className="text-stone-400">Resale ~€{item.resaleValue || Math.round(item.credits * 1.6)}</span>
        </div>
      </div>
    </article>
  );
}
