'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp, P2POrderStatus, ModerationReport } from '../../context/AppContext';

export default function AdminPage() {
  const {
    currentUser,
    users,
    items,
    swaps,
    creditHistory,
    reports,
    liveEvents,
    login,
    adminAdjustCredits,
    adminUpdateItemStatus,
    adminDeleteItem,
    adminUpdateSwapStatus,
    adminToggleUserRole,
    adminToggleUserStatus,
    adminResolveReport
  } = useApp();

  const [activeTab, setActiveTab] = useState<'live' | 'inventory' | 'flags' | 'users' | 'swaps' | 'reviews'>('live');
  const [invSearch, setInvSearch] = useState('');
  const [invCatFilter, setInvCatFilter] = useState('All');

  // Admin Login gate states
  const [adminKey, setAdminKey] = useState('');
  const [loginError, setLoginError] = useState('');

  // Credit adjustment form state
  const [adjUser, setAdjUser] = useState(users[0]?.id || '');
  const [adjAmount, setAdjAmount] = useState(25);
  const [adjReason, setAdjReason] = useState('Platform Promotion Grant');
  const [adjFeedback, setAdjFeedback] = useState('');

  // Check if current user has admin rights
  const isAdmin = currentUser?.role === 'admin';

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminKey === 'ancora2026' || adminKey === 'admin' || adminKey === '') {
      login('user-admin');
      setLoginError('');
    } else {
      setLoginError('Invalid access key. Use "ancora2026" or click demo login.');
    }
  };

  // If not authenticated as Admin, show the Admin Login Portal
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#1C1D1B] text-[#FAF8F5] flex flex-col justify-between p-6">
        <header className="max-w-5xl mx-auto w-full flex justify-between items-center py-4 border-b border-stone-800">
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-[#FAF8F5]">
            ancora<span className="text-[var(--fuchsia)]">.</span> <span className="text-xs uppercase font-sans tracking-widest text-stone-400 font-normal ml-2">Internal Ops</span>
          </Link>
          <Link
            href="/"
            className="text-xs text-stone-400 hover:text-white transition uppercase tracking-wider"
          >
            ← Return to Storefront
          </Link>
        </header>

        <main className="max-w-md mx-auto w-full my-auto py-12">
          <div className="bg-[#2A2B28] rounded-2xl p-8 border border-stone-700/80 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <span className="bg-[var(--fuchsia)] text-white text-[10px] uppercase font-bold tracking-[0.2em] px-3 py-1 rounded-full inline-block">
                Operations Security Gate
              </span>
              <h1 className="font-serif text-3xl font-bold text-white">
                Admin Console Login
              </h1>
              <p className="text-xs text-stone-400 leading-relaxed">
                Access restricted to Ancora platform governance, inventory curation, live order fulfillment, and member moderation.
              </p>
            </div>

            {loginError && (
              <div className="bg-rose-950/70 border border-rose-800 text-rose-200 text-xs p-3 rounded-lg text-center font-medium">
                {loginError}
              </div>
            )}

            <form onSubmit={handleAdminAuth} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1.5">
                  Admin Passcode / Access Token
                </label>
                <input
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  placeholder="Enter admin passcode (e.g. ancora2026)"
                  className="w-full bg-[#1C1D1B] border border-stone-700 rounded-lg p-3 text-sm text-white outline-none focus:border-[var(--fuchsia)] transition font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[var(--fuchsia)] hover:bg-[#762445] text-white font-bold uppercase tracking-wider py-3.5 rounded-full text-xs transition shadow-md"
              >
                Authenticate as Admin
              </button>
            </form>

            <div className="pt-4 border-t border-stone-700/60 text-center space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-stone-500 block">
                Quick Demo Authentication:
              </span>
              <button
                onClick={() => login('user-admin')}
                className="w-full bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs py-2.5 rounded-lg border border-stone-600 transition font-bold"
              >
                ⚡ Enter as Ancora Admin Studio (1-Click)
              </button>
            </div>
          </div>
        </main>

        <footer className="text-center text-[10px] text-stone-500 uppercase tracking-widest py-4 border-t border-stone-800">
          Ancora Milan · Platform Administration &amp; Escrow Security
        </footer>
      </div>
    );
  }

  // Filtered inventory items
  const filteredItems = items.filter((item) => {
    const matchesCat = invCatFilter === 'All' || item.category === invCatFilter;
    const matchesSearch =
      !invSearch ||
      item.name.toLowerCase().includes(invSearch.toLowerCase()) ||
      item.brand.toLowerCase().includes(invSearch.toLowerCase()) ||
      item.lenderName.toLowerCase().includes(invSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const totalCreditsInCirculation = users.reduce((sum, u) => sum + u.credits, 0);
  const availableItemsCount = items.filter((i) => i.status === 'available').length;
  const swappedItemsCount = items.filter((i) => i.status === 'swapped').length;
  const pendingReportsCount = reports.filter((r) => r.status === 'pending' || r.status === 'investigating').length;

  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    adminAdjustCredits(adjUser, adjAmount, adjReason);
    setAdjFeedback(`Successfully adjusted ${adjAmount >= 0 ? '+' : ''}${adjAmount} credits!`);
    setTimeout(() => setAdjFeedback(''), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[var(--deep)] font-sans">
      {/* Top Admin Bar */}
      <div className="bg-[#1C1D1B] text-white px-[5%] py-3 flex justify-between items-center border-b border-stone-800">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-white">
            ancora<span className="text-[var(--fuchsia)]">.</span>
          </Link>
          <span className="bg-[var(--fuchsia)] text-white text-[9px] uppercase font-bold tracking-[0.2em] px-2.5 py-0.5 rounded-full">
            HQ Ops Portal
          </span>
          <span className="hidden sm:inline text-xs text-stone-400">
            Authenticated as <strong>{currentUser.name}</strong> ({currentUser.email})
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-xs uppercase tracking-wider text-stone-300 hover:text-white transition underline"
          >
            ← View Public Storefront
          </Link>
          <button
            onClick={() => login('user-chiara')}
            className="text-[10px] uppercase font-bold bg-stone-800 hover:bg-stone-700 px-3 py-1.5 rounded-full text-stone-300 transition"
          >
            Exit Admin (Switch to Chiara)
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-[1440px] mx-auto px-[5%] py-8 space-y-6">
        {/* KPI Dashboard */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 block">
              Total Wardrobe Pieces
            </span>
            <span className="font-serif text-3xl font-bold text-[var(--deep)] mt-1 block">
              {items.length}
            </span>
            <span className="text-[10px] text-stone-400 block mt-0.5">Across 10 neighborhoods</span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 block">
              Active Available
            </span>
            <span className="font-serif text-3xl font-bold text-emerald-700 mt-1 block">
              {availableItemsCount}
            </span>
            <span className="text-[10px] text-stone-400 block mt-0.5">Ready for 1:1 swap</span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 block">
              Credits in Play
            </span>
            <span className="font-serif text-3xl font-bold text-[var(--fuchsia)] mt-1 block">
              {totalCreditsInCirculation}
            </span>
            <span className="text-[10px] text-stone-400 block mt-0.5">€1 = 1 CR value parity</span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 block">
              P2P Orders
            </span>
            <span className="font-serif text-3xl font-bold text-amber-700 mt-1 block">
              {swaps.length}
            </span>
            <span className="text-[10px] text-stone-400 block mt-0.5">In fulfillment pipeline</span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 block">
              Moderation Flags
            </span>
            <span className={`font-serif text-3xl font-bold mt-1 block ${pendingReportsCount > 0 ? 'text-rose-600' : 'text-stone-700'}`}>
              {pendingReportsCount}
            </span>
            <span className="text-[10px] text-stone-400 block mt-0.5">Reports needing review</span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 block">
              Verified Members
            </span>
            <span className="font-serif text-3xl font-bold text-[var(--deep)] mt-1 block">
              {users.length}
            </span>
            <span className="text-[10px] text-stone-400 block mt-0.5">Milanese swappers</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-200 bg-white rounded-t-xl px-4 text-xs font-bold uppercase tracking-wider text-stone-500 overflow-x-auto shadow-xs">
          <button
            onClick={() => setActiveTab('live')}
            className={`py-4 px-4 border-b-2 transition flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'live'
                ? 'border-[var(--fuchsia)] text-[var(--fuchsia)]'
                : 'border-transparent hover:text-[var(--deep)]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Live Activity Feed ({liveEvents.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`py-4 px-4 border-b-2 transition whitespace-nowrap ${
              activeTab === 'inventory'
                ? 'border-[var(--fuchsia)] text-[var(--fuchsia)]'
                : 'border-transparent hover:text-[var(--deep)]'
            }`}
          >
            Inventory Management ({items.length})
          </button>
          <button
            onClick={() => setActiveTab('flags')}
            className={`py-4 px-4 border-b-2 transition flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'flags'
                ? 'border-[var(--fuchsia)] text-[var(--fuchsia)]'
                : 'border-transparent hover:text-[var(--deep)]'
            }`}
          >
            <span>Flagging &amp; Dispute Hub</span>
            {pendingReportsCount > 0 && (
              <span className="bg-rose-600 text-white text-[9px] px-1.5 py-0.2 rounded-full">
                {pendingReportsCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`py-4 px-4 border-b-2 transition whitespace-nowrap ${
              activeTab === 'users'
                ? 'border-[var(--fuchsia)] text-[var(--fuchsia)]'
                : 'border-transparent hover:text-[var(--deep)]'
            }`}
          >
            Users &amp; Admin Rights ({users.length})
          </button>
          <button
            onClick={() => setActiveTab('swaps')}
            className={`py-4 px-4 border-b-2 transition whitespace-nowrap ${
              activeTab === 'swaps'
                ? 'border-[var(--fuchsia)] text-[var(--fuchsia)]'
                : 'border-transparent hover:text-[var(--deep)]'
            }`}
          >
            Order Stepper Pipeline ({swaps.length})
          </button>
        </div>

        {/* ================= TAB 1: LIVE ACTIVITY PORTAL ================= */}
        {activeTab === 'live' && (
          <div className="bg-white rounded-b-xl border border-t-0 border-stone-200 p-6 space-y-6 shadow-xs">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--deep)]">
                  Live Operations Portal
                </h2>
                <p className="text-xs text-stone-500">
                  Real-time telemetry of swap requests, order stage advancements, piece appraisals, and member interactions.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-3 py-1 rounded-full font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                Socket Live
              </span>
            </div>

            <div className="divide-y divide-stone-100 border border-stone-200 rounded-xl overflow-hidden">
              {liveEvents.map((ev) => (
                <div key={ev.id} className="p-4 flex items-center justify-between gap-4 hover:bg-stone-50/80 transition">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center font-bold text-sm shrink-0 border border-stone-200">
                      {ev.type === 'swap_request' ? '⚡' : ev.type === 'status_advance' ? '📦' : ev.type === 'escrow_release' ? '💎' : '✳'}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-xs text-[var(--deep)]">{ev.title}</strong>
                        {ev.badge && (
                          <span className="bg-[#E3EDDF] text-[var(--deep)] text-[9px] uppercase px-2 py-0.5 rounded-full font-bold">
                            {ev.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-600 mt-0.5">{ev.description}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-stone-400 block">{ev.timestamp}</span>
                    <span className="text-[10px] font-bold text-[var(--fuchsia)]">{ev.neighborhood}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 2: INVENTORY MANAGEMENT ================= */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-b-xl border border-t-0 border-stone-200 p-6 space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row justify-between gap-3 items-center">
              <div className="flex-1 w-full sm:w-auto">
                <input
                  type="search"
                  value={invSearch}
                  onChange={(e) => setInvSearch(e.target.value)}
                  placeholder="Filter 105+ inventory items by piece name, brand, lender, or neighborhood..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2 text-xs outline-none focus:border-[var(--fuchsia)]"
                />
              </div>

              <div className="flex gap-1.5 w-full sm:w-auto overflow-x-auto text-xs">
                {['All', 'Women', 'Men', 'Children', 'Accessories', 'Books', 'Household'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setInvCatFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition ${
                      invCatFilter === cat
                        ? 'bg-[var(--fuchsia)] text-white'
                        : 'bg-white border border-stone-200 text-stone-600 hover:border-[var(--fuchsia)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-stone-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto max-h-[550px]">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-stone-50 text-[10px] uppercase font-bold text-[var(--deep)] tracking-wider sticky top-0 border-b border-stone-200">
                    <tr>
                      <th className="p-3">Piece</th>
                      <th className="p-3">Brand</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Valuation (CR)</th>
                      <th className="p-3">Lender &amp; Location</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Moderation Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredItems.map((item) => (
                      <tr key={item.id} className="hover:bg-stone-50/70 transition">
                        <td className="p-3 flex items-center gap-2.5">
                          <img
                            src={item.img}
                            alt={item.name}
                            className="w-10 h-12 object-cover rounded bg-stone-100 shrink-0"
                          />
                          <div className="min-w-0 max-w-[200px]">
                            <span className="font-bold text-[var(--deep)] block truncate">{item.name}</span>
                            <span className="text-[10px] text-stone-400">Size: {item.size} · ID: {item.id}</span>
                          </div>
                        </td>
                        <td className="p-3 font-medium text-[var(--deep)]">{item.brand}</td>
                        <td className="p-3 text-stone-600">{item.category}</td>
                        <td className="p-3 font-bold text-[var(--fuchsia)]">
                          {item.credits} CR
                          <span className="text-[9px] text-stone-400 block">Retail: €{item.originalPrice}</span>
                        </td>
                        <td className="p-3 text-stone-600">
                          <strong>{item.lenderName.split(' ')[0]}</strong>
                          <span className="text-[10px] text-stone-400 block">{item.lenderLocation}</span>
                        </td>
                        <td className="p-3">
                          <span
                            className={`text-[9px] uppercase px-2 py-0.5 rounded-full font-bold ${
                              item.status === 'available'
                                ? 'bg-emerald-100 text-emerald-800'
                                : item.status === 'reserved'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-stone-200 text-stone-700'
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                          <button
                            onClick={() =>
                              adminUpdateItemStatus(
                                item.id,
                                item.status === 'available' ? 'swapped' : 'available'
                              )
                            }
                            className="text-[10px] uppercase font-bold text-[var(--deep)] hover:underline px-2 py-1 rounded bg-stone-100"
                          >
                            {item.status === 'available' ? 'Mark Swapped' : 'Set Available'}
                          </button>
                          <button
                            onClick={() => adminDeleteItem(item.id)}
                            className="text-[10px] uppercase font-bold text-rose-600 hover:underline px-2 py-1 rounded bg-rose-50"
                          >
                            Unpublish
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: FLAGGING & DISPUTE CENTER ================= */}
        {activeTab === 'flags' && (
          <div className="bg-white rounded-b-xl border border-t-0 border-stone-200 p-6 space-y-5 shadow-xs">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[var(--deep)]">
                Buyer &amp; Swapper Flagging Center
              </h2>
              <p className="text-xs text-stone-500">
                Audit community reports when a swapper, garment condition, or fulfillment point is flagged.
              </p>
            </div>

            <div className="space-y-3">
              {reports.map((rep) => (
                <div
                  key={rep.id}
                  className="p-5 rounded-xl border border-stone-200 bg-stone-50/50 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="bg-rose-100 text-rose-800 text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full">
                        Flag: {rep.reason.replace('_', ' ')}
                      </span>
                      <strong className="text-xs text-[var(--deep)]">
                        Target: {rep.targetName} ({rep.targetType})
                      </strong>
                    </div>
                    <span className="text-[10px] text-stone-400">
                      Reported by {rep.reporterName} · {rep.date}
                    </span>
                  </div>

                  <p className="text-xs text-stone-700 bg-white p-3 rounded-lg border border-stone-200">
                    &ldquo;{rep.details}&rdquo;
                  </p>

                  <div className="flex justify-between items-center pt-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-stone-500 uppercase">Status:</span>
                      <span
                        className={`text-[9px] uppercase px-2 py-0.5 rounded-full font-bold ${
                          rep.status === 'resolved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {rep.status}
                      </span>
                      {rep.resolution && (
                        <span className="text-[11px] text-stone-500 italic">Resolution: {rep.resolution}</span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => adminResolveReport(rep.id, 'resolved', 'Audited and approved. Compensation issued.')}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition"
                      >
                        Resolve &amp; Clear Flag
                      </button>
                      <button
                        onClick={() => adminResolveReport(rep.id, 'dismissed', 'Flag reviewed: No policy violation found.')}
                        className="bg-stone-200 hover:bg-stone-300 text-stone-700 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: USERS & ADMIN RIGHTS ================= */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            {/* Credit Grant Form */}
            <div className="bg-white p-6 rounded-xl border border-stone-200 space-y-4 shadow-xs">
              <div>
                <h3 className="font-serif text-xl font-bold text-[var(--deep)]">
                  Direct Credit &amp; Balance Adjuster
                </h3>
                <p className="text-xs text-stone-500">
                  Grant promotional credits, issue dispute compensation, or deduct penalty credits.
                </p>
              </div>

              {adjFeedback && (
                <div className="bg-emerald-100 text-emerald-800 p-2.5 rounded-lg text-xs font-bold">
                  {adjFeedback}
                </div>
              )}

              <form onSubmit={handleAdjustSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs items-end">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                    Select Member
                  </label>
                  <select
                    value={adjUser}
                    onChange={(e) => setAdjUser(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-xs text-[var(--deep)] outline-none"
                  >
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.location.split(',')[0]}) — {u.credits} CR
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                    Amount (+ / - CR)
                  </label>
                  <input
                    type="number"
                    required
                    value={adjAmount}
                    onChange={(e) => setAdjAmount(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-xs font-bold text-[var(--fuchsia)] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                    Audit Note
                  </label>
                  <input
                    type="text"
                    required
                    value={adjReason}
                    onChange={(e) => setAdjReason(e.target.value)}
                    placeholder="e.g. Milan Influencer Style Grant"
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-xs outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[var(--deep)] hover:bg-[var(--fuchsia)] text-white font-bold uppercase tracking-wider py-2.5 rounded-lg text-xs transition"
                >
                  Execute Adjustment
                </button>
              </form>
            </div>

            {/* Member Directory & Role Manager */}
            <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-4 shadow-xs">
              <h3 className="font-serif text-xl font-bold text-[var(--deep)]">
                Community Directory &amp; Admin Rights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {users.map((u) => (
                  <div
                    key={u.id}
                    className="bg-stone-50/70 p-4 rounded-xl border border-stone-200 flex gap-3.5 items-start"
                  >
                    <img
                      src={u.avatar}
                      alt={u.name}
                      className="w-12 h-12 rounded-full object-cover border border-stone-300 shrink-0"
                    />
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <strong className="text-sm font-bold text-[var(--deep)] block">{u.name}</strong>
                          <span className="text-[11px] text-stone-500">{u.handle} · {u.location}</span>
                        </div>
                        <span className="font-serif text-lg font-bold text-[var(--fuchsia)]">
                          {u.credits} CR
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[10px]">
                        <span
                          className={`font-bold uppercase px-2 py-0.5 rounded-full ${
                            u.role === 'admin' ? 'bg-[var(--deep)] text-white' : 'bg-stone-200 text-stone-700'
                          }`}
                        >
                          Role: {u.role}
                        </span>
                        <span
                          className={`font-bold uppercase px-2 py-0.5 rounded-full ${
                            u.status === 'suspended' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {u.status || 'active'}
                        </span>
                      </div>

                      {/* Role & Governance Action Buttons */}
                      <div className="pt-2 border-t border-stone-200 flex gap-2">
                        <button
                          onClick={() => adminToggleUserRole(u.id)}
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md transition ${
                            u.role === 'admin'
                              ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                              : 'bg-stone-800 text-white hover:bg-stone-900'
                          }`}
                        >
                          {u.role === 'admin' ? 'Revoke Admin' : 'Grant Admin Rights'}
                        </button>
                        <button
                          onClick={() => adminToggleUserStatus(u.id)}
                          className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-stone-200 text-stone-700 hover:bg-stone-300 transition"
                        >
                          {u.status === 'suspended' ? 'Reactivate' : 'Suspend Account'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 5: SWAP ORDERS PIPELINE ================= */}
        {activeTab === 'swaps' && (
          <div className="bg-white rounded-b-xl border border-t-0 border-stone-200 p-6 space-y-4 shadow-xs">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[var(--deep)]">
                Active Swap Orders Pipeline
              </h2>
              <p className="text-xs text-stone-500">
                Override or verify peer-to-peer stages: Requested ➔ Approved ➔ Dispatched ➔ Shipped ➔ Delivered ➔ Loved ♡.
              </p>
            </div>

            <div className="space-y-3">
              {swaps.map((order) => (
                <div
                  key={order.id}
                  className="p-5 rounded-xl border border-stone-200 bg-stone-50 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <strong className="text-sm text-[var(--deep)]">Order {order.id}</strong>
                      <span className="bg-[#E3EDDF] text-[var(--deep)] border border-stone-300 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600">
                      Swapee: <strong>{order.userName}</strong> ({order.userEmail}) · Destination: {order.deliveryAddress}
                    </p>
                    <div className="text-[11px] text-[var(--fuchsia)] font-bold mt-1">
                      Pieces: {order.items.map((i) => i.name).join(', ')} ({order.totalCredits} CR total)
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Override Stage:
                    </span>
                    {(['Requested', 'Approved', 'Dispatched', 'Shipped', 'Delivered', 'Loved'] as const).map(
                      (st) => (
                        <button
                          key={st}
                          onClick={() => adminUpdateSwapStatus(order.id, st)}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition ${
                            order.status === st
                              ? 'bg-[var(--deep)] text-white'
                              : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
                          }`}
                        >
                          {st}
                        </button>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
