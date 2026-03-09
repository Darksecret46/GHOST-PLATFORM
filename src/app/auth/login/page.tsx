"use client"
import { loginUser } from "@/app/actions/auth-actions";
import Link from "next/link";
import { Key, ChevronRight } from "lucide-react";
import SocialLogins from "@/components/SocialLogins";
import LoginBackground from "@/components/LoginBackground";
import { useActionState } from "react";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginUser, null);

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 font-sans overflow-hidden">
      <LoginBackground />
      
      <div className="max-w-md w-full relative z-10 backdrop-blur-sm bg-black/20 p-8 rounded-3xl border border-white/5 shadow-2xl">
        <div className="text-center mb-10">
          <div className="inline-flex p-3 bg-indigo-600/20 rounded-2xl border border-indigo-500/30 text-indigo-500 mb-6">
            <Key size={32} />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">Authentication</h1>
          <p className="text-slate-500 text-sm font-medium">Verify credentials to access the mainframe.</p>
        </div>

        <form action={formAction} className="space-y-4">
          {state?.error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold uppercase tracking-widest text-center">
              {state.error}
            </div>
          )}

          <div className="bg-[#0F0F11] border border-white/5 rounded-2xl overflow-hidden focus-within:border-indigo-500/50 transition-all">
            <div className="px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5 bg-white/[0.02]">
              Operator_ID
            </div>
            <input 
              name="identifier"
              type="text" 
              required
              placeholder="Email or Codename"
              className="w-full bg-transparent px-4 py-4 text-white outline-none placeholder:text-slate-800 text-sm font-mono"
            />
          </div>

          <div className="bg-[#0F0F11] border border-white/5 rounded-2xl overflow-hidden focus-within:border-indigo-500/50 transition-all">
            <div className="px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5 bg-white/[0.02]">
              Access_Pass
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
            {isPending ? "Decrypting..." : "Decrypt Access"} <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <SocialLogins />

        <p className="mt-8 text-center text-xs font-bold text-slate-600 uppercase tracking-widest">
          New Operator? <Link href="/auth/register" className="text-indigo-500 hover:text-indigo-400 ml-2 underline decoration-indigo-500/30 underline-offset-4">Register Identity →</Link>
        </p>
      </div>
    </div>
  );
}
