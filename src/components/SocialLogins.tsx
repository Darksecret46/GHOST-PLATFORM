"use client"
import { Github, Chrome, Facebook, MessageSquare } from 'lucide-react';

export default function SocialLogins() {
  const handleSocialLogin = (provider: string) => {
    alert(`Connecting to ${provider} OAuth... (Simulated)`);
    // In a real application, you'd use a library like NextAuth.js or Clerk
    // Or redirect to your own auth API: window.location.href = `/api/auth/${provider}`;
  };

  return (
    <div className="space-y-4 w-full">
      <div className="relative flex items-center justify-center py-4">
        <div className="flex-grow border-t border-white/5"></div>
        <span className="flex-shrink mx-4 text-[10px] font-black text-slate-700 uppercase tracking-widest">
          Secure Multi-Channel
        </span>
        <div className="flex-grow border-t border-white/5"></div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button 
          onClick={() => handleSocialLogin('google')}
          className="flex flex-col items-center justify-center gap-2 p-4 bg-[#0F0F11] border border-white/5 rounded-2xl hover:border-indigo-500/50 hover:bg-white/[0.02] transition-all group"
        >
          <div className="text-slate-500 group-hover:text-white transition-colors">
            <Chrome size={20} />
          </div>
          <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] group-hover:text-indigo-400">Google</span>
        </button>

        <button 
          onClick={() => handleSocialLogin('facebook')}
          className="flex flex-col items-center justify-center gap-2 p-4 bg-[#0F0F11] border border-white/5 rounded-2xl hover:border-indigo-500/50 hover:bg-white/[0.02] transition-all group"
        >
          <div className="text-slate-500 group-hover:text-white transition-colors">
            <Facebook size={20} />
          </div>
          <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] group-hover:text-indigo-400">Facebook</span>
        </button>

        <button 
          onClick={() => handleSocialLogin('discord')}
          className="flex flex-col items-center justify-center gap-2 p-4 bg-[#0F0F11] border border-white/5 rounded-2xl hover:border-indigo-500/50 hover:bg-white/[0.02] transition-all group"
        >
          <div className="text-slate-500 group-hover:text-white transition-colors">
            <MessageSquare size={20} />
          </div>
          <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] group-hover:text-indigo-400">Discord</span>
        </button>
      </div>

      <button 
        onClick={() => handleSocialLogin('github')}
        className="w-full flex items-center justify-center gap-3 p-4 bg-white text-black rounded-2xl hover:bg-slate-200 transition-all shadow-xl shadow-white/5 font-black text-xs uppercase tracking-widest"
      >
        <Github size={18} /> Continue with GitHub
      </button>
    </div>
  );
}
