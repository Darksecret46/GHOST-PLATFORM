"use client"
import { useEffect, useState } from 'react';

export default function BotStats({ containerId }: { containerId: string }) {
  const [stats, setStats] = useState({ cpu: '0%', ram: '0MB' });

  useEffect(() => {
    if (!containerId) return;

    const fetchStats = async () => {
      try {
        const res = await fetch(`/api/bots/${containerId}/stats`);
        const data = await res.json();
        setStats(data);
      } catch (e) {
        console.error("Failed to fetch stats", e);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [containerId]);

  return (
    <div className="grid grid-cols-2 gap-4 my-4">
      <div className="p-4 bg-slate-900 text-white rounded-lg border border-slate-700">
        <p className="text-xs text-slate-400 uppercase">CPU Usage</p>
        <p className="text-2xl font-mono text-green-400">{stats.cpu}</p>
      </div>
      <div className="p-4 bg-slate-900 text-white rounded-lg border border-slate-700">
        <p className="text-xs text-slate-400 uppercase">RAM Usage</p>
        <p className="text-2xl font-mono text-blue-400">{stats.ram}</p>
      </div>
    </div>
  );
}
