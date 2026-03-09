"use client"
import { useState } from 'react';
import { Star } from 'lucide-react';
import { calculateCoins } from '@/lib/coin-engine';
import SuccessModal from './SuccessModal';
import { initiateStkPush } from "@/app/actions/mpesa-actions";

export default function MegaCoinShop({ userPhone }: { userPhone: string }) {
  const [loading, setLoading] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [awardedAmount, setAwardedAmount] = useState(0);

  const generateSteps = () => {
    const steps = [];
    for (let i = 35; i <= 500; i += 5) steps.push(i);
    return steps;
  };

  const handlePurchase = async (amt: number) => {
    if (!userPhone) return alert("Please set your phone number in profile first.");
    setLoading(amt);
    try {
      const res = await initiateStkPush(userPhone, amt);
      if (res.ResponseCode === "0") {
        const coins = calculateCoins(amt);
        setAwardedAmount(coins);
        setShowSuccess(true);
      } else {
        alert(`Error: ${res.ResponseDescription || "Transaction initialization failed"}`);
      }
    } catch {
      alert("Payment failed to initialize.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12 bg-white rounded-[4rem] border border-slate-100 shadow-2xl">
      <div className="text-center mb-16">
        <h2 className="text-6xl font-black text-slate-900 tracking-tighter italic uppercase">Refill Vault</h2>
        <p className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-xs mt-4">
          Select amount from 35/- to 500/-
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-10 gap-3">
        {generateSteps().map((amt) => {
          const coins = calculateCoins(amt);
          const isHighValue = amt >= 200;
          const isLoading = loading === amt;

          return (
            <button 
              key={amt} 
              disabled={loading !== null}
              onClick={() => handlePurchase(amt)}
              className={`relative p-4 rounded-2xl border-2 transition-all hover:scale-110 active:scale-90 group flex flex-col items-center disabled:opacity-50 disabled:hover:scale-100 ${
                isHighValue ? 'border-indigo-500 bg-indigo-50/30 shadow-indigo-100 shadow-lg' : 'border-slate-100 hover:border-slate-300'
              } ${isLoading ? 'animate-pulse border-indigo-600' : ''}`}
            >
              {isHighValue && (
                <div className="absolute -top-2 bg-indigo-600 text-white text-[7px] font-black px-1.5 py-0.5 rounded-full uppercase flex items-center gap-0.5">
                  <Star size={8} fill="white" /> +50 Bonus
                </div>
              )}
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">KES {amt}</span>
              <span className="text-xl font-black text-slate-900 group-hover:text-indigo-600 leading-none my-1">
                {isLoading ? '...' : coins}
              </span>
              <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Coins</span>
            </button>
          );
        })}
      </div>

      <SuccessModal 
        isOpen={showSuccess} 
        onClose={() => setShowSuccess(false)} 
        coinsAwarded={awardedAmount} 
      />
    </div>
  );
}
