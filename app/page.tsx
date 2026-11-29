'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ClosetDoorsIntro from '../components/ClosetDoorsIntro';
import LevitatingBag from '../components/LevitatingBag';
import ProductModal from '../components/ProductModal';
import SwapBagDrawer from '../components/SwapBagDrawer';
import ProfileModal from '../components/ProfileModal';
import ListItemModal from '../components/ListItemModal';
import AuthModal from '../components/AuthModal';
import SwapChatModal from '../components/SwapChatModal';
import HowItWorks from '../components/HowItWorks';
import Footer from '../components/Footer';

export default function Home() {
  const { items, activeCat, searchQuery, setSelectedItem, users } = useApp();

  // Filter articles for the continuous scrolling strip if user filters via Navbar
  const stripItems = items
    .filter((item) => {
      const matchesCategory = activeCat === 'All' || item.category === activeCat;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    })
    .slice(0, 14);

  const scrollingItems = stripItems.length > 0 ? [...stripItems, ...stripItems] : [];

  // Highlighted Showcase Curators (Chiara & Matteo - 12 items each)
  const chiaraProfile = users.find((u) => u.id === 'user-chiara') || users[0];
  const matteoProfile = users.find((u) => u.id === 'user-matteo') || users[1];

  const chiaraHighlightItems = items.filter((i) => i.lenderId === chiaraProfile.id).slice(0, 4);
  const matteoHighlightItems = items.filter((i) => i.lenderId === matteoProfile.id).slice(0, 4);

  return (
    <main id="top" className="min-h-screen bg-[#FAF8F5] text-[var(--deep)] font-sans">
      {/* Full-Page Two Closet Doors Opening Intro Animation */}
      <ClosetDoorsIntro />

      {/* 1. Full-Screen Kinetic Typographic Hero + Toned-Down "Swap Now" CTA */}
      <Hero />

      {/* 2. Continuous Horizontally Scrolling Articles Tab */}
      <section
        id="articles-strip"
        className="py-10 md:py-12 bg-[#FAF8F5] border-b border-stone-200/80 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-[5%] flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[var(--fuchsia)] animate-pulse"></span>
            <span className="text-[11px] uppercase font-bold tracking-[0.22em] text-[var(--deep)]">
              Curated Pieces in Motion {activeCat !== 'All' ? `· ${activeCat}` : ''}
            </span>
          </div>
          <Link
            href="/community"
            className="text-[11px] uppercase font-bold tracking-wider text-stone-500 hover:text-[var(--fuchsia)] transition"
          >
            Explore All Wardrobes →
          </Link>
        </div>

        {scrollingItems.length === 0 ? (
          <div className="text-center py-8 text-xs text-stone-500">
            No matching pieces in this filter.
          </div>
        ) : (
          <div className="w-full overflow-hidden">
            <div className="animate-items-scroll gap-4 px-4">
              {scrollingItems.map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="group w-[190px] sm:w-[220px] shrink-0 bg-white rounded-2xl border border-stone-200/80 p-2.5 text-left shadow-xs hover:border-[var(--fuchsia)] transition-all hover:-translate-y-1"
                >
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone-100 mb-2.5">
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 left-2 bg-[#1C1D1B]/80 backdrop-blur-xs text-white text-[9px] px-2 py-0.5 rounded-full">
                      {item.size}
                    </span>
                    <span className="absolute top-2 right-2 bg-white/90 text-[var(--fuchsia)] text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {item.credits} CR
                    </span>
                  </div>
                  <span className="text-[9px] uppercase tracking-wider text-stone-400 font-bold block truncate">
                    {item.brand}
                  </span>
                  <span className="text-xs font-bold text-[var(--deep)] block truncate group-hover:text-[var(--fuchsia)]">
                    {item.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 3. Navigation Bar Positioned Below the Scrolling Articles Strip (Sticks on Scroll Down) */}
      <Navbar />

      {/* 4. Simple Visual/Animated "Why Ancora is Exchange, Not Store" */}
      <HowItWorks />

      {/* 5. Featured Milanese Closets (Right Above Footer) */}
      <section className="py-16 md:py-20 px-[5%] max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--fuchsia)] block mb-1">
              Milan Collective
            </span>
            <h2 className="font-serif font-medium text-3xl md:text-5xl text-[var(--deep)] tracking-tight">
              Featured Milanese Closets
            </h2>
          </div>
          <Link
            href="/community"
            className="text-xs font-bold uppercase tracking-wider text-stone-700 hover:text-[var(--fuchsia)] underline"
          >
            View all 10 member closets →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chiara's Wardrobe Capsule */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-xs space-y-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <img
                  src={chiaraProfile.avatar}
                  alt={chiaraProfile.name}
                  className="w-14 h-14 rounded-full object-cover border border-stone-300 shadow-sm"
                />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[var(--deep)]">
                    {chiaraProfile.name}&apos;s Wardrobe
                  </h3>
                  <p className="text-xs text-stone-500">
                    {chiaraProfile.location} · 12 Pieces
                  </p>
                </div>
              </div>

              <Link
                href="/closet"
                className="text-[10px] uppercase font-bold tracking-wider bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-full transition"
              >
                Open Closet →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {chiaraHighlightItems.map((piece) => (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => setSelectedItem(piece)}
                  className="text-left space-y-1 group"
                >
                  <div className="aspect-[3/4] rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
                    <img
                      src={piece.img}
                      alt={piece.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-[var(--deep)] block truncate">
                    {piece.name}
                  </span>
                  <span className="text-[10px] font-bold text-[var(--fuchsia)] block">
                    {piece.credits} CR
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Matteo's Wardrobe Capsule */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-xs space-y-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <img
                  src={matteoProfile.avatar}
                  alt={matteoProfile.name}
                  className="w-14 h-14 rounded-full object-cover border border-stone-300 shadow-sm"
                />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[var(--deep)]">
                    {matteoProfile.name}&apos;s Wardrobe
                  </h3>
                  <p className="text-xs text-stone-500">
                    {matteoProfile.location} · 12 Pieces
                  </p>
                </div>
              </div>

              <Link
                href="/community"
                className="text-[10px] uppercase font-bold tracking-wider bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-full transition"
              >
                Open Closet →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {matteoHighlightItems.map((piece) => (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => setSelectedItem(piece)}
                  className="text-left space-y-1 group"
                >
                  <div className="aspect-[3/4] rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
                    <img
                      src={piece.img}
                      alt={piece.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-[var(--deep)] block truncate">
                    {piece.name}
                  </span>
                  <span className="text-[10px] font-bold text-[var(--fuchsia)] block">
                    {piece.credits} CR
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Levitating Floating Bag (Appears ONLY when bag has items) */}
      <LevitatingBag />

      {/* Modals & Drawers */}
      <ProductModal />
      <SwapBagDrawer />
      <ProfileModal />
      <ListItemModal />
      <AuthModal />
      <SwapChatModal />

      {/* 6. Footer */}
      <Footer />
    </main>
  );
}
