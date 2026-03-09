"use client"
import { useState } from 'react';
import { Zap, Star } from 'lucide-react';
import { initiateStkPush } from "@/app/actions/mpesa-actions";
import SuccessModal from './SuccessModal';

const ALL_PACKAGES = [
  { kes: 35,  coins: 50,   label: "Starter",    desc: "1 Bot Launch" },
  { kes: 40,  coins: 70,   label: "Budget",     desc: "Basic Testing" },
  { kes: 50,  coins: 90,   label: "Standard",   desc: "Extended Dev" },
  { kes: 60,  coins: 120,  label: "Value",      desc: "Daily Use", popular: true },
  { kes: 80,  coins: 160,  label: "Daily",      desc: "Multiple Bots" },
  { kes: 100, coins: 200,  label: "Developer",  desc: "Pro Level" },
  { kes: 110, coins: 220,  label: "Elite",      desc: "Best Cycle Value" },
  { kes: 150, coins: 310,  label: "Creator",    desc: "Small Teams" }, 
  { kes: 200, coins: 410,  label: "Team",       desc: "High Activity" }, 
  { kes: 300, coins: 620,  label: "Studio",     desc: "Agency Grade" }, 
  { kes: 500, coins: 1000, label: "Enterprise", desc: "Whale Pack" },   
];

interface CoinShopProps {
  userId?: string;
  userPhone: string;
  isNewUser?: boolean;
}

export default function CoinShop({ userPhone, isNewUser }: CoinShopProps) {
  const [loading, setLoading] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastAwarded, setLastAwarded] = useState(0);

  const handlePurchase = async (amount: number) => {
    if (!userPhone) return alert("Please set your phone number in profile first.");
    setLoading(amount);
    try {
      const res = await initiateStkPush(userPhone, amount);
      if (res.ResponseCode === "0") {
        const pkg = ALL_PACKAGES.find(p => p.kes === amount);
        setLastAwarded(pkg ? pkg.coins : 0);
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
    <div className="max-w-7xl mx-auto space-y-10">
      
      {/* Dynamic Header */}
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">
          Choose Your Fuel
        </h2>
        <p className="text-slate-500 font-medium italic uppercase tracking-widest text-[10px]">Select a budget to power your bot instances instantly.</p>
      </div>

      {/* Grid Layout (Responsive 1 to 4 columns) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {ALL_PACKAGES.map((pkg) => (
          <div key={pkg.kes} className={`relative p-8 rounded-[2.5rem] border-2 transition-all duration-300 bg-[#0F0F11] group hover:-translate-y-2 ${
            pkg.popular ? 'border-indigo-600 shadow-2xl shadow-indigo-900/20 ring-4 ring-indigo-500/10' : 'border-white/5 hover:border-white/10'
          }`}>
            
            {/* New User Badge */}
            {isNewUser && (
              <div className="absolute top-4 right-6 flex items-center gap-1 text-indigo-400 font-black text-[9px] bg-indigo-500/10 border border-indigo-500/20 px-2 py-1 rounded-full uppercase tracking-widest animate-bounce">
                <Star size={10} fill="currentColor" /> +10 BONUS
              </div>
            )}

            {/* Content */}
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{pkg.label}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-4xl font-black text-white group-hover:text-indigo-500 transition-colors tracking-tighter">
                    {pkg.coins}
                  </h3>
                  <span className="text-xs font-black text-slate-600 uppercase tracking-widest">Coins</span>
                </div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">{pkg.desc}</p>
              </div>

              <div className="h-px bg-white/5 w-full" />

              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic">SETTLEMENT</span>
                <span className="text-xl font-black text-white underline decoration-indigo-500 decoration-4 underline-offset-4">
                  KES {pkg.kes}
                </span>
              </div>

              <button 
                onClick={() => handlePurchase(pkg.kes)}
                disabled={loading !== null}
                className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                  pkg.popular ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500' : 'bg-white text-black hover:bg-indigo-500 hover:text-white'
                } disabled:opacity-20`}
              >
                {loading === pkg.kes ? (
                  <span className="animate-pulse">Decrypting...</span>
                ) : (
                  <>
                    <Zap size={14} fill="currentColor" /> 
                    {pkg.kes >= 300 ? 'Whale Entry' : 'Purchase Coins'}
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <SuccessModal 
        isOpen={showSuccess} 
        onClose={() => setShowSuccess(false)} 
        coinsAwarded={lastAwarded} 
      />
    </div>
  );
}
