"use client"
import { useEffect, useState, useRef } from 'react';

export default function LogViewer({ containerId }: { containerId: string }) {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerId) return;

    const eventSource = new EventSource(`/api/bots/${containerId}/logs`);

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setLogs((prev) => [...prev.slice(-100), data.line]); // Keep last 100 lines
    };

    eventSource.onerror = (err) => {
      console.error("EventSource failed:", err);
      eventSource.close();
    };

    return () => eventSource.close();
  }, [containerId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="mt-4">
      <h4 className="text-sm font-bold text-slate-500 mb-2 uppercase tracking-wider">Live Logs</h4>
      <div 
        ref={scrollRef}
        className="bg-slate-900 text-slate-300 p-4 rounded-xl font-mono text-xs h-64 overflow-y-auto border border-slate-800 shadow-inner"
      >
        {logs.length === 0 && <p className="text-slate-600 italic">Waiting for logs...</p>}
        {logs.map((log, i) => (
          <div key={i} className="mb-1 border-l-2 border-slate-700 pl-2 hover:border-indigo-500 transition-colors">
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}
