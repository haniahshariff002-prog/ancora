'use client';

import React from 'react';
import { useApp } from '../context/AppContext';

export default function HowItWorks() {
  const { setIsListItemOpen } = useApp();

  return (
    <section className="bg-white py-16 md:py-24 px-[5%] border-b border-stone-200/80" id="how-it-works">
      <div className="max-w-[1440px] mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 max-w-4xl">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--fuchsia)] block mb-1">
              The Architecture of Exchange
            </span>
            <h2 className="font-serif font-medium text-3xl md:text-5xl text-[var(--deep)] tracking-tight">
              Why Ancora is an exchange, not a store.
            </h2>
          </div>
          <p className="text-xs md:text-sm text-stone-600 max-w-md leading-relaxed">
            Fast fashion created endless closets of unworn garments. Ancora creates a fluid, localized circuit where quality pieces continually circulate between wardrobes in Milan.
          </p>
        </div>

        {/* 3 Core Tenets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {/* Card 1 */}
          <div className="p-8 rounded-2xl bg-[#FAF8F5] border border-stone-200/90 space-y-4 flex flex-col justify-between hover:border-[var(--fuchsia)]/40 transition">
            <div className="space-y-3">
              <span className="font-serif text-3xl font-bold text-stone-300 block">01</span>
              <h3 className="font-serif text-2xl font-bold text-[var(--deep)]">
                Algorithmic Appraisal
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Upload photos of your unworn piece. Our transparent model appraises its credit value automatically:
              </p>
              <div className="bg-white p-3 rounded-xl border border-stone-200 text-[11px] font-mono text-[var(--deep)] space-y-1">
                <div className="flex justify-between">
                  <span>Retail Price:</span>
                  <span className="font-bold text-[var(--fuchsia)]">35%</span>
                </div>
                <div className="flex justify-between">
                  <span>Resale Market:</span>
                  <span className="font-bold text-[var(--fuchsia)]">45%</span>
                </div>
                <div className="flex justify-between">
                  <span>Seller Ask:</span>
                  <span className="font-bold text-[var(--fuchsia)]">10%</span>
                </div>
                <div className="pt-1 border-t border-stone-200 text-right font-bold text-emerald-700">
                  €1 = 1 Credit Parity
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsListItemOpen(true)}
              className="text-xs font-bold text-[var(--fuchsia)] hover:underline text-left pt-2"
            >
              Appraise a piece now →
            </button>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-2xl bg-[#FAF8F5] border border-stone-200/90 space-y-4 flex flex-col justify-between hover:border-[var(--fuchsia)]/40 transition">
            <div className="space-y-3">
              <span className="font-serif text-3xl font-bold text-stone-300 block">02</span>
              <h3 className="font-serif text-2xl font-bold text-[var(--deep)]">
                Peer-to-Peer Fulfillment
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Connect directly with members in your neighborhood. Coordinate in-person handoffs at local spots or use automated 24/7 InPost lockers.
              </p>
              <div className="bg-white p-3.5 rounded-xl border border-stone-200 text-xs space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Milan Fulfillment Hubs:</span>
                <span className="block text-[11px] font-bold text-[var(--deep)]">Brera · Navigli · Porta Nuova · Isola</span>
                <span className="block text-[10px] text-stone-500">Zero-emission courier option for all members.</span>
              </div>
            </div>
            <span className="text-xs text-stone-400 block pt-2">
              6-stage escrow protection protocol
            </span>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-2xl bg-[#FAF8F5] border border-stone-200/90 space-y-4 flex flex-col justify-between hover:border-[var(--fuchsia)]/40 transition">
            <div className="space-y-3">
              <span className="font-serif text-3xl font-bold text-stone-300 block">03</span>
              <h3 className="font-serif text-2xl font-bold text-[var(--deep)]">
                Perpetual Re-circulation
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                You don&apos;t hoard garments; you experience them. Wear a piece for an event, a season, or a shoot—then re-offer it to the collective to recoup your credits.
              </p>
              <div className="bg-white p-3.5 rounded-xl border border-stone-200 text-xs space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">The Circular Loop:</span>
                <div className="flex justify-between items-center text-[11px] font-bold text-[var(--deep)]">
                  <span>Wear</span>
                  <span>➔</span>
                  <span>Swap</span>
                  <span>➔</span>
                  <span>Repeat</span>
                </div>
                <span className="block text-[10px] text-emerald-700 font-bold">100% Cash-free rotation.</span>
              </div>
            </div>
            <span className="text-xs text-stone-400 block pt-2">
              Pure sustainable luxury
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
