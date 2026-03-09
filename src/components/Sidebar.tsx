"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Server, CreditCard, Settings, Terminal, Plus, Box, LifeBuoy } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { icon: <LayoutDashboard size={18} />, label: 'Overview', href: '/dashboard' },
    { icon: <Server size={18} />, label: 'Instances', href: '/dashboard/instances' },
    { icon: <Terminal size={18} />, label: 'Logs', href: '/dashboard/logs' },
    { icon: <CreditCard size={18} />, label: 'Billing', href: '/dashboard/billing' },
    { icon: <LifeBuoy size={18} />, label: 'Support', href: '/dashboard/support' },
    { icon: <Settings size={18} />, label: 'Settings', href: '/dashboard/settings' },
  ];

  return (
    <aside className="w-64 border-r border-white/5 flex flex-col bg-[#0A0A0B] h-full">
      {/* BRAND HEADER */}
      <div className="h-16 flex items-center px-6 border-b border-white/5">
        <div className="w-8 h-8 bg-indigo-600/20 text-indigo-500 rounded flex items-center justify-center mr-3 border border-indigo-500/30">
          <Box size={16} />
        </div>
        <span className="font-bold text-white tracking-tight">GHOST<span className="text-slate-500">CONSOLE</span></span>
      </div>

      {/* NAVIGATION LINKS */}
      <div className="p-4 space-y-1">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive 
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              {link.icon}
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* PROJECT SELECTOR / ACTIONS */}
      <div className="px-4 mt-4">
        <button className="w-full py-2 bg-white/5 border border-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all">
          <Plus size={14} /> New Project
        </button>
      </div>
    </aside>
  );
}
