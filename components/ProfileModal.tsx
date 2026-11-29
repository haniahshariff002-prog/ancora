'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';

export default function ProfileModal() {
  const {
    isProfileOpen,
    setIsProfileOpen,
    currentUser,
    users,
    login,
    logout,
    items,
    swaps,
    creditHistory,
    reviews,
    setIsListItemOpen,
    setIsAuthModalOpen
  } = useApp();

  const [activeTab, setActiveTab] = useState<'credits' | 'closet' | 'swaps' | 'reviews'>('credits');

  if (!isProfileOpen) return null;

  if (!currentUser) {
    return (
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        onClick={() => setIsProfileOpen(false)}
      >
        <div
          className="relative bg-[#FAF8F5] text-[var(--deep)] w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-stone-300 p-6 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-14 h-14 rounded-full bg-[#E3EDDF] text-[var(--deep)] flex items-center justify-center text-2xl mx-auto mb-3">
            👤
          </div>
          <h2 className="font-serif text-2xl font-bold text-[var(--deep)] mb-1">
            Guest Mode
          </h2>
          <p className="text-xs text-stone-600 mb-5">
            You are browsing as a guest. Sign in or choose one of Milan&apos;s verified swapper profiles to view your private wardrobe &amp; credits.
          </p>
          <div className="space-y-2">
            <button
              onClick={() => {
                setIsProfileOpen(false);
                setIsAuthModalOpen(true);
              }}
              className="w-full bg-[var(--fuchsia)] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-full hover:bg-[var(--deep)] transition"
            >
              Sign In / Select Persona
            </button>
            <button
              onClick={() => setIsProfileOpen(false)}
              className="w-full text-xs text-stone-400 hover:text-stone-700 py-1"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    );
  }

  const userListings = items.filter((i) => i.lenderId === currentUser.id);
  const userSwaps = swaps.filter((s) => s.userId === currentUser.id || s.lenderId === currentUser.id);
  const userTxs = creditHistory.filter((t) => t.userId === currentUser.id);
  const userReviews = reviews[currentUser.id] || [];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setIsProfileOpen(false)}
    >
      <div
        className="relative bg-[#FAF8F5] text-[var(--deep)] w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-stone-300 my-6 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-[#E2EBD9] p-6 border-b border-stone-200 flex justify-between items-start">
          <div className="flex gap-4 items-center">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[var(--fuchsia)] shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-2xl font-bold text-[var(--deep)]">
                  {currentUser.name}
                </h2>
                <span className="bg-[var(--fuchsia)] text-white text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold">
                  {currentUser.role}
                </span>
                {currentUser.isVerified && (
                  <span className="bg-emerald-100 text-emerald-800 text-[9px] uppercase px-2 py-0.5 rounded-full font-bold">
                    ✓ Verified
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-600">
                {currentUser.handle} · {currentUser.location}
              </p>
              <div className="flex items-center gap-3 mt-1 text-[11px] font-bold text-[var(--deep)]">
                <span>{currentUser.rating} ★ Rating</span>
                <span>•</span>
                <span>{currentUser.swapsCompleted} Swaps</span>
                <span>•</span>
                <span>Member since {currentUser.joinedDate}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Prominent Logout Button */}
            <button
              onClick={() => {
                logout();
                setIsProfileOpen(false);
              }}
              className="text-xs font-bold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-full border border-rose-200 transition"
              title="Sign Out"
            >
              Sign Out
            </button>
            <button
              onClick={() => setIsProfileOpen(false)}
              className="text-stone-400 hover:text-[var(--deep)] font-bold text-lg w-8 h-8 rounded-full flex items-center justify-center transition"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Demo Persona Switcher */}
        <div className="bg-white px-6 py-2.5 border-b border-stone-200 flex items-center justify-between text-xs overflow-x-auto">
          <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 whitespace-nowrap mr-3">
            Switch Swapper:
          </span>
          <div className="flex gap-2">
            {users
              .filter((u) => u.role !== 'admin')
              .map((u) => (
                <button
                  key={u.id}
                  onClick={() => login(u.id)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide transition whitespace-nowrap ${
                    currentUser.id === u.id
                      ? 'bg-[var(--fuchsia)] text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {u.name.split(' ')[0]} ({u.credits} CR)
                </button>
              ))}
          </div>
        </div>

        {/* Nav Tabs */}
        <div className="flex border-b border-stone-200 bg-[#FAF8F5] px-6 text-xs font-bold uppercase tracking-wider text-stone-500">
          <button
            onClick={() => setActiveTab('credits')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'credits'
                ? 'border-[var(--fuchsia)] text-[var(--fuchsia)]'
                : 'border-transparent hover:text-[var(--deep)]'
            }`}
          >
            Credits ({currentUser.credits} CR)
          </button>
          <button
            onClick={() => setActiveTab('closet')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'closet'
                ? 'border-[var(--fuchsia)] text-[var(--fuchsia)]'
                : 'border-transparent hover:text-[var(--deep)]'
            }`}
          >
            Listed Pieces ({userListings.length})
          </button>
          <button
            onClick={() => setActiveTab('swaps')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'swaps'
                ? 'border-[var(--fuchsia)] text-[var(--fuchsia)]'
                : 'border-transparent hover:text-[var(--deep)]'
            }`}
          >
            P2P Swaps ({userSwaps.length})
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'reviews'
                ? 'border-[var(--fuchsia)] text-[var(--fuchsia)]'
                : 'border-transparent hover:text-[var(--deep)]'
            }`}
          >
            Reviews ({userReviews.length})
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'credits' && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-stone-200 flex justify-between items-center shadow-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 block">
                    Available Exchange Balance
                  </span>
                  <div className="font-serif text-3xl font-bold text-[var(--fuchsia)]">
                    {currentUser.credits} <span className="text-base font-sans font-medium text-stone-600">Credits (€1 = 1 CR)</span>
                  </div>
                  <p className="text-xs text-stone-500 mt-1">
                    Based on transparent 35% Retail + 45% Resale + 10% Ask valuation model.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    setIsListItemOpen(true);
                  }}
                  className="bg-[var(--deep)] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-full hover:bg-[var(--fuchsia)] transition shadow-xs"
                >
                  + Offer a Piece
                </button>
              </div>

              {/* Transaction Ledger */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--deep)] mb-2">
                  Recent Credit Ledger
                </h4>
                <div className="space-y-2">
                  {userTxs.length === 0 ? (
                    <p className="text-xs text-stone-500 italic p-4 text-center bg-white rounded-xl border border-stone-200">
                      No transactions recorded yet.
                    </p>
                  ) : (
                    userTxs.map((tx) => (
                      <div
                        key={tx.id}
                        className="flex justify-between items-center p-3 bg-white rounded-xl border border-stone-200 text-xs"
                      >
                        <div>
                          <strong className="text-[var(--deep)] block">{tx.description}</strong>
                          <span className="text-[10px] text-stone-400">{tx.date}</span>
                        </div>
                        <span
                          className={`font-bold font-sans ${
                            tx.type === 'earned' ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {tx.type === 'earned' ? `+${tx.amount}` : `-${tx.amount}`} CR
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'closet' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-stone-500">
                  {userListings.length} pieces in circular rotation
                </span>
                <Link
                  href="/closet"
                  onClick={() => setIsProfileOpen(false)}
                  className="text-xs font-bold text-[var(--fuchsia)] underline"
                >
                  View Full Wardrobe Page →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {userListings.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 bg-white p-3 rounded-xl border border-stone-200 items-center shadow-xs"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-14 h-16 object-cover rounded-lg bg-stone-100 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-[var(--deep)] truncate">{item.name}</h4>
                      <p className="text-[10px] text-stone-500">{item.brand} · {item.size}</p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs font-bold text-[var(--fuchsia)]">{item.credits} CR</span>
                        <span
                          className={`text-[9px] uppercase px-2 py-0.5 rounded-full font-bold ${
                            item.status === 'available'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-stone-200 text-stone-700'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'swaps' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-stone-500">Your active exchanges</span>
                <Link
                  href="/inbox"
                  onClick={() => setIsProfileOpen(false)}
                  className="text-xs font-bold text-[var(--fuchsia)] underline"
                >
                  Open Swap Inbox →
                </Link>
              </div>
              {userSwaps.map((order) => (
                <div
                  key={order.id}
                  className="bg-white p-4 rounded-xl border border-stone-200 flex justify-between items-center text-xs"
                >
                  <div>
                    <span className="font-bold text-[var(--deep)] block">Order {order.id}</span>
                    <span className="text-[10px] text-stone-500">
                      Items: {order.items.map((i) => i.name).join(', ')}
                    </span>
                    <span className="text-[10px] text-stone-400 block mt-0.5">{order.date}</span>
                  </div>
                  <div className="text-right">
                    <span className="bg-[#E3EDDF] text-[var(--deep)] border border-stone-300 font-bold text-[10px] uppercase px-2 py-0.5 rounded-full block mb-1">
                      {order.status}
                    </span>
                    <span className="font-bold text-[var(--fuchsia)]">{order.totalCredits} CR</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-3">
              {userReviews.length === 0 ? (
                <p className="text-xs text-stone-500 italic p-4 text-center bg-white rounded-xl border border-stone-200">
                  No reviews received yet.
                </p>
              ) : (
                userReviews.map((rev) => (
                  <div key={rev.id} className="bg-white p-4 rounded-xl border border-stone-200 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <strong className="text-xs text-[var(--deep)]">{rev.reviewerName}</strong>
                      <span className="text-amber-500 font-bold text-xs">
                        {'★'.repeat(Math.round(rev.rating))}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 italic">&ldquo;{rev.comment}&rdquo;</p>
                    <span className="text-[10px] text-[var(--fuchsia)] font-bold block">
                      Swapped: {rev.itemSwapped}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
