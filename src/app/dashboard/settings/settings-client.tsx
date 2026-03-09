"use client"
import { useState, useTransition } from 'react';
import { User as UserIcon, Github, Bell, Trash2, Key, CreditCard, CheckCircle2 } from "lucide-react";
import { connectGithub, disconnectGithub } from "@/app/actions/auth-actions";
import { User, Transaction } from "@/lib/types";

export default function SettingsClient({ user }: { user: User }) {
  const [isPending, startTransition] = useTransition();
  const [isGithubConnected, setIsGithubConnected] = useState(user.isGithubConnected);

  const handleGithubToggle = () => {
    startTransition(async () => {
      const action = isGithubConnected ? disconnectGithub : connectGithub;
      const res = await action();
      if (res.success) {
        setIsGithubConnected(!isGithubConnected);
      } else {
        alert(res.error || "Action failed");
      }
    });
  };

  return (
    <div className="max-w-5xl space-y-12 pb-20">
      <div className="flex items-end justify-between border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">System Configuration</h1>
          <p className="text-slate-500 text-sm font-medium">Manage user profile, security protocols, and integration nodes.</p>
        </div>
        <div className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded text-[10px] font-black text-indigo-400 uppercase tracking-widest">
            ID: {user.id.slice(0, 8)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* LEFT COLUMN: NAVIGATION */}
        <div className="space-y-2 hidden lg:block">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest px-4 mb-2">Account</h3>
            <button className="w-full text-left px-4 py-2 bg-white/5 text-white rounded-lg text-sm font-bold border-l-2 border-indigo-500">Profile</button>
            <button className="w-full text-left px-4 py-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-colors border-l-2 border-transparent">Security</button>
            <button className="w-full text-left px-4 py-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-colors border-l-2 border-transparent">Notifications</button>
            
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest px-4 mt-8 mb-2">Workspace</h3>
            <button className="w-full text-left px-4 py-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-colors border-l-2 border-transparent">Team Members</button>
            <button className="w-full text-left px-4 py-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-colors border-l-2 border-transparent">API Keys</button>
            <button className="w-full text-left px-4 py-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-colors border-l-2 border-transparent">Billing</button>
        </div>

        {/* RIGHT COLUMN: CONTENT */}
        <div className="lg:col-span-2 space-y-10">
            
            {/* PROFILE SECTION */}
            <section className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-500/10 rounded-lg"><UserIcon size={20} className="text-indigo-400" /></div>
                    <h2 className="text-lg font-black text-white uppercase tracking-tight">Profile Identity</h2>
                </div>
                
                <div className="bg-[#0F0F11] border border-white/5 rounded-2xl p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Display Name</label>
                            <input type="text" defaultValue={user.name || ''} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500 outline-none transition-colors" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Email Address</label>
                            <input type="email" defaultValue={user.email} disabled className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-slate-500 cursor-not-allowed" />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">M-Pesa Number</label>
                            <div className="flex">
                                <span className="bg-white/5 border border-white/5 border-r-0 rounded-l-xl px-4 py-3 text-sm text-slate-400 font-mono">KES</span>
                                <input type="text" defaultValue={user.phoneNumber || ''} placeholder="2547XXXXXXXX" className="w-full bg-black border border-white/10 rounded-r-xl px-4 py-3 text-sm text-white focus:border-indigo-500 outline-none transition-colors font-mono" />
                            </div>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-white/5 flex justify-end">
                        <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-500/20">Save Profile</button>
                    </div>
                </div>
            </section>

            {/* CONNECTED ACCOUNTS SECTION */}
            <section className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-500/10 rounded-lg"><Github size={20} className="text-indigo-400" /></div>
                    <h2 className="text-lg font-black text-white uppercase tracking-tight">Connected Accounts</h2>
                </div>

                <div className="bg-[#0F0F11] border border-white/5 rounded-2xl p-8">
                    <div className="flex items-center justify-between p-6 bg-black border border-white/5 rounded-2xl">
                        <div className="flex items-center gap-5">
                            <div className="p-3 bg-white/5 rounded-xl">
                                <Github size={28} className="text-white" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-white">GitHub</h3>
                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">
                                    {isGithubConnected ? `Connected as @${user.githubUsername || 'ghost_dev'}` : 'Not Connected'}
                                </p>
                            </div>
                        </div>
                        <button 
                            onClick={handleGithubToggle}
                            disabled={isPending}
                            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                                isGithubConnected 
                                ? 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20' 
                                : 'bg-white text-black hover:bg-slate-200 shadow-xl'
                            } disabled:opacity-50`}
                        >
                            {isPending ? 'Processing...' : (isGithubConnected ? 'Disconnect' : 'Connect')}
                        </button>
                    </div>
                    {isGithubConnected && (
                        <div className="mt-4 p-4 bg-green-500/5 border border-green-500/10 rounded-xl flex items-center gap-3 text-green-400 text-[10px] font-black uppercase tracking-widest">
                            <CheckCircle2 size={14} /> Automatic deployments enabled via GitHub Webhooks.
                        </div>
                    )}
                </div>
            </section>

            {/* NOTIFICATIONS SECTION */}
            <section className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-500/10 rounded-lg"><Bell size={20} className="text-indigo-400" /></div>
                    <h2 className="text-lg font-black text-white uppercase tracking-tight">Alert Protocols</h2>
                </div>

                <div className="bg-[#0F0F11] border border-white/5 rounded-2xl overflow-hidden divide-y divide-white/5">
                    <NotificationToggle title="Deployment Status" desc="Get notified when your bots start, stop, or crash." active={true} />
                    <NotificationToggle title="Billing Alerts" desc="Receive alerts when your coin balance is low." active={true} />
                    <NotificationToggle title="Marketing & Updates" desc="New features and platform announcements." active={false} />
                </div>
            </section>

            {/* API ACCESS SECTION */}
            <section className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-500/10 rounded-lg"><Key size={20} className="text-indigo-400" /></div>
                    <h2 className="text-lg font-black text-white uppercase tracking-tight">API Access Keys</h2>
                </div>

                <div className="bg-[#0F0F11] border border-white/5 rounded-2xl p-8">
                    <p className="text-sm text-slate-400 mb-6">Manage API keys to access the Ghost Platform programmatically.</p>
                    
                    <div className="bg-black border border-white/10 rounded-xl p-4 flex items-center justify-between mb-4">
                        <div className="font-mono text-xs text-slate-300">pk_live_************************4a2f</div>
                        <button className="text-[10px] font-bold text-slate-500 hover:text-white uppercase tracking-widest">Revoke</button>
                    </div>

                    <button className="w-full py-3 border border-dashed border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/5 rounded-xl text-xs font-bold text-slate-500 hover:text-indigo-400 uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                        <Key size={14} /> Generate New Key
                    </button>
                </div>
            </section>

             {/* BILLING HISTORY SECTION */}
             <section className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-500/10 rounded-lg"><CreditCard size={20} className="text-indigo-400" /></div>
                    <h2 className="text-lg font-black text-white uppercase tracking-tight">Recent Transactions</h2>
                </div>

                <div className="bg-[#0F0F11] border border-white/5 rounded-2xl overflow-hidden">
                    {(user.transactions?.length || 0) > 0 ? (
                        <div className="divide-y divide-white/5">
                            {user.transactions?.map((tx: Transaction) => (
                                <div key={tx.id} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-2 h-2 rounded-full ${tx.status === 'COMPLETED' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                                        <div>
                                            <p className="text-sm font-bold text-white uppercase tracking-wide">M-Pesa Topup</p>
                                            <p className="text-[10px] text-slate-500 font-mono">{new Date(tx.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-white">KES {tx.amount.toFixed(2)}</p>
                                        <p className="text-[10px] text-green-400 font-bold uppercase tracking-widest">+{tx.description?.split(' ')[0] || 0} Coins</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-12 text-center text-slate-500 text-xs uppercase tracking-widest">No recent transactions found.</div>
                    )}
                </div>
            </section>

            {/* DANGER ZONE */}
            <section className="space-y-6 pt-10 border-t border-white/5">
                <div className="border border-red-500/20 bg-red-500/[0.02] rounded-2xl overflow-hidden p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="text-sm font-bold text-red-500 mb-1 flex items-center gap-2">
                            <Trash2 size={16} /> Terminate Account
                        </h3>
                        <p className="text-xs text-slate-500 max-w-md">Permanently remove your account, all active instances, and revoke all API keys. This action cannot be undone.</p>
                    </div>
                    <button className="px-6 py-3 border border-red-500/20 hover:bg-red-500/10 text-red-500 rounded-xl text-xs font-black transition-all uppercase tracking-widest whitespace-nowrap">Delete Account</button>
                </div>
            </section>

        </div>
      </div>
    </div>
  );
}

function NotificationToggle({ title, desc, active }: { title: string, desc: string, active: boolean }) {
    const [isEnabled, setIsEnabled] = useState(active);
    return (
        <div className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
            <div>
                <h3 className="text-sm font-bold text-white">{title}</h3>
                <p className="text-xs text-slate-500">{desc}</p>
            </div>
            <div 
                onClick={() => setIsEnabled(!isEnabled)}
                className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${isEnabled ? 'bg-indigo-600' : 'bg-slate-700'}`}
            >
                <div className={`absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm transition-all ${isEnabled ? 'right-1' : 'left-1'}`}></div>
            </div>
        </div>
    );
}
