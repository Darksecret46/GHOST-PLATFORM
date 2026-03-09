"use client"
import React, { useState } from 'react';
import { Terminal, Settings, Activity, GitBranch, Box, Square, RefreshCw, QrCode } from 'lucide-react';
import LogViewer from '@/components/LogViewer';
import EnvEditor from '@/components/EnvEditor';

export default function AppDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const [activeTab, setActiveTab] = useState('overview');
  // In a real app, fetch bot data via `id`
  const bot = { name: 'whatsapp-marketing-bot', status: 'RUNNING', region: 'af-south-1', stack: 'Baileys', containerId: 'a1b2c3d4' };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-white tracking-tight">{bot.name}</h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/20 uppercase tracking-widest">
              Running
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
            <span className="flex items-center gap-1"><Box size={12} /> {bot.stack}</span>
            <span className="flex items-center gap-1"><Activity size={12} /> {bot.region}</span>
            <span className="flex items-center gap-1"><GitBranch size={12} /> main</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all">
            <Square size={12} className="fill-current" /> Stop
          </button>
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg shadow-indigo-900/20">
            <RefreshCw size={12} /> Restart
          </button>
        </div>
      </div>

      {/* TABS */}
      <div className="flex gap-1 border-b border-white/5">
        <TabButton id="overview" label="Overview" icon={<Activity size={14} />} active={activeTab} onClick={setActiveTab} />
        <TabButton id="resources" label="Resources" icon={<Box size={14} />} active={activeTab} onClick={setActiveTab} />
        <TabButton id="deploy" label="Deploy" icon={<GitBranch size={14} />} active={activeTab} onClick={setActiveTab} />
        <TabButton id="settings" label="Settings" icon={<Settings size={14} />} active={activeTab} onClick={setActiveTab} />
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN (Logs/Terminal) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#0F0F11] border border-white/5 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between bg-[#18181B]/50">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Terminal size={12} /> Live Logs
              </span>
              <button className="text-[10px] text-indigo-400 hover:text-indigo-300">View Raw</button>
            </div>
            <div className="h-96">
              <LogViewer containerId={bot.containerId} />
            </div>
          </div>

          <div className="bg-[#0F0F11] border border-white/5 rounded-xl p-6">
             <h3 className="text-sm font-bold text-white mb-4">Environment Variables</h3>
             {/* Use existing EnvEditor but stripped down or read-only view initially */}
             <EnvEditor botId={id} initialEnv={{ BOT_TOKEN: '*****', SESSION_PATH: '/data' }} />
          </div>
        </div>

        {/* RIGHT COLUMN (QR & Stats) */}
        <div className="space-y-6">
          <div className="bg-[#0F0F11] border border-white/5 rounded-xl p-6 flex flex-col items-center text-center">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <QrCode size={12} /> WhatsApp Session
            </h3>
            <div className="bg-white p-2 rounded-lg mb-4">
               <QrCode size={140} className="text-black opacity-20" />
            </div>
            <p className="text-xs text-slate-500 mb-4">Scan this QR code to link your device.</p>
            <div className="w-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs py-2 rounded-lg font-mono">
              STATUS: CONNECTED
            </div>
          </div>

          <div className="bg-[#0F0F11] border border-white/5 rounded-xl p-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Dyno Metadata</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-slate-500">Slug Size</span>
                <span className="text-slate-300 font-mono">48MB</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-slate-500">Region</span>
                <span className="text-slate-300">Africa (South)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-slate-500">Stack</span>
                <span className="text-slate-300">heroku-24</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Created</span>
                <span className="text-slate-300">2 mins ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface TabButtonProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  active: string;
  onClick: (id: string) => void;
}

function TabButton({ id, label, icon, active, onClick }: TabButtonProps) {
  const isActive = active === id;
  return (
    <button
      onClick={() => onClick(id)}
      className={`px-4 py-3 text-sm font-medium border-b-2 flex items-center gap-2 transition-colors ${
        isActive 
        ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5' 
        : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-white/10'
      }`}
    >
      {icon} {label}
    </button>
  );
}
