import Sidebar from '@/components/Sidebar';
import { ShieldCheck, Bell, Search, ChevronDown } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-[#050505] text-slate-300 font-sans selection:bg-indigo-500/30 overflow-hidden">
      {/* DESKTOP SIDEBAR */}
      <div className="hidden md:block h-full">
        <Sidebar />
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Subtle grid background for the content area */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none fixed"></div>

        {/* TOP NAVIGATION BAR */}
        <header className="h-16 border-b border-white/5 bg-[#0A0A0B]/80 backdrop-blur-md px-8 flex items-center justify-between relative z-50">
          <div className="flex items-center gap-4 text-slate-500">
            <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg">
              <Search size={14} />
              <input type="text" placeholder="Search resources..." className="bg-transparent border-none outline-none text-xs w-48 focus:w-64 transition-all" />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
            </button>
            
            <div className="h-8 w-px bg-white/5"></div>

            {/* PROFILE MENU (TOP-RIGHT) */}
            <div className="flex items-center gap-4 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-white tracking-wide">ghost_user</div>
                <div className="text-[9px] text-green-400 font-black uppercase tracking-widest flex items-center justify-end gap-1">
                  <ShieldCheck size={10} /> Pro Plan
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-black text-white border border-white/10 shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                  GH
                </div>
                <ChevronDown size={14} className="text-slate-500 group-hover:text-white transition-colors" />
              </div>
            </div>
          </div>
        </header>

        {/* MOBILE HEADER */}
        <div className="md:hidden fixed top-0 w-full z-50 bg-[#0A0A0B] border-b border-white/5 p-4 flex items-center justify-between">
           <span className="font-bold text-white tracking-tight">GHOST<span className="text-indigo-500">HOST</span></span>
           <button className="text-slate-400">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
           </button>
        </div>

        {/* SCROLLABLE MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto relative z-10 pt-4 md:pt-0">
          <div className="max-w-6xl mx-auto p-6 md:p-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

