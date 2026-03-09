import { prisma } from "@/lib/prisma";
import CoinShop from "@/components/CoinShop";
import TransactionTable from "@/components/TransactionTable";
import { CreditCard, Zap } from "lucide-react";

export default async function BillingPage() {
  const user = await prisma.user.findUnique({
    where: { email: 'test@example.com' },
    include: { 
      transactions: { orderBy: { createdAt: 'desc' } }
    }
  });

  if (!user) return <div>User not found</div>;

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Billing & Usage</h1>
        <p className="text-slate-500 text-sm">Manage your compute credits and view invoices.</p>
      </div>

      {/* BALANCE CARD */}
      <div className="p-8 rounded-2xl bg-indigo-600 shadow-2xl shadow-indigo-900/40 text-white flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <Zap size={120} className="fill-white" />
        </div>
        <div className="relative z-10 text-center md:text-left">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Current Balance</span>
          <div className="text-5xl font-black mt-1">{user.coins} <span className="text-xl font-medium opacity-60">Coins</span></div>
          <p className="text-sm mt-4 text-indigo-100 max-w-sm">Coins are consumed at a rate of 10 units per deployment start. Top up to ensure uninterrupted service.</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl relative z-10 min-w-[200px] text-center">
           <div className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">Estimated Runtime</div>
           <div className="text-2xl font-bold">~ {Math.floor(user.coins / 10)} Deploys</div>
        </div>
      </div>

      {/* COIN SHOP */}
      <div>
        <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2 uppercase tracking-wider text-xs">
          <CreditCard size={16} className="text-indigo-400" /> Recharge Terminal
        </h2>
        <CoinShop userPhone={user.phoneNumber || ""} />
      </div>

      {/* HISTORY */}
      <div>
        <h2 className="text-lg font-bold text-white mb-6 uppercase tracking-wider text-xs">Transaction History</h2>
        <TransactionTable transactions={user.transactions} />
      </div>
    </div>
  );
}
