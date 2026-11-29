'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';

export default function Hero() {
  const { setIsListItemOpen, setIsAuthModalOpen, currentUser } = useApp();

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] pt-12 md:pt-20 pb-16 md:pb-24 px-[5%] border-b border-stone-200/80">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column Text (7 cols) */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8">
          <div className="inline-flex items-center gap-2 bg-[#E2EBD9] text-[var(--deep)] px-3.5 py-1.5 rounded-full text-[10px] md:text-[11px] font-bold tracking-[0.16em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--fuchsia)]"></span>
            <span>Milan&apos;s Peer-to-Peer Wardrobe Exchange</span>
          </div>

          <h1 className="font-serif font-medium tracking-[-0.04em] leading-[0.93] text-[clamp(44px,7.5vw,104px)] text-[var(--deep)]">
            Your closet has currency.<br />
            <em className="font-serif italic font-normal text-[var(--fuchsia)]">Exchange it.</em>
          </h1>

          <p className="max-w-[540px] text-sm md:text-base leading-[1.8] text-stone-600 font-normal">
            Ancora is a closed-loop fashion collective across Milan. Trade archival, designer, and contemporary garments with verified members in Brera, Navigli, and Isola—without spending a single euro.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#rack"
              className="inline-flex items-center justify-center bg-[var(--deep)] text-white hover:bg-[var(--fuchsia)] rounded-full px-7 py-3.5 text-xs font-bold tracking-[0.12em] uppercase transition shadow-sm"
            >
              Explore the Exchange Rack ↓
            </a>

            <button
              onClick={() => setIsListItemOpen(true)}
              className="inline-flex items-center justify-center bg-white text-[var(--deep)] border border-stone-300 hover:border-[var(--fuchsia)] hover:text-[var(--fuchsia)] rounded-full px-7 py-3.5 text-xs font-bold tracking-[0.12em] uppercase transition"
            >
              + Offer a Piece (+Valuation)
            </button>

            {!currentUser && (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="text-xs text-stone-500 hover:text-[var(--deep)] underline font-medium ml-2 tracking-wide"
              >
                Or sign in with demo accounts →
              </button>
            )}
          </div>

          {/* Trust Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-stone-200/80 text-xs">
            <div>
              <span className="block font-serif text-2xl font-bold text-[var(--deep)]">105</span>
              <span className="text-[10px] uppercase tracking-wider text-stone-500">Verified Pieces</span>
            </div>
            <div>
              <span className="block font-serif text-2xl font-bold text-[var(--deep)]">10</span>
              <span className="text-[10px] uppercase tracking-wider text-stone-500">Milan Quarters</span>
            </div>
            <div>
              <span className="block font-serif text-2xl font-bold text-emerald-700">€0</span>
              <span className="text-[10px] uppercase tracking-wider text-stone-500">Cash Required</span>
            </div>
            <div>
              <span className="block font-serif text-2xl font-bold text-[var(--fuchsia)]">1:1</span>
              <span className="text-[10px] uppercase tracking-wider text-stone-500">Credit Parity</span>
            </div>
          </div>
        </div>

        {/* Right Column Editorial Visuals (5 cols) */}
        <div className="lg:col-span-5 relative">
          <div className="grid grid-cols-2 gap-3.5 items-center">
            <div className="relative space-y-2">
              <div className="overflow-hidden rounded-2xl border border-stone-200 shadow-lg aspect-[3/4] bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&auto=format&fit=crop&q=85"
                  alt="Milanese fashion member wearing archival tailoring"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="bg-white/90 backdrop-blur-sm p-2.5 rounded-xl border border-stone-200 text-left">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[var(--fuchsia)] block">Brera Archive</span>
                <span className="text-xs font-bold text-[var(--deep)] block">Max Mara Studio Blazer</span>
                <span className="text-[10px] text-stone-500">Swapped for 45 CR · Chiara M.</span>
              </div>
            </div>

            <div className="relative space-y-2 mt-8 lg:mt-14">
              <div className="overflow-hidden rounded-2xl border border-stone-200 shadow-lg aspect-[3/4] bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&auto=format&fit=crop&q=85"
                  alt="Milanese designer swapping chore jacket"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="bg-white/90 backdrop-blur-sm p-2.5 rounded-xl border border-stone-200 text-left">
                <span className="text-[9px] uppercase font-bold tracking-widest text-stone-600 block">Navigli Wardrobe</span>
                <span className="text-xs font-bold text-[var(--deep)] block">Engineered Chore Jacket</span>
                <span className="text-[10px] text-stone-500">Available · Matteo R.</span>
              </div>
            </div>
          </div>

          <div className="font-serif italic text-sm text-right mt-3 text-stone-500">
            Milanese fashion, re-circulated with purpose.
          </div>
        </div>
      </div>
    </section>
  );
}
