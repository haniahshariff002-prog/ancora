'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Navbar from '../../components/Navbar';
import ProductCard from '../../components/ProductCard';
import LevitatingBag from '../../components/LevitatingBag';
import ProductModal from '../../components/ProductModal';
import SwapBagDrawer from '../../components/SwapBagDrawer';
import ProfileModal from '../../components/ProfileModal';
import ListItemModal from '../../components/ListItemModal';
import AuthModal from '../../components/AuthModal';
import SwapChatModal from '../../components/SwapChatModal';
import Footer from '../../components/Footer';

export default function FitsPage() {
  const { items, activeCat, setActiveCat, searchQuery, setSearchQuery } = useApp();
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [onlyAvailable, setOnlyAvailable] = useState(true);

  const categories = ['All', 'Women', 'Men', 'Accessories', 'Children', 'Books', 'Household'];
  const neighborhoods = ['All', 'Brera', 'Navigli', 'Porta Nuova', 'Isola', 'Porta Romana', 'CityLife', 'Tortona'];
  const sizes = ['All', 'XS', 'S', 'M', 'L', 'IT 40', 'One Size'];

  const filteredItems = items.filter((item) => {
    const matchesCat = activeCat === 'All' || item.category === activeCat;
    const matchesNeighborhood =
      selectedNeighborhood === 'All' ||
      item.lenderLocation.toLowerCase().includes(selectedNeighborhood.toLowerCase());
    const matchesSize =
      selectedSize === 'All' ||
      item.size.toLowerCase() === selectedSize.toLowerCase();
    const matchesAvailability = !onlyAvailable || item.status === 'available';

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.subCategory.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);

    return matchesCat && matchesNeighborhood && matchesSize && matchesAvailability && matchesQuery;
  });

  const resetFilters = () => {
    setActiveCat('All');
    setSelectedNeighborhood('All');
    setSelectedSize('All');
    setOnlyAvailable(false);
    setSearchQuery('');
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[var(--deep)] font-sans">
      <Navbar />

      <section className="max-w-[1440px] mx-auto px-[5%] py-10 md:py-14 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-stone-200 pb-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.22em] text-[var(--fuchsia)] block mb-1">
              Curated Pieces
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-medium text-[var(--deep)] tracking-tight">
              Fits
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-500">
              Showing <strong>{filteredItems.length}</strong> of <strong>{items.length}</strong> pieces
            </span>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 bg-white border border-stone-200 px-3 py-1.5 rounded-full cursor-pointer">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="accent-[var(--fuchsia)]"
              />
              <span>Available only</span>
            </label>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4 shadow-xs">
          {/* Search Input */}
          <div className="relative">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 stroke-stone-400 fill-none stroke-2 pointer-events-none"
              viewBox="0 0 24 24"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search corsets, jackets, sweaters, ties..."
              className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 pl-10 pr-4 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)] focus:bg-white transition"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-1">
            {/* Category Filter */}
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400 block mb-2">
                Category
              </span>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCat(cat)}
                    className={`text-[11px] px-3 py-1 rounded-full transition ${
                      activeCat === cat
                        ? 'bg-[var(--deep)] text-white font-bold'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {cat === 'Household' ? 'Home' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Neighborhood Filter */}
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400 block mb-2">
                Milan Quarter
              </span>
              <div className="flex flex-wrap gap-1.5">
                {neighborhoods.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSelectedNeighborhood(n)}
                    className={`text-[11px] px-3 py-1 rounded-full transition ${
                      selectedNeighborhood === n
                        ? 'bg-[var(--fuchsia)] text-white font-bold'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400 block mb-2">
                Size
              </span>
              <div className="flex flex-wrap gap-1.5">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`text-[11px] px-3 py-1 rounded-full transition ${
                      selectedSize === s
                        ? 'bg-[var(--deep)] text-white font-bold'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-2xl border border-stone-200 p-8">
            <h2 className="font-serif text-2xl font-bold text-[var(--deep)] mb-2">
              No fits match your filters.
            </h2>
            <p className="text-xs text-stone-500 mb-5">
              Try clearing your filters or searching for another piece.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-[var(--deep)] hover:bg-[var(--fuchsia)] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-full transition"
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

      <LevitatingBag />
      <ProductModal />
      <SwapBagDrawer />
      <ProfileModal />
      <ListItemModal />
      <AuthModal />
      <SwapChatModal />
      <Footer />
    </main>
  );
}
