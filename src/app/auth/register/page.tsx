"use client"
import { registerUser } from "@/app/actions/auth-actions";
import Link from "next/link";
import { Shield, ChevronRight, Globe } from "lucide-react";
import SocialLogins from "@/components/SocialLogins";
import { useActionState } from "react";

const SUPPORTED_COUNTRIES = [
  { code: 'KENYA', name: 'Kenya' },
  { code: 'TANZANIA', name: 'Tanzania' },
  { code: 'UGANDA', name: 'Uganda' },
  { code: 'GHANA', name: 'Ghana' },
  { code: 'NIGERIA', name: 'Nigeria' },
  { code: 'SOUTH_AF_AFRICA', name: 'South Africa' },
  { code: 'USA', name: 'United States' },
  { code: 'RWANDA', name: 'Rwanda' },
];

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerUser, null);

  return (
    <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex p-3 bg-indigo-600/20 rounded-2xl border border-indigo-500/30 text-indigo-500 mb-6">
            <Shield size={32} />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">Create Identity</h1>
          <p className="text-slate-500 text-sm font-medium">Join the GHOST.HOSTING infrastructure.</p>
        </div>

        <form action={formAction} className="space-y-4">
          {state?.error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold uppercase tracking-widest text-center">
              {state.error}
            </div>
          )}

          {/* COUNTRY SELECTOR */}
          <div className="bg-[#0F0F11] border border-white/5 rounded-2xl overflow-hidden focus-within:border-indigo-500/50 transition-all">
            <div className="px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5 bg-white/[0.02] flex items-center gap-2">
              <Globe size={10} /> Operation_Region
            </div>
            <select 
              name="country"
              required
              className="w-full bg-transparent px-4 py-4 text-white outline-none text-sm font-mono appearance-none"
            >
              {SUPPORTED_COUNTRIES.map(c => (
                <option key={c.code} value={c.code} className="bg-[#0A0A0B] text-white">
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-[#0F0F11] border border-white/5 rounded-2xl overflow-hidden focus-within:border-indigo-500/50 transition-all">
            <div className="px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5 bg-white/[0.02]">
              Network_Email
            </div>
            <input 
              name="email"
              type="email" 
              required
              placeholder="user@ghost.systems"
              className="w-full bg-transparent px-4 py-4 text-white outline-none placeholder:text-slate-800 text-sm font-mono"
            />
          </div>

          <div className="bg-[#0F0F11] border border-white/5 rounded-2xl overflow-hidden focus-within:border-indigo-500/50 transition-all">
            <div className="px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5 bg-white/[0.02]">
              Codename
            </div>
            <input 
              name="username"
              type="text" 
              required
              placeholder="ghost_operator"
              className="w-full bg-transparent px-4 py-4 text-white outline-none placeholder:text-slate-800 text-sm font-mono"
            />
          </div>

          <div className="bg-[#0F0F11] border border-white/5 rounded-2xl overflow-hidden focus-within:border-indigo-500/50 transition-all">
            <div className="px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5 bg-white/[0.02]">
              Access_Key
            </div>
            <input 
              name="password"
              type="password" 
              required
              placeholder="••••••••••••"
              className="w-full bg-transparent px-4 py-4 text-white outline-none placeholder:text-slate-800 text-sm font-mono"
            />
          </div>

          <button 
            type="submit"
            disabled={isPending}
            className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-2xl shadow-indigo-900/20 flex items-center justify-center gap-2 group"
          >
            {isPending ? "Initializing..." : "Initialize Account"} <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <SocialLogins />

        <p className="mt-8 text-center text-xs font-bold text-slate-600 uppercase tracking-widest">
          Existing Operator? <Link href="/auth/login" className="text-indigo-500 hover:text-indigo-400 ml-2 underline decoration-indigo-500/30 underline-offset-4">Authenticate →</Link>
        </p>
      </div>
    </div>
  );
}

