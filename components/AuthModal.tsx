'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, currentUser, users, login, logout, signUp } = useApp();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Brera, Milan');
  const [feedback, setFeedback] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const user = signUp({
      name: name.trim(),
      email: email.trim(),
      location
    });

    setFeedback(`Benvenuto/a, ${user.name}! 20 Welcome Style Credits granted.`);
    setTimeout(() => {
      setIsAuthModalOpen(false);
      setFeedback('');
    }, 1200);
  };

  const milanDistricts = [
    'Brera, Milan',
    'Navigli, Milan',
    'Porta Nuova, Milan',
    'Isola, Milan',
    'Porta Romana, Milan',
    'Tortona, Milan',
    'CityLife, Milan',
    'Ticinese, Milan',
    'Quadrilatero, Milan',
    'NoLo, Milan'
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setIsAuthModalOpen(false)}
    >
      <div
        className="relative bg-[#FAF8F5] text-[var(--deep)] w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-[#c8d5c4] my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#e2ebd9] px-6 py-5 border-b border-[#c8d5c4] flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--fuchsia)] block">
              Milan Fashion Collective
            </span>
            <h2 className="font-serif text-2xl font-bold text-[var(--deep)]">
              {currentUser ? 'Active Profile' : mode === 'signin' ? 'Sign In / Select Persona' : 'Join Ancora'}
            </h2>
          </div>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="text-[var(--ink)] hover:text-[var(--fuchsia)] font-bold text-lg w-8 h-8 rounded-full flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {feedback && (
          <div className="bg-emerald-100 border-b border-emerald-200 text-emerald-800 text-xs font-bold p-3 text-center">
            {feedback}
          </div>
        )}

        <div className="p-6">
          {currentUser ? (
            /* Logged In State with Prominent Logout Button */
            <div className="space-y-4">
              <div className="flex items-center gap-3.5 bg-white p-3.5 rounded-xl border border-[#c8d5c4]">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-12 h-12 rounded-full object-cover border border-[var(--fuchsia)]"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] uppercase font-bold text-[var(--fuchsia)] block">
                    Logged in as
                  </span>
                  <h3 className="font-bold text-sm text-[var(--deep)]">{currentUser.name}</h3>
                  <p className="text-[11px] text-[var(--ink)]">
                    {currentUser.handle} · {currentUser.location}
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-serif text-lg font-bold text-[var(--fuchsia)] block">
                    {currentUser.credits} CR
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-gray-500 font-bold">
                    {currentUser.role}
                  </span>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={() => {
                  logout();
                  setIsAuthModalOpen(false);
                }}
                className="w-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs uppercase tracking-wider py-3 rounded-full transition flex items-center justify-center gap-2"
              >
                <span>🚪</span> Sign Out to Guest Mode
              </button>

              <div className="pt-3 border-t border-[#c8d5c4]/60">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--ink)] block mb-2">
                  Switch Demo Account (10 Milan Wardrobes):
                </span>
                <div className="grid grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">
                  {users
                    .filter((u) => u.role !== 'admin')
                    .map((u) => (
                      <button
                        key={u.id}
                        onClick={() => {
                          login(u.id);
                          setIsAuthModalOpen(false);
                        }}
                        className={`text-left p-2 rounded-lg border text-xs transition ${
                          currentUser.id === u.id
                            ? 'bg-[var(--fuchsia)] text-white border-[var(--fuchsia)]'
                            : 'bg-white border-[#c8d5c4] hover:border-[var(--fuchsia)]'
                        }`}
                      >
                        <span className="font-bold block truncate">{u.name.split(' ')[0]}</span>
                        <span className="text-[9px] opacity-80 block">{u.location.split(',')[0]} · {u.credits} CR</span>
                      </button>
                    ))}
                </div>
              </div>
            </div>
          ) : (
            /* Logged Out / Guest State */
            <div className="space-y-4">
              {/* Tab Switcher */}
              <div className="flex bg-[#e2ebd9] rounded-xl p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className={`flex-1 py-2 rounded-lg transition ${
                    mode === 'signin' ? 'bg-white shadow-xs text-[var(--deep)]' : 'text-[var(--ink)]'
                  }`}
                >
                  Select Demo Swapper
                </button>
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className={`flex-1 py-2 rounded-lg transition ${
                    mode === 'signup' ? 'bg-white shadow-xs text-[var(--deep)]' : 'text-[var(--ink)]'
                  }`}
                >
                  Join as New User
                </button>
              </div>

              {mode === 'signin' ? (
                <div>
                  <p className="text-xs text-[var(--ink)] mb-3">
                    Choose one of Milan&apos;s verified swapper personas to test exchange flows:
                  </p>
                  <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                    {users
                      .filter((u) => u.role !== 'admin')
                      .map((u) => (
                        <button
                          key={u.id}
                          onClick={() => {
                            login(u.id);
                            setIsAuthModalOpen(false);
                          }}
                          className="w-full flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#c8d5c4] hover:border-[var(--fuchsia)] hover:bg-[#f5e9e9]/30 transition group text-left"
                        >
                          <div className="flex items-center gap-2.5">
                            <img
                              src={u.avatar}
                              alt={u.name}
                              className="w-8 h-8 rounded-full object-cover border border-[#c8d5c4]"
                            />
                            <div>
                              <strong className="text-xs text-[var(--deep)] group-hover:text-[var(--fuchsia)] block">
                                {u.name}
                              </strong>
                              <span className="text-[10px] text-[var(--ink)]">
                                {u.location} · {u.swapsCompleted} swaps
                              </span>
                            </div>
                          </div>
                          <span className="bg-[var(--fuchsia)] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                            {u.credits} CR
                          </span>
                        </button>
                      ))}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSignUpSubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-[var(--ink)] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Camilla Rossi"
                      className="w-full bg-white border border-[#c8d5c4] rounded-lg p-2.5 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-[var(--ink)] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="camilla.rossi@bocconi.it"
                      className="w-full bg-white border border-[#c8d5c4] rounded-lg p-2.5 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-[var(--ink)] mb-1">
                      Milan Neighborhood
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-white border border-[#c8d5c4] rounded-lg p-2.5 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)]"
                    >
                      {milanDistricts.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="bg-[#f0f5ed] p-3 rounded-xl border border-[#c8d5c4] text-[11px] text-[var(--ink)]">
                    <span className="font-bold text-[var(--deep)] block mb-0.5">
                      🎁 20 Welcome Style Credits Included
                    </span>
                    Join Milan&apos;s circular fashion community. Propose 1:1 trades or claim designer pieces right away.
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[var(--fuchsia)] hover:bg-[var(--deep)] text-white font-bold uppercase tracking-wider py-3 rounded-full text-xs transition shadow-md"
                  >
                    Create Account &amp; Claim 20 Credits
                  </button>

                  <Link
                    href="/join"
                    onClick={() => setIsAuthModalOpen(false)}
                    className="block w-full text-center bg-white hover:bg-stone-50 text-[var(--deep)] border border-stone-200 font-bold uppercase tracking-wider py-2.5 rounded-full text-[11px] transition"
                  >
                    + Upload Clothes &amp; Build My Closet →
                  </Link>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
