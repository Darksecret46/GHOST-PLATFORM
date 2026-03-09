import { prisma } from "@/lib/prisma";
import TransactionTable from "@/components/TransactionTable";
import { Terminal, Search, Filter } from "lucide-react";

export default async function GlobalLogsPage() {
  const user = await prisma.user.findUnique({
    where: { email: 'test@example.com' },
    include: { 
      transactions: { orderBy: { createdAt: 'desc' } }
    }
  });

  if (!user) return <div>User not found</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">System Logs</h1>
          <p className="text-slate-500 text-sm">Real-time audit trail of all mainframe activity.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
           <div className="relative flex-1 md:w-64">
             <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
             <input type="text" placeholder="Search events..." className="w-full bg-[#0F0F11] border border-white/5 rounded-lg pl-9 pr-4 py-2 text-xs text-white outline-none focus:border-indigo-500" />
           </div>
           <button className="p-2 bg-[#0F0F11] border border-white/5 rounded-lg text-slate-400 hover:text-white transition-all">
             <Filter size={16} />
           </button>
        </div>
      </div>

      <div className="bg-[#0F0F11] border border-white/5 rounded-xl p-1">
        <div className="px-6 py-4 border-b border-white/5 flex items-center gap-2">
          <Terminal size={16} className="text-indigo-400" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mainframe_Event_Stream</span>
        </div>
        <TransactionTable transactions={user.transactions} />
      </div>
    </div>
  );
}
