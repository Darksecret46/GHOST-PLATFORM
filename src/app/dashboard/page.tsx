import { prisma } from "@/lib/prisma";
import BotManager from "@/components/BotManager";
import MegaCoinShop from "@/components/MegaShop";
import Leaderboard from "@/components/Leaderboard";
import { getLeaderboardData } from "@/lib/leaderboard";
import Link from "next/link";
import { Server as ServerIcon, Zap as ZapIcon, Plus as PlusIcon, Landmark, Globe } from "lucide-react";
import { Bot } from "@/lib/types";

export default async function DashboardPage() {
  const user = await prisma.user.findUnique({
    where: { email: 'test@example.com' },
    include: { 
      bots: true,
      transactions: { orderBy: { createdAt: 'desc' }, take: 5 }
    }
  });

  if (!user) return <div className="p-20 text-center text-red-500 font-mono tracking-widest uppercase">GHOST.SYSTEMS // UNAUTHORIZED_ACCESS</div>;

  const topUsers = await getLeaderboardData();

  return (
    <div className="space-y-12">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Platform Overview</h1>
             <div className="px-2 py-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                <Globe size={10} /> {user.country}
             </div>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Operational Status: Nominal // {user.username}
          </p>
        </div>
        <div className="flex gap-4 items-center">
            <div className="p-4 bg-[#0F0F11] border border-white/10 rounded-2xl flex flex-col items-center min-w-[140px] shadow-2xl">
               <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Compute Coins</span>
               <p className="text-2xl font-black text-indigo-500">{user.coins.toFixed(1)}</p>
            </div>
            <Link href="/dashboard/new" className="px-6 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 flex items-center gap-2">
              <PlusIcon size={14} /> New Instance
            </Link>
        </div>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard icon={<ServerIcon size={20} />} label="ACTIVE_CONTAINERS" value={user.bots.length.toString()} />
        <MetricCard icon={<ZapIcon size={20} className="text-yellow-400" />} label="AVAIL_CREDITS" value={user.coins.toFixed(0)} />
        <MetricCard icon={<Landmark size={20} className="text-green-400" />} label="BILLING_LAYER" value="M-PESA DIRECT" />
      </div>

      {/* MAIN CONTENT GRID: ACTIVE INSTANCES & LEADERBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex justify-between items-center mb-8">
               <h2 className="text-lg font-black text-white uppercase tracking-tighter flex items-center gap-3">
                 <span className="w-1 h-4 bg-indigo-500 rounded-full"></span>
                 Live Mainframe Nodes
               </h2>
               <Link href="/dashboard/instances" className="text-[10px] font-black text-slate-500 hover:text-indigo-400 transition-colors uppercase tracking-widest">View All Instances →</Link>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {user.bots.length === 0 ? (
                <div className="p-16 border-2 border-dashed border-white/5 rounded-3xl text-center">
                  <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">No active deployments detected.</p>
                </div>
              ) : (
                user.bots.map((bot: Bot) => (
                  <BotManager key={bot.id} bot={bot} />
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-8">
           <Leaderboard topUsers={topUsers} />
        </div>
      </div>

      {/* RECHARGE SECTION */}
      <div className="bg-indigo-600/5 border border-indigo-500/20 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
            <Landmark size={120} />
         </div>
         <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Direct Recharge Terminal</h2>
            <p className="text-slate-400 text-sm font-medium mb-10 leading-relaxed">
               GHOST.HOSTING uses a direct M-Pesa settlement layer. No cards, no subscriptions. 
               Purchase compute coins instantly via STK push. Regional pricing enabled for <span className="text-indigo-400 font-bold">{user.country}</span>.
            </p>
            <MegaCoinShop userPhone={user.phoneNumber || ""} />
         </div>
      </div>
    </div>
  );
}


function MetricCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="p-6 rounded-2xl bg-[#0F0F11] border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-white/5 rounded-lg text-slate-400 group-hover:text-indigo-400 transition-colors">{icon}</div>
        <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{label}</span>
      </div>
      <div className="text-3xl font-black text-white tracking-tight">{value}</div>
    </div>
  );
}
