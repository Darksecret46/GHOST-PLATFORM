"use client"
import { Transaction } from '@/lib/types';

export default function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  return (
    <div className="mt-12 overflow-hidden border border-slate-200 rounded-[2.5rem] bg-white shadow-sm">
      <div className="p-8 border-b border-slate-100 bg-slate-50/50">
        <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Activity History</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] font-black tracking-widest">
            <tr>
              <th className="px-8 py-5">Timestamp</th>
              <th className="px-8 py-5">Description</th>
              <th className="px-8 py-5">Type</th>
              <th className="px-8 py-5 text-right">Coins</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-8 py-6 text-slate-400 whitespace-nowrap font-mono text-[10px] uppercase">
                  {new Date(tx.createdAt).toLocaleString('en-KE', { 
                    day: '2-digit', 
                    month: 'short', 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </td>
                <td className="px-8 py-6">
                  <div className="font-bold text-slate-700">{tx.description}</div>
                  {tx.kesAmount && <span className="text-[10px] text-green-600 font-black tracking-widest">KES {tx.kesAmount}</span>}
                </td>
                <td className="px-8 py-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${
                    tx.type === 'DEPOSIT' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {tx.type}
                  </span>
                </td>
                <td className={`px-8 py-6 text-right font-mono font-black text-lg ${
                  tx.type === 'DEPOSIT' ? 'text-green-600' : 'text-red-500'
                }`}>
                  {tx.type === 'DEPOSIT' ? `+${tx.amount}` : `-${tx.amount}`}
                </td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr>
                <td colSpan={4} className="px-8 py-20 text-center text-slate-300 font-black uppercase tracking-widest">
                  No activity logs detected in the mainframe.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
