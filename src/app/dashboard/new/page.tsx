"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBot } from '@/app/actions/bot-actions';
import { Terminal, Box, Github, Upload, Fingerprint, Loader2 } from 'lucide-react';

export default function CreateAppPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [appName, setAppName] = useState('');
  const [stack, setStack] = useState('baileys');
  const [deployMethod, setDeployMethod] = useState('GITHUB'); // GITHUB or UPLOAD
  const [sessionId, setSessionId] = useState('');
  const [githubRepo, setGithubRepo] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    setLoading(true);
    
    const res = await createBot({
      name: appName,
      userId: 'cmmg2r0aa0000tbqc4eocwejx', // Hardcoded for test user
      deploymentMethod: deployMethod,
      githubRepo: deployMethod === 'GITHUB' ? githubRepo : undefined,
      sessionId: sessionId,
    });

    setLoading(false);

    if (res.success) {
      router.push('/dashboard/instances');
    } else {
      alert(res.error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 pb-20">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Provision New Instance</h1>
        <p className="text-slate-500 font-medium">Step {step} of 3: {step === 1 ? 'Core Configuration' : step === 2 ? 'Deployment Pipeline' : 'Authentication Model'}</p>
        <div className="flex gap-2 mt-4">
           {[1, 2, 3].map(i => (
             <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-white/5'}`}></div>
           ))}
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-[#0F0F11] border border-white/5 p-8 rounded-2xl">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Unique App Identifier</label>
            <div className="flex items-center group">
              <input 
                type="text" 
                value={appName}
                onChange={(e) => setAppName(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                placeholder="my-whatsapp-bot"
                className="flex-1 bg-black border border-white/10 rounded-l-xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 font-mono text-sm transition-all"
              />
              <div className="bg-white/5 border-y border-r border-white/10 px-5 py-4 rounded-r-xl text-slate-500 text-sm font-mono group-focus-within:border-indigo-500 transition-all">
                .ghost.host
              </div>
            </div>
          </div>

          <div className="bg-[#0F0F11] border border-white/5 p-8 rounded-2xl">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-6">Select Runtime Stack</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <StackOption 
                id="baileys" 
                current={stack} 
                onSelect={setStack}
                icon={<Terminal size={20} />}
                title="Node.js / Baileys"
                desc="WebSocket optimization. Extremely fast response times."
              />
              <StackOption 
                id="wwebjs" 
                current={stack} 
                onSelect={setStack}
                icon={<Box size={20} />}
                title="Node.js / WWebJS"
                desc="Chromium-based. Perfect for complex media handling."
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button 
              disabled={!appName}
              onClick={() => setStep(2)}
              className="px-8 py-4 bg-white text-black rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all disabled:opacity-20"
            >
              Next: Pipeline →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MethodCard 
              id="GITHUB" 
              current={deployMethod} 
              onSelect={setDeployMethod}
              icon={<Github size={24} />}
              title="GitHub Integration"
              desc="Automatic builds on every git push."
            />
            <MethodCard 
              id="UPLOAD" 
              current={deployMethod} 
              onSelect={setDeployMethod}
              icon={<Upload size={24} />}
              title="Manual Archive"
              desc="Upload a .zip or .js file directly."
            />
          </div>

          <div className="bg-[#0F0F11] border border-white/5 p-8 rounded-2xl">
            {deployMethod === 'GITHUB' ? (
              <div className="space-y-4">
                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest">Repository URL</label>
                <input 
                  type="text" 
                  value={githubRepo}
                  onChange={(e) => setGithubRepo(e.target.value)}
                  placeholder="https://github.com/username/bot-repo"
                  className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 font-mono text-sm"
                />
              </div>
            ) : (
              <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-indigo-500/50 transition-all group cursor-pointer">
                 <Upload size={32} className="mx-auto text-slate-600 group-hover:text-indigo-400 mb-4 transition-colors" />
                 <p className="text-white font-bold mb-1">Click to upload source</p>
                 <p className="text-slate-500 text-xs font-mono">Accepts .ZIP, .JS, .TS (Max 50MB)</p>
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <button onClick={() => setStep(1)} className="px-8 py-4 text-slate-500 hover:text-white transition-all font-bold text-xs uppercase tracking-widest">← Back</button>
            <button onClick={() => setStep(3)} className="px-8 py-4 bg-white text-black rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all">Next: Auth Model →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="bg-[#0F0F11] border border-white/5 p-8 rounded-2xl space-y-6">
            <div className="flex items-center gap-4 text-indigo-400">
              <Fingerprint size={24} />
              <h3 className="font-bold text-lg">Session Authentication</h3>
            </div>
            
            <div className="space-y-4">
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest">Session ID String</label>
              <textarea 
                value={sessionId}
                onChange={(e) => setSessionId(e.target.value)}
                placeholder="Paste your base64 or json session string here..."
                rows={6}
                className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 font-mono text-xs transition-all"
              />
              <p className="text-[10px] text-slate-600 uppercase font-bold tracking-widest leading-relaxed">
                Provide the unique session identifier required for Baileys Multi-device or WWebJS string-auth engines.
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center pt-8 border-t border-white/5">
            <button onClick={() => setStep(2)} className="px-8 py-4 text-slate-500 hover:text-white transition-all font-bold text-xs uppercase tracking-widest">← Back</button>
            <div className="text-right">
               <button 
                onClick={handleCreate}
                disabled={loading || !sessionId}
                className="px-16 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-2xl shadow-indigo-900/40 flex items-center gap-3 disabled:opacity-50"
              >
                {loading && <Loader2 size={18} className="animate-spin" />}
                Deploy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface StackOptionProps {
  id: string;
  current: string;
  onSelect: (id: string) => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function StackOption({ id, current, onSelect, icon, title, desc }: StackOptionProps) {
  const isSelected = current === id;
  return (
    <button 
      onClick={() => onSelect(id)}
      className={`flex items-center gap-4 p-5 rounded-xl border text-left transition-all ${
        isSelected ? 'bg-indigo-600/10 border-indigo-500 text-white' : 'bg-black border-white/10 text-slate-500 hover:border-white/20'
      }`}
    >
      <div className={`p-2 rounded-lg ${isSelected ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-400'}`}>{icon}</div>
      <div>
        <div className="font-bold text-sm">{title}</div>
        <div className="text-[10px] opacity-70 uppercase tracking-tighter">{desc}</div>
      </div>
    </button>
  );
}

interface MethodCardProps {
  id: string;
  current: string;
  onSelect: (id: string) => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function MethodCard({ id, current, onSelect, icon, title, desc }: MethodCardProps) {
  const isSelected = current === id;
  return (
    <button 
      onClick={() => onSelect(id)}
      className={`p-8 rounded-2xl border text-center transition-all flex flex-col items-center gap-4 ${
        isSelected ? 'bg-indigo-600/10 border-indigo-500 text-white shadow-2xl shadow-indigo-900/20' : 'bg-[#0F0F11] border-white/5 text-slate-500 hover:border-white/10'
      }`}
    >
      <div className={`p-4 rounded-2xl ${isSelected ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-400'}`}>{icon}</div>
      <div>
        <div className="font-bold mb-1">{title}</div>
        <p className="text-[10px] uppercase font-bold tracking-widest opacity-50">{desc}</p>
      </div>
    </button>
  );
}
