'use client';

import React from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_15%_20%,#f5e9e9_0%,transparent_45%),radial-gradient(ellipse_at_85%_75%,#e3eddf_0%,transparent_45%),#FAF8F5] min-h-[92vh] flex flex-col justify-between border-b border-stone-200/80">
      {/* Main Full-Screen Centered & Elongated Typographic Stage */}
      <div className="flex-1 flex flex-col justify-center items-center text-center px-[5%] py-16 md:py-24 max-w-[1440px] mx-auto w-full">
        {/* Subtle Editorial Eyebrow */}
        <div className="animate-hero-fade-1 uppercase tracking-[0.34em] text-[10px] md:text-xs font-semibold text-stone-500 mb-6 md:mb-10">
          Milan-born style exchange
        </div>

        {/* Giant Full-Screen Animated Headline */}
        <h1 className="font-serif font-medium leading-[0.88] text-[clamp(64px,13vw,185px)] text-[var(--deep)] tracking-[-0.045em] select-none w-full">
          <span className="inline-block animate-hero-word-1 mr-[0.18em]">Wear.</span>
          <span className="inline-block animate-hero-word-2 mr-[0.18em]">Swap.</span>
          <em className="inline-block font-serif italic font-normal text-[var(--fuchsia)] animate-hero-word-3">
            Repeat.
          </em>
        </h1>

        {/* Elongated Ad Copy Centered Between */}
        <div className="animate-hero-fade-1 mt-8 md:mt-12 max-w-[860px] mx-auto px-4">
          <p className="font-serif text-xl sm:text-2xl md:text-3xl leading-[1.45] text-stone-700 font-normal tracking-[-0.01em]">
            Exchange unworn pieces and refresh your wardrobe with new styles all across Milan without spending a single euro.
          </p>
        </div>

        {/* Quiet Editorial Tagline */}
        <div className="animate-hero-fade-2 mt-7 md:mt-9 flex items-center gap-4 text-stone-400">
          <span className="h-px w-10 bg-stone-300"></span>
          <span className="font-serif italic text-base md:text-lg text-[var(--fuchsia)]">
            Good clothes deserve another story.
          </span>
          <span className="h-px w-10 bg-stone-300"></span>
        </div>

        {/* Small Glowing CTA Button Matching Ancora Logo Color -> Links to /join */}
        <div className="animate-hero-fade-2 mt-8">
          <Link
            href="/join"
            className="inline-flex items-center justify-center rounded-full bg-[var(--fuchsia)] hover:bg-[var(--deep)] text-white text-[11px] font-bold uppercase tracking-[0.18em] px-6 py-2.5 shadow-[0_0_16px_rgba(156,49,95,0.38)] hover:shadow-[0_0_24px_rgba(118,36,69,0.5)] transition-all duration-300 hover:-translate-y-0.5"
          >
            Swap Now
          </Link>
        </div>
      </div>

      {/* Full-Width Kinetic Editorial Text Strip */}
      <div className="w-full border-t border-stone-200/80 bg-[#FAF8F5]/70 backdrop-blur-xs py-3.5 overflow-hidden select-none">
        <div className="animate-editorial-marquee text-[11px] uppercase tracking-[0.28em] text-stone-500 font-medium whitespace-nowrap">
          <span className="mx-8">Wear. Swap. Repeat.</span>
          <span className="mx-8 text-[var(--fuchsia)] italic font-serif normal-case tracking-normal text-sm">
            Good clothes deserve another story.
          </span>
          <span className="mx-8">Milan-born style exchange</span>
          <span className="mx-8">Brera · Navigli · Isola · Porta Nuova</span>
          <span className="mx-8">Wear. Swap. Repeat.</span>
          <span className="mx-8 text-[var(--fuchsia)] italic font-serif normal-case tracking-normal text-sm">
            Good clothes deserve another story.
          </span>
          <span className="mx-8">Milan-born style exchange</span>
          <span className="mx-8">Brera · Navigli · Isola · Porta Nuova</span>
        </div>
      </div>
    </section>
  );
}
