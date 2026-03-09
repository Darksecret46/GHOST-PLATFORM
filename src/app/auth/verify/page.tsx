"use client"
import { useState } from 'react';
import { verifyUserCode, requestNewCode } from "@/app/actions/auth-actions";
import { ShieldAlert, RefreshCw, ChevronRight } from "lucide-react";

export default function VerifyPage() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return setError('Input 6-digit decryption code');
    
    setLoading(true);
    setError('');
    const res = await verifyUserCode(code);
    if (res?.error) setError(res.error);
    setLoading(false);
  };

  const handleResend = async () => {
    setResending(true);
    const res = await requestNewCode();
    if (res.success) alert(res.success);
    setResending(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full text-center">
        <div className="inline-flex p-3 bg-yellow-500/10 rounded-2xl border border-yellow-500/30 text-yellow-500 mb-8">
          <ShieldAlert size={32} />
        </div>
        
        <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-2 text-center">Verify Identity</h1>
        <p className="text-slate-500 text-sm font-medium mb-10">A 6-digit sequence has been logged to your console.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center">
            <input 
              type="text" 
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="000000"
              className="bg-black border border-white/10 rounded-2xl px-6 py-5 text-center text-4xl font-mono tracking-[0.5em] text-indigo-500 outline-none focus:border-indigo-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.2)] transition-all w-full placeholder:text-slate-900"
            />
          </div>

          {error && <p className="text-red-500 text-xs font-bold uppercase tracking-widest">{error}</p>}

          <button 
            type="submit"
            disabled={loading || code.length !== 6}
            className="w-full py-5 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all hover:bg-indigo-500 hover:text-white disabled:opacity-20 flex items-center justify-center gap-2"
          >
            {loading ? 'Decrypting...' : 'Verify Access'} <ChevronRight size={16} />
          </button>
        </form>

        <div className="mt-10 flex flex-col gap-4 items-center">
           <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-loose">
             Codes expire in 5 minutes for security purposes. <br/>
             Check your terminal logs for the sequence.
           </p>
           <button 
             onClick={handleResend}
             disabled={resending}
             className="flex items-center gap-2 text-xs font-bold text-indigo-500 hover:text-indigo-400 transition-colors uppercase tracking-widest"
           >
             <RefreshCw size={12} className={resending ? 'animate-spin' : ''} />
             Request New Sequence
           </button>
        </div>
      </div>
    </div>
  );
}
