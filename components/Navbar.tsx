'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const pathname = usePathname();
  const {
    activeCat,
    setActiveCat,
    searchQuery,
    setSearchQuery,
    bag,
    setIsBagOpen,
    currentUser,
    setIsProfileOpen,
    setIsListItemOpen,
    setIsAuthModalOpen,
    logout,
    conversations,
    savedItemIds,
    items
  } = useApp();

  const userListedCount = currentUser
    ? items.filter((i) => i.lenderId === currentUser.id).length
    : 0;

  const categories = [
    { label: 'Discover all', value: 'All' },
    { label: 'Women', value: 'Women' },
    { label: 'Men', value: 'Men' },
    { label: 'Accessories', value: 'Accessories' },
    { label: 'Kids', value: 'Children' },
    { label: 'Home & Books', value: 'Household' }
  ];

  const unreadCount = currentUser
    ? conversations.filter(
        (c) => (c.claimerId === currentUser.id || c.lenderId === currentUser.id) && c.isUnread
      ).length
    : 0;

  const navLinks = [
    { href: '/', label: 'The Exchange', badge: null },
    {
      href: '/closet',
      label: currentUser ? `${currentUser.name.split(' ')[0]}'s Wardrobe` : 'Wardrobes',
      badge: userListedCount > 0 ? userListedCount : null
    },
    { href: '/community', label: 'Milan Collective', badge: null },
    { href: '/coordination', label: 'Saved Fits', badge: savedItemIds.length > 0 ? savedItemIds.length : null },
    { href: '/inbox', label: 'Inbox', badge: unreadCount > 0 ? unreadCount : null }
  ];

  return (
    <>
      {/* Editorial Announcement Bar — Calm, Milanese, No Admin Clutter */}
      <div className="bg-[#1C1D1B] text-[#FAF8F5] text-center py-2 px-4 text-[10px] md:text-[11px] tracking-[0.16em] uppercase font-medium flex justify-between items-center border-b border-stone-800">
        <span className="hidden lg:inline text-[9px] tracking-[0.2em] text-[#E3EDDF]/75 font-sans">
          MILAN CIRCULAR WARDROBE EXCHANGE · BETA
        </span>
        <div className="flex items-center gap-2.5 mx-auto text-center justify-center">
          <span className="text-[#FAF8F5]/90">
            Circulate archival &amp; designer garments with verified Milanese closets. €0 Cash.
          </span>
          <Link
            href="/inbox"
            className="hidden sm:inline font-bold text-[#E3EDDF] hover:underline transition"
          >
            Track Orders ({unreadCount} new) →
          </Link>
        </div>
        <div className="flex items-center gap-2">
          {currentUser ? (
            <button
              onClick={() => logout()}
              className="text-[9px] tracking-widest uppercase text-stone-400 hover:text-white transition flex items-center gap-1"
              title="Sign Out"
            >
              <span>Logout</span>
            </button>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="text-[9px] tracking-widest uppercase text-[#E3EDDF] hover:underline transition font-bold"
            >
              Sign In / Select Persona
            </button>
          )}
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200/80 transition-all">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 md:gap-7 px-[5%] py-3.5 md:py-4">
          {/* Brand Logo */}
          <Link href="/" className="font-serif text-3xl md:text-4xl font-bold tracking-[-0.05em] text-[var(--deep)] flex items-center group">
            ancora<span className="text-[var(--fuchsia)] group-hover:scale-125 transition-transform">.</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-[400px] relative hidden lg:block">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 stroke-stone-500 fill-none stroke-2 pointer-events-none"
              viewBox="0 0 24 24"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 105+ Milanese garments, coats, denim, silks..."
              className="w-full bg-stone-100/80 hover:bg-stone-100 border border-stone-200 rounded-full py-2 pl-11 pr-4 text-xs text-[var(--deep)] outline-none transition focus:border-[var(--fuchsia)] focus:bg-white"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700"
              >
                ✕
              </button>
            )}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 md:gap-3 text-xs font-bold">
            {/* List Piece CTA */}
            <button
              onClick={() => setIsListItemOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 border border-[var(--deep)] text-[var(--deep)] hover:bg-[var(--deep)] hover:text-white px-3.5 py-1.5 rounded-full text-[10px] tracking-widest uppercase transition"
            >
              <span>+</span> Offer a Piece
            </button>

            {/* User Profile / Auth Button */}
            {currentUser ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsProfileOpen(true)}
                  className="flex items-center gap-2 bg-stone-100 border border-stone-200 hover:border-[var(--fuchsia)] px-2.5 py-1.5 rounded-full transition shadow-xs"
                  title="View Profile & Manage Wardrobe"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-6 h-6 rounded-full object-cover border border-stone-300"
                  />
                  <span className="hidden md:inline font-sans text-xs text-[var(--deep)] font-medium">
                    {currentUser.name.split(' ')[0]}
                  </span>
                  <span className="bg-[var(--fuchsia)] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                    {currentUser.credits} CR
                  </span>
                </button>

                {/* Explicit Logout Button right in header */}
                <button
                  onClick={() => logout()}
                  className="p-1.5 rounded-full text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition"
                  title={`Logout (${currentUser.name})`}
                >
                  <svg className="w-4 h-4 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                  </svg>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="bg-stone-900 text-white hover:bg-[var(--fuchsia)] px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition shadow-xs flex items-center gap-1.5"
              >
                <span>Sign In / Join</span>
              </button>
            )}

            {/* Swap Inbox Button */}
            <Link
              href="/inbox"
              className={`relative bg-stone-100 hover:bg-stone-200/70 border border-stone-200 text-[var(--deep)] px-3 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
                pathname === '/inbox' ? 'ring-2 ring-[var(--fuchsia)] bg-[#F5E9E9]' : ''
              }`}
              title="Open Swap Inbox & Handoff Stepper"
            >
              <svg className="w-3.5 h-3.5 stroke-[var(--fuchsia)] fill-none stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              <span className="hidden sm:inline text-[10px] uppercase tracking-wider">Inbox</span>
              {unreadCount > 0 && (
                <span className="bg-[var(--fuchsia)] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* Swap Bag Drawer CTA */}
            <button
              onClick={() => setIsBagOpen(true)}
              className="relative bg-[var(--fuchsia)] text-white border border-[var(--fuchsia)] hover:bg-[var(--deep)] px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.1em] uppercase transition flex items-center gap-1.5"
            >
              <span>Swap Bag</span>
              {bag.length > 0 && (
                <span className="bg-white text-[var(--fuchsia)] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {bag.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Primary Streamlined Page Navigation Tabs */}
        <div className="border-t border-stone-200/70 bg-[#FAF8F5]/80 px-[5%] py-2">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
            <nav className="flex items-center gap-2 sm:gap-4 shrink-0">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-xs uppercase tracking-wider px-3.5 py-1 rounded-full transition flex items-center gap-1.5 whitespace-nowrap ${
                      isActive
                        ? 'bg-[var(--deep)] text-white font-bold shadow-xs'
                        : 'text-stone-700 hover:bg-stone-200/60 font-medium'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge !== null && link.badge > 0 && (
                      <span
                        className={`text-[9px] font-black px-1.5 py-0.2 rounded-full ${
                          isActive ? 'bg-white text-[var(--deep)]' : 'bg-[var(--fuchsia)] text-white'
                        }`}
                      >
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Category pills shortcut when on home page */}
            {pathname === '/' && (
              <div className="hidden md:flex items-center gap-2 shrink-0">
                <span className="text-[10px] uppercase tracking-widest text-stone-400">Filter Rack:</span>
                {categories.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => {
                      setActiveCat(c.value);
                      const el = document.getElementById('articles-strip');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`text-[10px] uppercase px-2.5 py-0.5 rounded-full transition ${
                      activeCat === c.value
                        ? 'bg-[var(--fuchsia)] text-white font-bold'
                        : 'text-stone-600 hover:text-[var(--deep)] bg-stone-100 hover:bg-stone-200/60'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
