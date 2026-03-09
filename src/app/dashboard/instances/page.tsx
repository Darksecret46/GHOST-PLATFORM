import { prisma } from "@/lib/prisma";
import BotManager from "@/components/BotManager";
import { Server, Plus } from "lucide-react";
import Link from "next/link";
import { Bot } from "@/lib/types";

export default async function InstancesPage() {
  const user = await prisma.user.findUnique({
    where: { email: 'test@example.com' },
    include: { bots: true }
  });

  if (!user) return <div>User not found</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Your Instances</h1>
          <p className="text-slate-500 text-sm">All deployed bot containers.</p>
        </div>
        <Link href="/dashboard/new" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
          <Plus size={16} /> New Instance
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {user.bots.length === 0 ? (
          <div className="p-20 border border-dashed border-white/10 rounded-xl bg-white/[0.02] text-center">
            <Server size={48} className="mx-auto text-slate-700 mb-4" />
            <h3 className="text-white font-medium mb-2">Zero instances deployed</h3>
            <p className="text-slate-500 text-sm max-w-xs mx-auto mb-8">Ready to start? Provision your first container in less than 60 seconds.</p>
            <Link href="/dashboard/new" className="px-6 py-3 bg-white text-black rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-slate-200 transition">
              Deploy Now
            </Link>
          </div>
        ) : (
          user.bots.map((bot: Bot) => (
            <BotManager key={bot.id} bot={bot} />
          ))
        )}
      </div>
    </div>
  );
}
