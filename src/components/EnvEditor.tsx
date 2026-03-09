"use client"
import { useState } from 'react';
import { updateBotEnv } from '@/app/actions/env-actions';

export default function EnvEditor({ botId, initialEnv }: { botId: string, initialEnv: Record<string, string> }) {
  const [env, setEnv] = useState<Record<string, string>>(initialEnv || {});
  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('');
  const [loading, setLoading] = useState(false);

  const addVar = () => {
    if (newKey && newVal) {
      setEnv({ ...env, [newKey]: newVal });
      setNewKey('');
      setNewVal('');
    }
  };

  const removeVar = (key: string) => {
    const updated = { ...env };
    delete updated[key];
    setEnv(updated);
  };

  const saveEnv = async () => {
    setLoading(true);
    await updateBotEnv(botId, env);
    setLoading(false);
    alert("Variables saved! Restart your bot to apply changes.");
  };

  return (
    <div className="bg-white p-6 rounded-2xl border shadow-sm">
      <h3 className="text-lg font-bold mb-4">Environment Variables</h3>
      
      {/* Existing Variables */}
      <div className="space-y-2 mb-6">
        {Object.entries(env).map(([k]) => (
          <div key={k} className="flex gap-2 items-center bg-slate-50 p-2 rounded-lg border">
            <span className="font-mono text-sm font-bold w-1/3 truncate">{k}</span>
            <span className="text-slate-400">=</span>
            <span className="font-mono text-sm w-1/3 truncate">••••••••</span>
            <button 
              onClick={() => removeVar(k)}
              className="ml-auto text-red-500 hover:text-red-700 text-xs font-bold"
            >
              REMOVE
            </button>
          </div>
        ))}
      </div>

      {/* Input New Variable */}
      <div className="flex gap-2 mb-4">
        <input 
          placeholder="KEY (e.g. BOT_TOKEN)"
          className="w-1/2 p-2 border rounded-lg text-sm uppercase"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
        />
        <input 
          placeholder="VALUE"
          className="w-1/2 p-2 border rounded-lg text-sm"
          value={newVal}
          onChange={(e) => setNewVal(e.target.value)}
        />
        <button 
          onClick={addVar}
          className="bg-slate-800 text-white px-4 rounded-lg text-sm"
        >
          Add
        </button>
      </div>

      <button 
        onClick={saveEnv}
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Configuration"}
      </button>
    </div>
  );
}
