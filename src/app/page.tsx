"use client"
import Link from 'next/link';
import { Terminal, Cpu, QrCode, Globe, Shield, Zap, ChevronRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-300 font-sans selection:bg-indigo-500/30">
      {/* NAVIGATION */}
      <nav className="border-b border-white/5 bg-[#0A0A0B]/80 backdrop-blur-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Terminal size={18} className="text-white" />
            </div>
            <span className="font-bold text-white tracking-tight">GHOST<span className="text-indigo-500">HOST</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <Link href="#" className="hover:text-white transition">Features</Link>
            <Link href="#" className="hover:text-white transition">Pricing</Link>
            <Link href="#" className="hover:text-white transition">Documentation</Link>
          </div>
          <div className="flex gap-4">
            <Link href="/dashboard" className="text-sm font-medium text-white hover:text-indigo-400 px-4 py-2 transition">
              Log In
            </Link>
            <Link href="/dashboard" className="bg-white text-black text-sm font-bold px-5 py-2 rounded-full hover:bg-slate-200 transition">
              Start Deploying
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="pt-40 pb-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                v2.0 ONLINE // WA_SOCKET_READY
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                Serverless Infrastructure for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">WhatsApp Bots.</span>
              </h1>
              <p className="text-lg text-slate-400 leading-relaxed mb-10 max-w-xl">
                Deploy Baileys, WWebJS, or Python instances in isolated Docker containers. 
                We handle the QR scanning, session persistence, and 24/7 uptime so you don&apos;t have to.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/dashboard" className="h-12 px-8 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-all">
                  Deploy Instance <ChevronRight size={16} />
                </Link>
                <Link href="#" className="h-12 px-8 bg-[#18181B] border border-white/10 hover:bg-[#202023] text-white rounded-lg font-medium flex items-center justify-center transition-all">
                  View Documentation
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-6 text-sm text-slate-500 font-mono">
                <div className="flex items-center gap-2">
                  <Cpu size={14} className="text-indigo-500" /> 2GB RAM / Instance
                </div>
                <div className="flex items-center gap-2">
                  <Globe size={14} className="text-indigo-500" /> Kenya Region
                </div>
              </div>
            </div>

            {/* TERMINAL MOCKUP */}
            <div className="lg:w-1/2 w-full">
              <div className="rounded-xl bg-[#0F0F11] border border-white/10 shadow-2xl shadow-indigo-900/20 overflow-hidden font-mono text-xs md:text-sm">
                <div className="bg-[#18181B] px-4 py-3 flex items-center gap-2 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                  </div>
                  <div className="ml-4 text-slate-500">root@ghost-host:~/bot</div>
                </div>
                <div className="p-6 text-slate-300 space-y-2">
                  <p><span className="text-indigo-400">➜</span> <span className="text-cyan-400">~</span> ghost deploy --template baileys-ts</p>
                  <p className="text-slate-500">Initializing container environment...</p>
                  <p className="text-slate-500">Cloning repository...</p>
                  <p className="text-slate-500">Installing dependencies (npm install)...</p>
                  <p className="text-green-400">✔ Build successful (2.4s)</p>
                  <p className="text-yellow-400">⚠ QR Code generated. Scan via Dashboard.</p>
                  <div className="mt-4 p-4 bg-white/5 border border-white/5 rounded w-fit">
                     <QrCode size={64} className="text-white opacity-80" />
                  </div>
                  <p className="mt-4 text-blue-400">ℹ Bot started on port 3000</p>
                  <p><span className="text-indigo-400">➜</span> <span className="text-cyan-400">~</span> <span className="animate-pulse">_</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      </header>

      {/* HOW IT WORKS SECTION (Heroku-style) */}
      <section className="py-24 bg-[#0A0A0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Built for the way you build.</h2>
              <p className="text-lg text-slate-400 mb-8">
                Ghost is a platform as a service (PaaS) that enables developers to build, run, and operate WhatsApp applications entirely in the cloud. 
                Our experience is designed to get you from code to production with zero friction.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-600/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-400 font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Focus on Code</h4>
                    <p className="text-sm text-slate-500">Write your bot logic using your favorite libraries like Baileys or WWebJS. We handle the OS, dependencies, and runtime.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-600/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-400 font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Deploy Instantly</h4>
                    <p className="text-sm text-slate-500">Connect your GitHub repo or use our CLI. Every &apos;git push&apos; triggers a fresh, isolated Docker build.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-600/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-400 font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Scale with Confidence</h4>
                    <p className="text-sm text-slate-500">Manage multiple instances from a single dashboard. Monitor logs, resource usage, and health in real-time.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500/10 blur-[100px] rounded-full"></div>
              <div className="relative bg-[#0F0F11] border border-white/10 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                    <span className="text-sm font-medium text-white">Instance: alpha-bot-v2</span>
                  </div>
                  <span className="px-2 py-1 rounded bg-green-500/10 text-green-400 text-[10px] font-bold">ACTIVE</span>
                </div>
                
                <div className="space-y-4">
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-[65%] bg-indigo-500"></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>CPU USAGE: 12%</span>
                    <span>MEM: 142MB / 512MB</span>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-white/5">
                    <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono mb-4">
                      <Zap size={12} /> RECENT LOGS
                    </div>
                    <div className="space-y-2 font-mono text-[10px] text-slate-500">
                      <p>[12:45:01] <span className="text-slate-300">INFO:</span> Connected to WhatsApp Multi-Device</p>
                      <p>[12:45:05] <span className="text-slate-300">INFO:</span> Listening for message events...</p>
                      <p>[12:48:22] <span className="text-slate-300">DEBUG:</span> Webhook sent to /api/callback (200 OK)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-32 bg-[#050505] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-16 text-center">Infrastructure built for <br /> heavy automation.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<QrCode className="text-indigo-400" />}
              title="Remote QR Sync"
              desc="View your WhatsApp Web QR code directly in the dashboard. No need to check terminal logs via SSH."
            />
            <FeatureCard 
              icon={<Shield className="text-indigo-400" />}
              title="Persistent Sessions"
              desc="We mount your &apos;auth_info&apos; folder to a persistent volume. Your bot stays logged in even after restarts."
            />
            <FeatureCard 
              icon={<Zap className="text-indigo-400" />}
              title="Webhook Events"
              desc="Forward incoming messages to your own HTTP endpoints or use our hosted logic server."
            />
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Pay-as-you-go Compute.</h2>
              <p className="text-slate-400">Top up with M-Pesa. 1 Coin = 1 Minute of Uptime.</p>
            </div>
            <Link href="/dashboard" className="text-indigo-400 hover:text-indigo-300 font-medium mt-6 md:mt-0 flex items-center gap-2">
              View full pricing <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[#0F0F11] border border-white/10 hover:border-indigo-500/50 transition-all group">
              <h3 className="text-lg font-medium text-white mb-2">Hobby</h3>
              <div className="text-4xl font-bold text-white mb-6">KES 50<span className="text-base font-normal text-slate-500">/topup</span></div>
              <ul className="space-y-4 text-sm text-slate-400 mb-8">
                <li className="flex gap-3"><span className="text-green-500">✓</span> 120 Coins</li>
                <li className="flex gap-3"><span className="text-green-500">✓</span> 512MB RAM</li>
                <li className="flex gap-3"><span className="text-green-500">✓</span> Shared CPU</li>
              </ul>
              <button className="w-full py-3 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition">Buy Coins</button>
            </div>
            
            <div className="p-8 rounded-2xl bg-[#18181B] border border-indigo-500/50 shadow-2xl shadow-indigo-900/10 relative">
              <div className="absolute top-0 right-0 bg-indigo-600 text-[10px] font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg text-white">POPULAR</div>
              <h3 className="text-lg font-medium text-white mb-2">Pro</h3>
              <div className="text-4xl font-bold text-white mb-6">KES 100<span className="text-base font-normal text-slate-500">/topup</span></div>
              <ul className="space-y-4 text-sm text-slate-300 mb-8">
                <li className="flex gap-3"><span className="text-green-400">✓</span> 220 Coins (10% Bonus)</li>
                <li className="flex gap-3"><span className="text-green-400">✓</span> 1GB RAM</li>
                <li className="flex gap-3"><span className="text-green-400">✓</span> Priority Support</li>
              </ul>
              <button className="w-full py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition">Buy Coins</button>
            </div>

            <div className="p-8 rounded-2xl bg-[#0F0F11] border border-white/10 hover:border-indigo-500/50 transition-all">
              <h3 className="text-lg font-medium text-white mb-2">Enterprise</h3>
              <div className="text-4xl font-bold text-white mb-6">Custom</div>
              <ul className="space-y-4 text-sm text-slate-400 mb-8">
                <li className="flex gap-3"><span className="text-green-500">✓</span> Dedicated Cluster</li>
                <li className="flex gap-3"><span className="text-green-500">✓</span> Unlimited Bandwidth</li>
                <li className="flex gap-3"><span className="text-green-500">✓</span> SLA Guarantee</li>
              </ul>
              <button className="w-full py-3 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 bg-black border-t border-white/5 text-center text-slate-600 text-sm">
        <p>© 2026 GHOST HOSTING PLATFORM. Built by Engineers for Engineers.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-xl bg-[#0A0A0B] border border-white/5 hover:border-indigo-500/30 transition-all group">
      <div className="mb-4 p-3 bg-white/5 w-fit rounded-lg group-hover:text-indigo-400 transition-colors">{icon}</div>
      <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
  )
}
