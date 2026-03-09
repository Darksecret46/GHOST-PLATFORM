"use client"
import { useState } from 'react';
import { Mail, MessageSquare, Activity, Send, CheckCircle2, LifeBuoy, AlertCircle, Info } from 'lucide-react';

export default function SupportPage() {
  const [formType, setFormType] = useState<'ISSUE' | 'FEEDBACK'>('ISSUE');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="max-w-5xl space-y-12 pb-20">
      <div className="flex items-end justify-between border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">Support Center</h1>
          <p className="text-slate-500 text-sm font-medium">Direct line to GHOST infrastructure architects.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded text-[10px] font-black text-green-400 uppercase tracking-widest">
            <Activity size={10} /> Support Systems: Online
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* LEFT COLUMN: CONTACT INFO */}
        <div className="space-y-8">
            <section className="bg-[#0F0F11] border border-white/5 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 text-indigo-400">
                    <Mail size={18} />
                    <h3 className="text-xs font-black uppercase tracking-widest">Email Channel</h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">For emergency architectural failures or billing disputes, contact us directly:</p>
                <div className="p-4 bg-black border border-white/5 rounded-xl font-mono text-xs text-white break-all">
                    support@ghost-hosting.platform
                </div>
            </section>

            <section className="bg-indigo-600/5 border border-indigo-500/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 text-indigo-400">
                    <Info size={18} />
                    <h3 className="text-xs font-black uppercase tracking-widest">Global Status</h3>
                </div>
                <div className="space-y-3">
                    <StatusItem label="API Node" status="Operational" />
                    <StatusItem label="Billing Layer" status="Operational" />
                    <StatusItem label="Compute Cluster" status="Nominal" />
                </div>
            </section>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE FORM */}
        <div className="lg:col-span-2">
            <div className="bg-[#0F0F11] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
                {/* FORM TABS */}
                <div className="flex border-b border-white/5">
                    <button 
                        onClick={() => setFormType('ISSUE')}
                        className={`flex-1 py-5 text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${
                            formType === 'ISSUE' ? 'bg-white/[0.03] text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-500 hover:text-slate-300'
                        }`}
                    >
                        <AlertCircle size={14} /> Report Issue
                    </button>
                    <button 
                        onClick={() => setFormType('FEEDBACK')}
                        className={`flex-1 py-5 text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${
                            formType === 'FEEDBACK' ? 'bg-white/[0.03] text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-500 hover:text-slate-300'
                        }`}
                    >
                        <MessageSquare size={14} /> Feedback
                    </button>
                </div>

                <div className="p-10">
                    {submitted ? (
                        <div className="py-20 text-center space-y-4 animate-in fade-in zoom-in duration-300">
                            <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full mx-auto flex items-center justify-center mb-6">
                                <CheckCircle2 size={32} />
                            </div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tight">Transmission Received</h3>
                            <p className="text-slate-500 text-sm max-w-xs mx-auto">Your {formType === 'ISSUE' ? 'incident report' : 'feedback'} has been encrypted and sent to our team.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Subject</label>
                                    <input 
                                        type="text" 
                                        placeholder={formType === 'ISSUE' ? "e.g., Container Crash" : "e.g., UI Suggestion"}
                                        className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500 outline-none transition-colors"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Priority_Level</label>
                                    <select className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500 outline-none transition-colors appearance-none font-mono">
                                        <option>LOW</option>
                                        <option>MEDIUM</option>
                                        <option>HIGH</option>
                                        <option>CRITICAL</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Message_Body</label>
                                <textarea 
                                    rows={6}
                                    placeholder={formType === 'ISSUE' ? "Describe the performance issue in detail..." : "What's on your mind?"}
                                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500 outline-none transition-colors resize-none"
                                    required
                                ></textarea>
                            </div>

                            <div className="flex items-center justify-between pt-4">
                                <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest flex items-center gap-2">
                                    <LifeBuoy size={12} /> Response target: &lt; 24h
                                </p>
                                <button 
                                    type="submit"
                                    className="px-8 py-3 bg-white text-black hover:bg-indigo-500 hover:text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-xl"
                                >
                                    <Send size={14} /> Send Transmission
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

function StatusItem({ label, status }: { label: string, status: string }) {
    return (
        <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
            <span className="text-[10px] font-bold text-green-400 uppercase tracking-widest flex items-center gap-1.5">
                <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                {status}
            </span>
        </div>
    );
}
