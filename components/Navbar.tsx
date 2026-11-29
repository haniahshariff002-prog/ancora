'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    searchQuery,
    setSearchQuery,
    currentUser,
    setIsProfileOpen,
    setIsListItemOpen,
    setIsAuthModalOpen,
    logout,
    conversations,
    savedItemIds
  } = useApp();

  const unreadCount = currentUser
    ? conversations.filter(
        (c) => (c.claimerId === currentUser.id || c.lenderId === currentUser.id) && c.isUnread
      ).length
    : 0;

  // Strictly segregated 4-tab navigation: Fits for you, Wardrobes, Saved Fits, Inbox
  const navLinks = [
    { href: '/fits', label: 'Fits for you', badge: null },
    { href: '/community', label: 'Wardrobes', badge: null },
    { href: '/coordination', label: 'Saved Fits', badge: savedItemIds.length > 0 ? savedItemIds.length : null },
    { href: '/inbox', label: 'Inbox', badge: unreadCount > 0 ? unreadCount : null }
  ];

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && pathname !== '/fits') {
      e.preventDefault();
      router.push('/fits');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-y border-stone-200/80 transition-all">
      {/* Top Menu Bar: Logo (back to main page) + Search + Profile/Offer */}
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 md:gap-7 px-[5%] py-3.5 md:py-4">
        {/* Official Transparent Ancora Logo (Back Link to Main Homepage) */}
        <Link
          href="/"
          className="flex items-center group shrink-0"
          title="Return to Ancora Homepage"
        >
          <img
            src="/ancora-logo.png"
            alt="Ancora"
            className="h-14 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-[440px] relative hidden md:block">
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
            onKeyDown={handleSearchKeyDown}
            placeholder="Search corsets, jackets, sweaters, ties..."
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

        {/* Right Action Controls (No Inbox, No Swap Bag here) */}
        <div className="flex items-center gap-2 md:gap-3 text-xs font-bold">
          <button
            onClick={() => setIsListItemOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 border border-[var(--deep)] text-[var(--deep)] hover:bg-[var(--deep)] hover:text-white px-3.5 py-1.5 rounded-full text-[10px] tracking-widest uppercase transition"
          >
            <span>+</span> Offer a Piece
          </button>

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

              <button
                onClick={() => logout()}
                className="p-1.5 rounded-full text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition"
                title={`Logout (${currentUser.name})`}
              >
                <svg className="w-4 h-4 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
                  />
                </svg>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-stone-900 text-white hover:bg-[var(--fuchsia)] px-4 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition shadow-xs"
            >
              Sign In / Join
            </button>
          )}
        </div>
      </div>

      {/* Base Menu Bar: Strictly 4 Segregated Sections (Fits, Wardrobes, Saved Fits, Inbox) */}
      <div className="border-t border-stone-200/70 bg-[#FAF8F5]/80 px-[5%] py-2">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center sm:justify-start overflow-x-auto no-scrollbar">
          <nav className="flex items-center gap-2 sm:gap-4 shrink-0">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs uppercase tracking-wider px-4 py-1.5 rounded-full transition flex items-center gap-1.5 whitespace-nowrap ${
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
        </div>
      </div>
    </header>
  );
}
