'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import SwapBagDrawer from '../components/SwapBagDrawer';
import ProfileModal from '../components/ProfileModal';
import ListItemModal from '../components/ListItemModal';
import AuthModal from '../components/AuthModal';
import SwapChatModal from '../components/SwapChatModal';
import HowItWorks from '../components/HowItWorks';
import Footer from '../components/Footer';

export default function Home() {
  const { items, activeCat, searchQuery, setActiveCat, setSearchQuery, users, login } = useApp();
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('All');

  const neighborhoods = ['All', 'Brera', 'Navigli', 'Porta Nuova', 'Isola', 'Porta Romana', 'CityLife', 'Tortona'];

  // Filter items dynamically
  const filteredItems = items.filter((item) => {
    const matchesCategory = activeCat === 'All' || item.category === activeCat;
    const matchesNeighborhood =
      selectedNeighborhood === 'All' ||
      item.lenderLocation.toLowerCase().includes(selectedNeighborhood.toLowerCase());

    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.subCategory.toLowerCase().includes(query) ||
      item.brand.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);

    return matchesCategory && matchesNeighborhood && matchesQuery;
  });

  // Highlighted Showcase Curators (Chiara & Matteo - 12 items each)
  const chiaraProfile = users.find((u) => u.id === 'user-chiara') || users[0];
  const matteoProfile = users.find((u) => u.id === 'user-matteo') || users[1];

  const chiaraHighlightItems = items.filter((i) => i.lenderId === chiaraProfile.id).slice(0, 4);
  const matteoHighlightItems = items.filter((i) => i.lenderId === matteoProfile.id).slice(0, 4);

  return (
    <main id="top" className="min-h-screen bg-[#FAF8F5] text-[var(--deep)] font-sans">
      {/* Top Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Live Exchange Pulse Ticker */}
      <section className="bg-[#1C1D1B] text-[#FAF8F5] py-3 px-[5%] border-b border-stone-800">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Exchange Ticker:
            </span>
            <span className="text-stone-300 text-[11px]">
              Max Mara Blazer claimed in Brera (45 CR) · InPost Locker #412 loaded in Isola · Lemaire Coat marked Loved in Porta Nuova
            </span>
          </div>

          <Link
            href="/inbox"
            className="text-[10px] uppercase font-bold tracking-widest text-[#E3EDDF] hover:underline transition shrink-0"
          >
            Open Inbox &amp; Stepper →
          </Link>
        </div>
      </section>

      {/* Featured Wardrobes of the Week (Chiara & Matteo) */}
      <section className="py-16 md:py-20 px-[5%] max-w-[1440px] mx-auto border-b border-stone-200/80">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--fuchsia)] block mb-1">
              Curated Wardrobes of the Week
            </span>
            <h2 className="font-serif font-medium text-3xl md:text-5xl text-[var(--deep)] tracking-tight">
              Featured Milanese Closets
            </h2>
          </div>
          <Link
            href="/community"
            className="text-xs font-bold uppercase tracking-wider text-stone-700 hover:text-[var(--fuchsia)] underline"
          >
            View all 10 member wardrobes →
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
                    {chiaraProfile.location} · {chiaraProfile.swapsCompleted} Swaps · 12 Pieces Listed
                  </p>
                  <p className="text-xs text-stone-600 mt-1 italic max-w-sm line-clamp-1">
                    &ldquo;{chiaraProfile.bio}&rdquo;
                  </p>
                </div>
              </div>

              <Link
                href="/closet"
                className="text-[10px] uppercase font-bold tracking-wider bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-full transition"
              >
                Browse Closet →
              </Link>
            </div>

            {/* Chiara's 4 preview pieces */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {chiaraHighlightItems.map((piece) => (
                <div key={piece.id} className="space-y-1">
                  <div className="aspect-[3/4] rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
                    <img
                      src={piece.img}
                      alt={piece.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-[var(--deep)] block truncate">
                    {piece.name}
                  </span>
                  <span className="text-[10px] font-bold text-[var(--fuchsia)] block">
                    {piece.credits} CR
                  </span>
                </div>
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
                    {matteoProfile.location} · {matteoProfile.swapsCompleted} Swaps · 12 Pieces Listed
                  </p>
                  <p className="text-xs text-stone-600 mt-1 italic max-w-sm line-clamp-1">
                    &ldquo;{matteoProfile.bio}&rdquo;
                  </p>
                </div>
              </div>

              <Link
                href="/community"
                className="text-[10px] uppercase font-bold tracking-wider bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-full transition"
              >
                Browse Closet →
              </Link>
            </div>

            {/* Matteo's 4 preview pieces */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {matteoHighlightItems.map((piece) => (
                <div key={piece.id} className="space-y-1">
                  <div className="aspect-[3/4] rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
                    <img
                      src={piece.img}
                      alt={piece.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-[var(--deep)] block truncate">
                    {piece.name}
                  </span>
                  <span className="text-[10px] font-bold text-[var(--fuchsia)] block">
                    {piece.credits} CR
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <HowItWorks />

      {/* The Curated Exchange Collection */}
      <section className="py-16 md:py-24 px-[5%] max-w-[1440px] mx-auto" id="rack">
        {/* Header & Filter Row */}
        <div className="space-y-6 mb-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--fuchsia)] block mb-1">
                The Curated Rack
              </span>
              <h2 className="font-serif font-medium text-3xl md:text-5xl text-[var(--deep)] tracking-tight">
                Available for Exchange
              </h2>
            </div>

            <div className="text-right">
              <span className="text-xs text-stone-500 font-medium">
                Showing <strong>{filteredItems.length}</strong> of <strong>{items.length}</strong> pieces in circulation
              </span>
            </div>
          </div>

          {/* Streamlined Filter Bar: Categories & Neighborhoods */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-stone-200/80">
            {/* Category Filter */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold mr-1">
                Category:
              </span>
              {['All', 'Women', 'Men', 'Accessories', 'Children', 'Books', 'Household'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`text-xs px-3 py-1.5 rounded-full transition ${
                    activeCat === cat
                      ? 'bg-[var(--deep)] text-white font-bold shadow-xs'
                      : 'bg-white border border-stone-200 text-stone-700 hover:border-stone-400'
                  }`}
                >
                  {cat === 'Household' ? 'Home & Books' : cat}
                </button>
              ))}
            </div>

            {/* Neighborhood Filter */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold mr-1">
                Neighborhood:
              </span>
              {neighborhoods.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setSelectedNeighborhood(n)}
                  className={`text-[11px] px-2.5 py-1 rounded-full transition ${
                    selectedNeighborhood === n
                      ? 'bg-[var(--fuchsia)] text-white font-bold'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-2xl border border-stone-200 my-6 p-8">
            <h3 className="font-serif text-2xl font-bold text-[var(--deep)] mb-2">
              No garments match your filters.
            </h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto mb-6">
              Try selecting &ldquo;All&rdquo; categories or a different Milan neighborhood.
            </p>
            <button
              onClick={() => {
                setActiveCat('All');
                setSelectedNeighborhood('All');
                setSearchQuery('');
              }}
              className="bg-[var(--deep)] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-full hover:bg-[var(--fuchsia)] transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Modals & Drawers */}
      <ProductModal />
      <SwapBagDrawer />
      <ProfileModal />
      <ListItemModal />
      <AuthModal />
      <SwapChatModal />

      {/* Footer */}
      <Footer />
    </main>
  );
}
