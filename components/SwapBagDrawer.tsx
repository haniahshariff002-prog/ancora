'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';

export default function SwapBagDrawer() {
  const {
    bag,
    isBagOpen,
    setIsBagOpen,
    removeFromBag,
    clearBag,
    currentUser,
    checkoutSwap,
    signUp,
    addNewItem,
    setIsAuthModalOpen,
    users
  } = useApp();

  const [address, setAddress] = useState(currentUser?.location ? `${currentUser.location} - Hub Drop` : 'Via Brera 14, Milan');
  const [feedback, setFeedback] = useState<{ message: string; isError: boolean } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // In-checkout sign up form state
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpLocation, setSignUpLocation] = useState('Brera, Milan');

  // In-checkout item upload state (for direct clothes exchange)
  const [showItemUpload, setShowItemUpload] = useState(false);
  const [itemName, setItemName] = useState('');
  const [itemCategory, setItemCategory] = useState<'Women' | 'Men' | 'Accessories'>('Women');
  const [itemBrand, setItemBrand] = useState('');
  const [itemSize, setItemSize] = useState('M');
  const [retailPrice, setRetailPrice] = useState<number>(180);
  const [resalePrice, setResalePrice] = useState<number>(90);
  const [askPrice, setAskPrice] = useState<number>(75);
  const [itemImg, setItemImg] = useState('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80');

  if (!isBagOpen) return null;

  // Valuation algorithm: 35% Retail + 45% Resale + 10% Ask
  const calculatedCredits = Math.max(
    10,
    Math.round(retailPrice * 0.35 + resalePrice * 0.45 + askPrice * 0.1)
  );

  const totalCredits = bag.reduce((sum, item) => sum + item.credits, 0);
  const userCredits = currentUser?.credits || 0;
  const hasEnoughCredits = currentUser ? userCredits >= totalCredits : false;
  const remainingCredits = userCredits - totalCredits;

  const handleQuickSignUpAndExchange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpName.trim() || !signUpEmail.trim()) {
      setFeedback({ message: 'Please enter your name and email to create an exchange account.', isError: true });
      return;
    }

    const createdUser = signUp({
      name: signUpName.trim(),
      email: signUpEmail.trim(),
      location: signUpLocation,
      initialItem: showItemUpload && itemName.trim()
        ? {
            name: itemName.trim(),
            category: itemCategory,
            brand: itemBrand || 'Milan Wardrobe',
            size: itemSize,
            credits: calculatedCredits,
            img: itemImg
          }
        : undefined
    });

    setFeedback({
      message: `Account created for ${createdUser.name}! Initial credits: ${createdUser.credits} CR. Processing your exchange...`,
      isError: false
    });

    // Auto-proceed to checkout if credits suffice
    setTimeout(() => {
      if (createdUser.credits >= totalCredits) {
        const res = checkoutSwap(address || createdUser.location);
        if (res.success) {
          setFeedback({ message: res.message, isError: false });
          setTimeout(() => {
            setIsBagOpen(false);
            setFeedback(null);
          }, 2400);
        }
      }
    }, 600);
  };

  const handleExistingCheckout = () => {
    setIsSubmitting(true);
    setFeedback(null);

    setTimeout(() => {
      const res = checkoutSwap(address);
      if (res.success) {
        setFeedback({ message: res.message, isError: false });
        setTimeout(() => {
          setIsBagOpen(false);
          setFeedback(null);
        }, 2200);
      } else {
        setFeedback({ message: res.message, isError: true });
      }
      setIsSubmitting(false);
    }, 400);
  };

  const handleInDrawerUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim()) return;

    addNewItem({
      name: itemName.trim(),
      category: itemCategory,
      subCategory: 'Curated Exchange',
      description: `Added by ${currentUser?.name || 'Swapper'} directly in exchange bag.`,
      credits: calculatedCredits,
      size: itemSize,
      brand: itemBrand || 'Milan Wardrobe',
      condition: 'Like new',
      img: itemImg,
      originalPrice: retailPrice,
      resaleValue: resalePrice
    });

    setShowItemUpload(false);
    setFeedback({
      message: `Piece listed successfully! You earned +${calculatedCredits + 10} CR.`,
      isError: false
    });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleImageFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setItemImg(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
      onClick={() => setIsBagOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-[#FAF8F5] text-[var(--deep)] h-full shadow-2xl flex flex-col justify-between p-6 overflow-hidden border-l border-stone-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div>
          <div className="flex justify-between items-center pb-4 border-b border-stone-200">
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-2xl font-bold text-[var(--deep)]">
                Swap Bag &amp; Exchange
              </h2>
              <span className="bg-[var(--fuchsia)] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {bag.length} {bag.length === 1 ? 'piece' : 'pieces'}
              </span>
            </div>

            <button
              onClick={() => setIsBagOpen(false)}
              className="text-stone-400 hover:text-[var(--deep)] font-bold text-lg w-8 h-8 rounded-full flex items-center justify-center transition"
            >
              ✕
            </button>
          </div>

          {/* Active Member Capsule or Guest Warning */}
          {currentUser ? (
            <div className="bg-white rounded-xl p-3 my-3 border border-stone-200 flex justify-between items-center text-xs shadow-xs">
              <div className="flex items-center gap-2.5">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full object-cover border border-[var(--fuchsia)]"
                />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-stone-500 block">
                    Active Swapper
                  </span>
                  <span className="font-bold text-[var(--deep)]">{currentUser.name}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase tracking-wider text-stone-500 block">
                  Your Balance
                </span>
                <span className="font-bold text-[var(--fuchsia)] text-sm">
                  {currentUser.credits} CR
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-[#E3EDDF]/70 border border-[#c8d5c4] rounded-xl p-3 my-3 text-xs flex justify-between items-center">
              <div>
                <span className="font-bold text-[var(--deep)] block">Visiting as Guest</span>
                <span className="text-[11px] text-stone-600">Sign up below to claim your swap pieces!</span>
              </div>
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="text-[10px] uppercase font-bold tracking-wider text-[var(--fuchsia)] underline hover:text-[var(--deep)]"
              >
                Or Pick Persona →
              </button>
            </div>
          )}
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`p-3.5 rounded-xl text-xs font-medium my-2 ${
              feedback.isError
                ? 'bg-rose-100 text-rose-800 border border-rose-200'
                : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
            }`}
          >
            <p>{feedback.message}</p>
            {!feedback.isError && (
              <Link
                href="/inbox"
                onClick={() => setIsBagOpen(false)}
                className="mt-2.5 inline-flex items-center gap-1.5 bg-[var(--deep)] text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full hover:bg-[var(--fuchsia)] transition shadow-xs"
              >
                📬 Open Inbox &amp; Track Order Stepper →
              </Link>
            )}
          </div>
        )}

        {/* Bag Items List */}
        <div className="flex-1 overflow-y-auto py-2 space-y-3 pr-1">
          {bag.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-stone-500">
              <div className="w-16 h-16 rounded-full bg-[#F5E9E9] flex items-center justify-center text-2xl mb-3 border border-stone-200">
                👜
              </div>
              <h3 className="font-serif text-xl font-bold text-[var(--deep)] mb-1">
                Your swap bag is empty.
              </h3>
              <p className="text-xs leading-relaxed max-w-[260px] mb-4">
                Explore Milan&apos;s circular wardrobe edit and select pieces to swap using credits.
              </p>
              <button
                onClick={() => setIsBagOpen(false)}
                className="bg-[var(--deep)] text-white text-[11px] font-bold tracking-widest uppercase px-5 py-2.5 rounded-full hover:bg-[var(--fuchsia)] transition"
              >
                Browse Curated Rack
              </button>
            </div>
          ) : (
            bag.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 bg-white p-3 rounded-xl border border-stone-200 items-center shadow-xs"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-16 h-20 object-cover rounded-lg bg-stone-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-[var(--fuchsia)] block">
                    {item.brand}
                  </span>
                  <h4 className="text-xs font-bold text-[var(--deep)] truncate">
                    {item.name}
                  </h4>
                  <p className="text-[10px] text-stone-500">
                    Size: {item.size} · Lender: {item.lenderName.split(' ')[0]} ({item.lenderLocation})
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-bold text-xs text-[var(--deep)]">
                      {item.credits} CR
                    </span>
                    <span className="text-[10px] text-stone-400">
                      (Resale val: €{item.resaleValue || Math.round(item.credits * 1.6)})
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeFromBag(item.id)}
                  className="text-xs text-stone-400 hover:text-rose-600 p-2"
                  title="Remove from bag"
                >
                  ✕
                </button>
              </div>
            ))
          )}

          {/* ================= IN-CHECKOUT SIGN UP BAR ================= */}
          {bag.length > 0 && !currentUser && (
            <div className="bg-white rounded-2xl p-4 border-2 border-[var(--deep)] shadow-md mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-bold tracking-[0.16em] text-[var(--fuchsia)]">
                  Step 1: Join Ancora to Swap
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded-full">
                  +60 Welcome CR
                </span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[var(--deep)] mb-1">
                Create Your Milan Swapper Identity
              </h3>
              <p className="text-[11px] text-stone-600 mb-3">
                No credit card required. Exchange directly with verified Milanese closets.
              </p>

              <form onSubmit={handleQuickSignUpAndExchange} className="space-y-2.5 text-xs">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={signUpName}
                    onChange={(e) => setSignUpName(e.target.value)}
                    placeholder="e.g. Camilla Rossi"
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      placeholder="camilla@email.it"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                      Neighborhood
                    </label>
                    <select
                      value={signUpLocation}
                      onChange={(e) => setSignUpLocation(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)]"
                    >
                      <option value="Brera, Milan">Brera, Milan</option>
                      <option value="Navigli, Milan">Navigli, Milan</option>
                      <option value="Porta Nuova, Milan">Porta Nuova, Milan</option>
                      <option value="Isola, Milan">Isola, Milan</option>
                      <option value="Porta Romana, Milan">Porta Romana, Milan</option>
                      <option value="CityLife, Milan">CityLife, Milan</option>
                    </select>
                  </div>
                </div>

                {/* Option to Add Their Own Clothes Right at Sign Up */}
                <div className="pt-2 border-t border-stone-200 mt-2">
                  <button
                    type="button"
                    onClick={() => setShowItemUpload(!showItemUpload)}
                    className="text-xs font-bold text-[var(--fuchsia)] hover:underline flex items-center justify-between w-full text-left"
                  >
                    <span>{showItemUpload ? '▼ Adding a garment for instant credits:' : '+ Add your clothes to exchange now (Boost Credits)?'}</span>
                    <span className="text-[10px] uppercase bg-[#E3EDDF] text-[var(--deep)] px-2 py-0.5 rounded-full">
                      {showItemUpload ? 'Active' : '+35-60 CR'}
                    </span>
                  </button>

                  {showItemUpload && (
                    <div className="mt-3 p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-500 mb-0.5">
                          Piece Name &amp; Brand
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="e.g. Linen Trench Coat"
                            value={itemName}
                            onChange={(e) => setItemName(e.target.value)}
                            className="bg-white border border-stone-200 rounded p-1.5 text-xs outline-none"
                          />
                          <input
                            type="text"
                            placeholder="e.g. Max Mara"
                            value={itemBrand}
                            onChange={(e) => setItemBrand(e.target.value)}
                            className="bg-white border border-stone-200 rounded p-1.5 text-xs outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                        <div>
                          <label className="block text-stone-500 font-bold mb-0.5">Retail €</label>
                          <input
                            type="number"
                            value={retailPrice}
                            onChange={(e) => setRetailPrice(Number(e.target.value))}
                            className="w-full bg-white border border-stone-200 rounded p-1 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-stone-500 font-bold mb-0.5">Resale €</label>
                          <input
                            type="number"
                            value={resalePrice}
                            onChange={(e) => setResalePrice(Number(e.target.value))}
                            className="w-full bg-white border border-stone-200 rounded p-1 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-stone-500 font-bold mb-0.5">Your Ask €</label>
                          <input
                            type="number"
                            value={askPrice}
                            onChange={(e) => setAskPrice(Number(e.target.value))}
                            className="w-full bg-white border border-stone-200 rounded p-1 text-xs"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1 border-t border-stone-200">
                        <span className="text-[10px] text-stone-500">Fair Credit Valuation:</span>
                        <strong className="text-[var(--fuchsia)] font-bold text-sm">
                          +{calculatedCredits} CR
                        </strong>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[var(--deep)] hover:bg-[var(--fuchsia)] text-white font-bold uppercase tracking-wider py-3 rounded-full text-xs transition shadow-md mt-2"
                >
                  Sign Up &amp; Complete Swap ({totalCredits} CR)
                </button>
              </form>
            </div>
          )}

          {/* If user is logged in but wants to add clothes to earn more credits */}
          {bag.length > 0 && currentUser && (
            <div className="pt-2">
              {!showItemUpload ? (
                <button
                  onClick={() => setShowItemUpload(true)}
                  className="w-full py-2.5 px-3 bg-white hover:bg-stone-50 border border-dashed border-stone-300 rounded-xl text-xs font-bold text-[var(--fuchsia)] flex items-center justify-center gap-1.5 transition"
                >
                  <span>+</span> Add your clothes to earn credits directly
                </button>
              ) : (
                <form onSubmit={handleInDrawerUpload} className="bg-white p-3.5 rounded-xl border border-stone-200 space-y-2.5 text-xs shadow-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[10px] uppercase tracking-wider text-[var(--deep)]">
                      Upload Your Piece to Exchange
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowItemUpload(false)}
                      className="text-stone-400 hover:text-stone-600 text-xs"
                    >
                      ✕ Cancel
                    </button>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-500 mb-0.5">
                      Piece Photo
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileSelect}
                      className="w-full text-xs text-stone-500 file:mr-2 file:py-1 file:px-2.5 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-[var(--fuchsia)] file:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Piece name (e.g. Silk Shirt)"
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      className="bg-stone-50 border border-stone-200 rounded p-1.5 text-xs outline-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Brand (e.g. Prada Archive)"
                      value={itemBrand}
                      onChange={(e) => setItemBrand(e.target.value)}
                      className="bg-stone-50 border border-stone-200 rounded p-1.5 text-xs outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[10px]">
                    <div>
                      <label className="block text-stone-500 font-bold mb-0.5">Retail €</label>
                      <input
                        type="number"
                        value={retailPrice}
                        onChange={(e) => setRetailPrice(Number(e.target.value))}
                        className="w-full bg-stone-50 border border-stone-200 rounded p-1 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-500 font-bold mb-0.5">Resale €</label>
                      <input
                        type="number"
                        value={resalePrice}
                        onChange={(e) => setResalePrice(Number(e.target.value))}
                        className="w-full bg-stone-50 border border-stone-200 rounded p-1 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-500 font-bold mb-0.5">Your Ask €</label>
                      <input
                        type="number"
                        value={askPrice}
                        onChange={(e) => setAskPrice(Number(e.target.value))}
                        className="w-full bg-stone-50 border border-stone-200 rounded p-1 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-1 border-t border-stone-200">
                    <span className="text-xs text-stone-600">Calculated Value: <strong>{calculatedCredits} CR</strong> (+10 CR Bonus)</span>
                    <button
                      type="submit"
                      className="bg-[var(--deep)] hover:bg-[var(--fuchsia)] text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full transition"
                    >
                      Publish &amp; Claim Credits
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Footer Checkout Actions (when user is logged in) */}
        {bag.length > 0 && currentUser && (
          <div className="pt-4 border-t border-stone-200 space-y-3">
            {/* Delivery destination */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block mb-1">
                Milan Handoff Hub / InPost Locker
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter locker location or Milan street address..."
                className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs text-[var(--deep)] outline-none focus:border-[var(--fuchsia)]"
              />
            </div>

            {/* Price Breakdown */}
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Total Swap Value:</span>
                <span className="font-bold">{totalCredits} credits</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Zero-Emission Courier / Locker:</span>
                <span className="text-emerald-700 font-bold">€0 (Free Beta Exchange)</span>
              </div>
              <div className="flex justify-between font-bold text-[var(--deep)] pt-1 border-t border-stone-200">
                <span>Remaining Balance:</span>
                <span className={remainingCredits < 0 ? 'text-rose-600' : 'text-emerald-700'}>
                  {remainingCredits} credits
                </span>
              </div>
            </div>

            {/* Warning if insufficient credits */}
            {!hasEnoughCredits && (
              <div className="bg-rose-50 border border-rose-200 rounded-lg p-2.5 text-[11px] text-rose-700">
                You need <strong>{Math.abs(remainingCredits)} more credits</strong> to claim this swap.
                <button
                  onClick={() => setShowItemUpload(true)}
                  className="block mt-1 underline font-bold"
                >
                  List a piece now to earn instant credits →
                </button>
              </div>
            )}

            {/* Checkout / Claim Button */}
            <button
              onClick={handleExistingCheckout}
              disabled={isSubmitting || !hasEnoughCredits}
              className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition shadow-md ${
                hasEnoughCredits
                  ? 'bg-[var(--fuchsia)] hover:bg-[var(--deep)] text-white'
                  : 'bg-stone-300 text-stone-500 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? 'Confirming Swap...' : `Confirm Swap (${totalCredits} CR)`}
            </button>

            <button
              onClick={clearBag}
              className="w-full text-center text-[10px] uppercase tracking-wider text-stone-400 hover:text-[var(--fuchsia)]"
            >
              Clear Bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
