"use client"
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toggleBot } from "@/app/actions/bot-actions";
import { Power, RefreshCw, ExternalLink, Cpu, Globe } from 'lucide-react';
import { Bot } from '@/lib/types';

export default function BotManager({ bot }: { bot: Bot }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const isRunning = bot.status === "RUNNING";

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    startTransition(async () => {
      const res = await toggleBot(bot.id, isRunning ? 'STOP' : 'START');
      if (!res.success) alert(res.error);
    });
  };

  return (
    <div 
      onClick={() => router.push(`/dashboard/apps/${bot.id}`)}
      className="bg-[#0F0F11] border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all shadow-lg shadow-black/50 cursor-pointer group"
    >
      <div className="p-5 border-b border-white/5 bg-[#18181B]/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-2.5 h-2.5 rounded-full ${isRunning ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)] animate-pulse' : 'bg-red-500'}`}></div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
              {bot.name}
              <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500" />
            </h3>
            <p className="text-[10px] font-mono text-slate-500 uppercase">
              {isRunning ? `ID: ${bot.containerId?.slice(0,8)}` : 'HALTED'}
            </p>
          </div>
        </div>

        <button 
          disabled={isPending}
          onClick={handleToggle}
          className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-[0.15em] transition-all flex items-center gap-2 border ${
            isRunning 
            ? 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20' 
            : 'bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20'
          }`}
        >
          {isPending ? <RefreshCw size={12} className="animate-spin" /> : <Power size={12} />}
          {isRunning ? 'Stop' : 'Start'}
        </button>
      </div>

      <div className="px-6 py-5 flex justify-between items-center text-xs">
         <div className="flex gap-8">
            <div className="flex flex-col gap-1">
               <span className="text-slate-600 text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5"><Cpu size={10} /> Compute</span>
               <span className="text-slate-300 font-mono">512MB RAM</span>
            </div>
            <div className="flex flex-col gap-1">
               <span className="text-slate-600 text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5"><Globe size={10} /> Region</span>
               <span className="text-slate-300">Nairobi</span>
            </div>
         </div>
         <div className="flex flex-col items-end gap-1">
            <span className="text-slate-600 text-[9px] font-black uppercase tracking-widest">Pricing</span>
            <span className="text-indigo-400 font-bold">5 Coins/24h</span>
         </div>
      </div>
    </div>
  );
}
