import { Trophy, Bot } from 'lucide-react';
import { LeaderboardEntry } from '@/lib/types';

export default function Leaderboard({ topUsers }: { topUsers: LeaderboardEntry[] }) {
  return (
    <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="text-yellow-500" size={20} />
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Top Deployers</h2>
      </div>
      <div className="space-y-3">
        {topUsers.map((user, i) => (
          <div key={user.id} className={`flex items-center justify-between p-4 rounded-2xl ${i === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-50'}`}>
            <div className="flex items-center gap-3">
              <span className="font-black opacity-50">{i + 1}</span>
              <span className="font-bold">@{user.displayName}</span>
            </div>
            <div className="flex items-center gap-2 font-black">
              <Bot size={14} /> {user.activeBots}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
