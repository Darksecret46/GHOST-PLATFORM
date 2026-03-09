"use client"
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface SystemStatus {
  status: string;
  timestamp: string;
  systems: Record<string, { status: string; containers?: number }>;
  hardware: {
    cpuLoad: string;
    ramUsage: string;
    uptime: string;
  };
}

export default function StatusPage() {
  const [data, setData] = useState<SystemStatus | null>(null);

  useEffect(() => {
    const fetchStatus = () => fetch('/api/system/status')
      .then(res => res.json())
      .then((data: SystemStatus) => setData(data))
      .catch(console.error);
    fetchStatus();
    const interval = setInterval(fetchStatus, 30000); 
    return () => clearInterval(interval);
  }, []);

  if (!data) return <p className="p-10 text-center font-bold tracking-widest animate-pulse">HEARTBEAT LOADING...</p>;

  const StatusBadge = ({ status }: { status: string }) => (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest ${
      status === "OPERATIONAL" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
    }`}>
      ● {status}
    </span>
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto p-12">
        <header className="flex justify-between items-center mb-16">
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-slate-900 uppercase">GHOST.SYSTEMS</h1>
            <p className="text-xs font-bold text-slate-400 tracking-widest uppercase mt-1">Real-time Node Health</p>
          </div>
          <Link href="/dashboard" className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition">
            ← Back to Terminal
          </Link>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {Object.entries(data.systems || {}).map(([name, sys]) => (
            <div key={name} className="p-8 bg-white border rounded-3xl shadow-sm flex flex-col gap-4">
              <h3 className="capitalize font-black text-xs text-slate-400 tracking-widest">{name}</h3>
              <StatusBadge status={sys.status} />
            </div>
          ))}
        </div>

        <div className="bg-slate-900 text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <h2 className="text-9xl font-black">GHOST</h2>
          </div>
          <h2 className="text-xl font-bold mb-10 text-slate-400 uppercase tracking-widest">Master Server Performance</h2>
          <div className="flex justify-between items-end border-b border-slate-800 pb-10 mb-10">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-2 font-bold">CPU Core Load</p>
              <p className="text-5xl font-black font-mono tracking-tighter">{data.hardware.cpuLoad}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-2 font-bold">Memory Capacity</p>
              <p className="text-5xl font-black font-mono tracking-tighter">{data.hardware.ramUsage}</p>
            </div>
          </div>
          <div className="flex justify-between text-[10px] font-black text-slate-500 tracking-widest uppercase">
            <p>System Uptime: {data.hardware.uptime}</p>
            <p>Status: OPERATIONAL</p>
          </div>
        </div>
      </div>
    </div>
  );
}
