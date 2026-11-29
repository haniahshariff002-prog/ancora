'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext';
import { FashionItem } from '../../data/items';
import Navbar from '../../components/Navbar';
import LevitatingBag from '../../components/LevitatingBag';
import ProductModal from '../../components/ProductModal';
import SwapBagDrawer from '../../components/SwapBagDrawer';
import ProfileModal from '../../components/ProfileModal';
import ListItemModal from '../../components/ListItemModal';
import AuthModal from '../../components/AuthModal';
import SwapChatModal from '../../components/SwapChatModal';
import Footer from '../../components/Footer';

interface StagedGarment {
  id: string;
  name: string;
  brand: string;
  category: FashionItem['category'];
  size: string;
  condition: string;
  credits: number;
  originalPrice: number;
  resaleValue: number;
  img: string;
}

export default function JoinPage() {
  const router = useRouter();
  const { signUp } = useApp();

  // Profile Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Brera, Milan');
  const [bio, setBio] = useState('');

  // Garment Uploader State
  const [stagedItems, setStagedItems] = useState<StagedGarment[]>([]);
  const [itemName, setItemName] = useState('');
  const [itemBrand, setItemBrand] = useState('');
  const [itemCategory, setItemCategory] = useState<FashionItem['category']>('Women');
  const [itemSize, setItemSize] = useState('M');
  const [itemCondition, setItemCondition] = useState('Like new');
  const [retailPrice, setRetailPrice] = useState<number>(180);
  const [resalePrice, setResalePrice] = useState<number>(90);
  const [askPrice, setAskPrice] = useState<number>(70);
  const [itemImg, setItemImg] = useState<string>(
    'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&auto=format&fit=crop&q=80'
  );
  const [uploadNotice, setUploadNotice] = useState('');
  const [formError, setFormError] = useState('');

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

  // Live 35% Retail + 45% Resale + 10% Ask credit calculation
  const calculatedCredits = Math.max(
    10,
    Math.round(retailPrice * 0.35 + resalePrice * 0.45 + askPrice * 0.1)
  );

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) {
        setItemImg(ev.target.result as string);
        setUploadNotice('Photo processed & ready.');
        setTimeout(() => setUploadNotice(''), 2500);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddGarment = () => {
    if (!itemName.trim()) {
      setFormError('Please enter the piece name before adding it to your closet.');
      return;
    }
    setFormError('');

    const newPiece: StagedGarment = {
      id: `staged-${Date.now()}`,
      name: itemName.trim(),
      brand: itemBrand.trim() || 'Milan Wardrobe',
      category: itemCategory,
      size: itemSize || 'M',
      condition: itemCondition,
      credits: calculatedCredits,
      originalPrice: retailPrice,
      resaleValue: resalePrice,
      img: itemImg
    };

    setStagedItems((prev) => [...prev, newPiece]);
    setItemName('');
    setItemBrand('');
    setUploadNotice(`Added "${newPiece.name}" (+${newPiece.credits} CR) to your closet.`);
    setTimeout(() => setUploadNotice(''), 2500);
  };

  const handleRemoveStaged = (id: string) => {
    setStagedItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalStagedCredits = stagedItems.reduce((sum, item) => sum + item.credits, 0);
  const totalStartingCredits = 20 + totalStagedCredits;

  const handleCompleteOnboarding = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setFormError('Please fill in your full name and email address.');
      return;
    }

    // If user typed a piece in the uploader but didn't click "+ Add Piece", include it automatically
    const finalItems = [...stagedItems];
    if (itemName.trim()) {
      finalItems.push({
        id: `staged-${Date.now()}`,
        name: itemName.trim(),
        brand: itemBrand.trim() || 'Milan Wardrobe',
        category: itemCategory,
        size: itemSize || 'M',
        condition: itemCondition,
        credits: calculatedCredits,
        originalPrice: retailPrice,
        resaleValue: resalePrice,
        img: itemImg
      });
    }

    signUp({
      name: name.trim(),
      email: email.trim(),
      location,
      bio,
      initialItems: finalItems
    });

    router.push('/closet');
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[var(--deep)] font-sans">
      <Navbar />

      <section className="max-w-[1280px] mx-auto px-[5%] py-10 md:py-14">
        <form onSubmit={handleCompleteOnboarding} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Account Details & Credit Summary (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200 p-6 md:p-8 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--fuchsia)]">
                New Swapper Onboarding
              </span>
              <span className="bg-[#E3EDDF] text-[var(--deep)] text-[10px] font-bold px-3 py-1 rounded-full">
                +20 Free Credits
              </span>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl font-medium text-[var(--deep)] tracking-tight">
              Create Your Closet
            </h1>

            {formError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl font-medium">
                {formError}
              </div>
            )}

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-stone-500 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Camilla Rossi"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)] focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-stone-500 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camilla.rossi@bocconi.it"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)] focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-stone-500 mb-1">
                  Milan Quarter
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)] focus:bg-white transition"
                >
                  {milanDistricts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-stone-500 mb-1">
                  Style Bio (Optional)
                </label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="e.g. Minimalist tailoring, vintage coats, and silk slips..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)] focus:bg-white transition resize-none"
                />
              </div>
            </div>

            {/* Credit Balance Breakdown */}
            <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-stone-200 space-y-2 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Welcome Gift:</span>
                <span className="font-bold text-emerald-700">+20 CR</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Uploaded Pieces ({stagedItems.length}):</span>
                <span className="font-bold text-[var(--deep)]">+{totalStagedCredits} CR</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-stone-200 font-bold text-sm text-[var(--fuchsia)]">
                <span>Total Starting Balance:</span>
                <span>{totalStartingCredits} CR</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[var(--fuchsia)] hover:bg-[var(--deep)] text-white font-bold uppercase tracking-[0.16em] py-3.5 rounded-full text-xs transition shadow-md"
            >
              Launch My Closet &amp; Claim {totalStartingCredits} CR →
            </button>
          </div>

          {/* Right Column: Upload Clothes & Build Your Closet (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl border border-stone-200 p-6 md:p-8 shadow-xs space-y-5">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--fuchsia)] block">
                    Build Your Wardrobe
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[var(--deep)]">
                    Upload Clothes to Your Closet
                  </h2>
                </div>
                {uploadNotice && (
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-3 py-1 rounded-full">
                    {uploadNotice}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                {/* Photo Upload & Preview */}
                <div className="md:col-span-4 space-y-2">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 relative">
                    <img
                      src={itemImg}
                      alt="Uploaded garment preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <label className="block w-full text-center bg-stone-100 hover:bg-stone-200 text-[var(--deep)] text-[10px] font-bold uppercase tracking-wider py-2 rounded-xl cursor-pointer transition border border-stone-200">
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Garment Specs & Auto-Valuation */}
                <div className="md:col-span-8 space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                        Piece Name
                      </label>
                      <input
                        type="text"
                        value={itemName}
                        onChange={(e) => setItemName(e.target.value)}
                        placeholder="e.g. Oversized Wool Blazer"
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 outline-none focus:border-[var(--fuchsia)]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                        Brand
                      </label>
                      <input
                        type="text"
                        value={itemBrand}
                        onChange={(e) => setItemBrand(e.target.value)}
                        placeholder="e.g. Max Mara, COS"
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 outline-none focus:border-[var(--fuchsia)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                        Category
                      </label>
                      <select
                        value={itemCategory}
                        onChange={(e) => setItemCategory(e.target.value as FashionItem['category'])}
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 outline-none"
                      >
                        <option value="Women">Women</option>
                        <option value="Men">Men</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Children">Children</option>
                        <option value="Books">Books</option>
                        <option value="Household">Home</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                        Size
                      </label>
                      <input
                        type="text"
                        value={itemSize}
                        onChange={(e) => setItemSize(e.target.value)}
                        placeholder="M / IT 40"
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                        Condition
                      </label>
                      <select
                        value={itemCondition}
                        onChange={(e) => setItemCondition(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 outline-none"
                      >
                        <option value="Mint condition">Mint</option>
                        <option value="Like new">Like new</option>
                        <option value="Gently loved">Gently loved</option>
                        <option value="Vintage">Vintage</option>
                      </select>
                    </div>
                  </div>

                  {/* 35 / 45 / 10 Credit Estimator */}
                  <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-stone-200 space-y-2">
                    <div className="grid grid-cols-3 gap-2 text-[10px]">
                      <div>
                        <label className="block font-bold text-stone-500 mb-0.5">Retail € (35%)</label>
                        <input
                          type="number"
                          value={retailPrice}
                          onChange={(e) => setRetailPrice(Number(e.target.value))}
                          className="w-full bg-white border border-stone-200 rounded-lg p-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-stone-500 mb-0.5">Resale € (45%)</label>
                        <input
                          type="number"
                          value={resalePrice}
                          onChange={(e) => setResalePrice(Number(e.target.value))}
                          className="w-full bg-white border border-stone-200 rounded-lg p-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-stone-500 mb-0.5">Your Ask € (10%)</label>
                        <input
                          type="number"
                          value={askPrice}
                          onChange={(e) => setAskPrice(Number(e.target.value))}
                          className="w-full bg-white border border-stone-200 rounded-lg p-1.5 text-xs"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-1.5 border-t border-stone-200">
                      <span className="text-[11px] text-stone-500">Suggested Credit Value:</span>
                      <span className="font-serif text-lg font-bold text-[var(--fuchsia)]">
                        +{calculatedCredits} CR
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddGarment}
                    className="w-full bg-[var(--deep)] hover:bg-[var(--fuchsia)] text-white font-bold uppercase tracking-wider py-2.5 rounded-full text-xs transition"
                  >
                    + Add Piece to My Closet
                  </button>
                </div>
              </div>
            </div>

            {/* Staged Closet Preview */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-xl font-bold text-[var(--deep)]">
                  Your Closet Preview ({stagedItems.length} {stagedItems.length === 1 ? 'piece' : 'pieces'})
                </h3>
                <span className="text-xs font-bold text-[var(--fuchsia)]">
                  +{totalStagedCredits} CR from clothes
                </span>
              </div>

              {stagedItems.length === 0 ? (
                <p className="text-xs text-stone-400 text-center py-6 border border-dashed border-stone-200 rounded-2xl">
                  Add one or more pieces above to stock your closet, or join right away with your 20 free credits.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {stagedItems.map((piece) => (
                    <div
                      key={piece.id}
                      className="relative bg-[#FAF8F5] p-2.5 rounded-2xl border border-stone-200 space-y-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => handleRemoveStaged(piece.id)}
                        className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full bg-white/90 text-stone-500 hover:text-rose-600 text-xs font-bold flex items-center justify-center shadow-xs"
                        title="Remove piece"
                      >
                        ✕
                      </button>
                      <img
                        src={piece.img}
                        alt={piece.name}
                        className="w-full aspect-[3/4] object-cover rounded-xl bg-stone-100"
                      />
                      <span className="text-[10px] font-bold text-[var(--deep)] block truncate">
                        {piece.name}
                      </span>
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-stone-500">{piece.size}</span>
                        <span className="font-bold text-[var(--fuchsia)]">{piece.credits} CR</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </form>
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
