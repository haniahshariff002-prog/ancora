'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';

export default function HowItWorks() {
  const { setIsListItemOpen } = useApp();

  return (
    <section
      className="bg-white py-16 md:py-24 px-[5%] border-b border-stone-200/80 overflow-hidden"
      id="how-it-works"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Concise Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-[0.26em] text-[var(--fuchsia)] block">
            Circular Architecture
          </span>
          <h2 className="font-serif font-medium text-3xl md:text-5xl text-[var(--deep)] tracking-tight">
            How we swap
          </h2>
        </div>

        {/* Visual Geometric 3-Node Flow */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Connecting subtle horizontal line on desktop */}
          <div className="hidden md:block absolute top-1/2 left-[16%] right-[16%] h-px bg-gradient-to-r from-stone-200 via-[var(--fuchsia)]/30 to-stone-200 -translate-y-1/2 pointer-events-none" />

          {/* Node 01: Appraise */}
          <button
            type="button"
            onClick={() => setIsListItemOpen(true)}
            className="group relative bg-[#FAF8F5] hover:bg-[#f5e9e9]/40 border border-stone-200/90 hover:border-[var(--fuchsia)]/50 rounded-3xl p-8 text-center transition-all duration-300 flex flex-col items-center space-y-4 shadow-xs hover:-translate-y-1"
          >
            <div className="relative w-20 h-20 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-[var(--fuchsia)]/40 animate-spin-slow" />
              <div className="w-12 h-12 rounded-2xl rotate-45 bg-[#E3EDDF] border border-[#c8d5c4] flex items-center justify-center transition-transform duration-500 group-hover:rotate-90">
                <span className="-rotate-45 group-hover:-rotate-90 transition-transform duration-500 font-serif font-bold text-lg text-[var(--deep)]">
                  01
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="font-serif text-2xl font-bold text-[var(--deep)]">
                Value
              </h3>
              <p className="text-xs text-stone-500">
                Upload used pieces · Fair credit value
              </p>
            </div>
          </button>

          {/* Node 02: Swap */}
          <Link
            href="/community"
            className="group relative bg-[#FAF8F5] hover:bg-[#e3eddf]/40 border border-stone-200/90 hover:border-[var(--fuchsia)]/50 rounded-3xl p-8 text-center transition-all duration-300 flex flex-col items-center space-y-4 shadow-xs hover:-translate-y-1"
          >
            <div className="relative w-20 h-20 flex items-center justify-center animate-float-gentle">
              <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
                <circle
                  cx="24"
                  cy="32"
                  r="14"
                  className="stroke-[var(--deep)] transition-transform duration-500 group-hover:translate-x-1"
                  strokeWidth="1.75"
                />
                <circle
                  cx="40"
                  cy="32"
                  r="14"
                  className="stroke-[var(--fuchsia)] transition-transform duration-500 group-hover:-translate-x-1"
                  strokeWidth="1.75"
                />
              </svg>
            </div>

            <div className="space-y-1">
              <h3 className="font-serif text-2xl font-bold text-[var(--deep)]">
                Trade 1:1
              </h3>
              <p className="text-xs text-stone-500">
                Modern baratto · €0 cash
              </p>
            </div>
          </Link>

          {/* Node 03: Repeat */}
          <Link
            href="/inbox"
            className="group relative bg-[#FAF8F5] hover:bg-[#f5e9e9]/40 border border-stone-200/90 hover:border-[var(--fuchsia)]/50 rounded-3xl p-8 text-center transition-all duration-300 flex flex-col items-center space-y-4 shadow-xs hover:-translate-y-1"
          >
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg
                className="w-16 h-16 animate-spin-slow"
                viewBox="0 0 64 64"
                fill="none"
              >
                <circle
                  cx="32"
                  cy="32"
                  r="22"
                  stroke="#c8d5c4"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle cx="32" cy="10" r="3.5" fill="var(--fuchsia)" />
                <circle cx="51" cy="43" r="3.5" fill="var(--deep)" />
                <circle cx="13" cy="43" r="3.5" fill="#718b77" />
              </svg>
              <span className="absolute font-serif font-bold text-lg text-[var(--deep)]">
                03
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="font-serif text-2xl font-bold text-[var(--deep)]">
                Re-circulate
              </h3>
              <p className="text-xs text-stone-500">
                Elevated thrift · Wear &amp; refresh
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
