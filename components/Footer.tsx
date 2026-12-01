'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { setIsListItemOpen, setIsProfileOpen } = useApp();

  return (
    <footer className="bg-[#1C1D1B] text-[#FAF8F5] py-14 px-[5%] border-t border-stone-800">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div className="space-y-1.5">
          <Link href="/" className="font-serif text-3xl font-bold tracking-tight text-white">
            ancora<span className="text-[var(--fuchsia)]">.</span>
          </Link>
          <p className="text-xs text-stone-400">
            Milan Circular Wardrobe Collective · Wear. Swap. Repeat.
          </p>
          <p className="text-[10px] text-stone-500">
            Brera · Navigli · Porta Nuova · Isola · Porta Romana · CityLife
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-xs font-bold uppercase tracking-wider text-stone-300">
          <Link href="/#articles-strip" className="hover:text-white transition">Curated Pieces</Link>
          <Link href="/#how-it-works" className="hover:text-white transition">How It Works</Link>
          <button onClick={() => setIsListItemOpen(true)} className="hover:text-white transition uppercase">
            + Offer a Piece
          </button>
          <button onClick={() => setIsProfileOpen(true)} className="hover:text-white transition uppercase">
            My Wardrobe
          </button>
          <Link href="/admin" className="text-stone-400 hover:text-white transition uppercase">
            Admin Portal ⚙
          </Link>
        </nav>
      </div>

      <div className="max-w-[1440px] mx-auto mt-10 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] text-stone-500">
        <span>© {new Date().getFullYear()} Ancora Fashion Baratto. Trade used pieces for fair credit value—elevated thrift across Milan.</span>
        <span>35% Retail + 45% Resale + 10% Ask = €1 : 1 Credit Value</span>
      </div>
    </footer>
  );
}
