import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FolderKanban, Mail, Calendar, MessageSquare, 
  Check, Sparkles, Database, ShieldCheck, 
  CheckCircle2
} from 'lucide-react';

export default function HowItWorks() {
  const [connections, setConnections] = useState<Record<string, boolean>>({
    gdrive: true,
    gcal: false,
    gmail: false,
    discord: true
  });
  
  const [isMapping, setIsMapping] = useState(false);
  const [mappedPercent, setMappedPercent] = useState(0);

  const toggleConnection = (id: string) => {
    setConnections(prev => {
      const updated = { ...prev, [id]: !prev[id] };
      // If adding any connection, reset mapping progress
      setMappedPercent(0);
      return updated;
    });
  };

  const runMappingTest = () => {
    setIsMapping(true);
    setMappedPercent(0);
    
    const interval = setInterval(() => {
      setMappedPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsMapping(false);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const connectedCount = Object.values(connections).filter(Boolean).length;

  return (
    <section id="how-it-works" className="py-24 bg-slate-100/30 border-y border-slate-200/50 relative overflow-hidden">
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 24, filter: 'blur(3px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[11px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            THE WORKFLOW
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 mt-4 leading-tight mb-6">
            Setup in 2 minutes. Organized forever.
          </h2>
          <p className="text-base sm:text-lg text-slate-500 max-w-xl mx-auto font-sans">
            Clubbit connects to your existing software safely with absolute read-only permissions via modern secure protocols.
          </p>
        </motion.div>

        {/* Steps Walkthrough cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          
          {/* Step 1 Card */}
          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0 }}
            className="bg-white/45 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-white/90 transition-all relative"
          >
            <span className="absolute top-6 right-8 font-mono text-4xl sm:text-5xl font-extrabold text-slate-200 select-none">01</span>
            
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-100/60 flex items-center justify-center text-blue-600 font-bold font-mono text-sm mb-6">
                1
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 mb-3 tracking-tight">Connect your tools</h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                Authorise secure read-only API linkages for Drive folder briefs, board chats, lists, and Gmail threads with 1-click.
              </p>
            </div>

            {/* Interactive widget in Step 1 */}
            <div className="bg-white/40 backdrop-blur-sm border border-slate-200/50 p-4.5 rounded-2xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">SIMULATE INTEGRATIONS</span>
                <span className="text-[10px] font-mono text-blue-600 font-semibold">{connectedCount}/4 connected</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'gdrive', label: 'Drive', color: 'hover:border-emerald-250', activeColor: 'bg-emerald-505 bg-emerald-500/10 text-emerald-700 border-emerald-500/20' },
                  { id: 'gcal', label: 'Calendar', color: 'hover:border-blue-250', activeColor: 'bg-blue-505 bg-blue-500/10 text-blue-700 border-blue-500/20' },
                  { id: 'gmail', label: 'Gmail Mail', color: 'hover:border-red-250', activeColor: 'bg-red-505 bg-red-500/10 text-red-700 border-red-500/20' },
                  { id: 'discord', label: 'Discord', color: 'hover:border-indigo-250', activeColor: 'bg-indigo-505 bg-indigo-500/10 text-indigo-700 border-indigo-500/20' }
                ].map((channel) => (
                  <button
                    key={channel.id}
                    onClick={() => toggleConnection(channel.id)}
                    className={`p-2.5 rounded-lg border text-[11px] font-semibold flex items-center justify-between transition-all cursor-pointer ${
                      connections[channel.id]
                        ? channel.activeColor + ' shadow-sm'
                        : 'bg-white/50 text-slate-600 border-white/60 hover:bg-white/80 backdrop-blur-sm'
                    }`}
                  >
                    <span>{channel.label}</span>
                    <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${connections[channel.id] ? 'bg-current border-transparent text-white' : 'border-slate-350 bg-white'}`}>
                      {connections[channel.id] && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Step 2 Card */}
          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="bg-white/45 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-white/90 transition-all relative"
          >
            <span className="absolute top-6 right-8 font-mono text-4xl sm:text-5xl font-extrabold text-slate-200 select-none">02</span>

            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-100/60 flex items-center justify-center text-blue-600 font-bold font-mono text-sm mb-6">
                2
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 mb-3 tracking-tight">Active indexing</h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                Clubbit compiles and charts semantic embeddings between events, notes, agendas, and subtask delegations automatically.
              </p>
            </div>

            {/* Interactive progress mapping widget */}
            <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 text-slate-100 p-4 rounded-2xl relative overflow-hidden font-mono text-[10px] sm:text-xs shadow-md">
              <div className="absolute top-0 right-0 p-2 text-slate-800/60">
                <Database className="w-10 h-10 opacity-30" />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-slate-400 font-semibold tracking-wider font-mono">SEMAN-MAPPING.SH</span>
                <span className="text-[9px] text-emerald-400 font-mono">ACTIVE SCAN</span>
              </div>
              <div className="space-y-1 bg-slate-950/65 p-3 rounded-lg border border-slate-800/50">
                <p className="text-slate-400">$ node model_build.js</p>
                <p className="text-blue-400">⚡ Scanning {connectedCount} active streams...</p>
                {isMapping ? (
                  <div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
                      <div className="bg-emerald-500 h-full transition-all" style={{ width: `${mappedPercent}%` }} />
                    </div>
                    <p className="text-[9px] text-slate-400 mt-1">Indexing directories: {mappedPercent}% COMPLETE</p>
                  </div>
                ) : mappedPercent === 100 ? (
                  <p className="text-emerald-400 font-semibold flex items-center gap-1.5 mt-2">
                    <Check className="w-3.5 h-3.5" /> Core database successfully populated!
                  </p>
                ) : (
                  <button 
                    onClick={runMappingTest}
                    className="mt-2 text-[10px] font-bold text-white bg-blue-605 bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded inline-flex items-center gap-1 cursor-pointer transition-colors shadow-sm"
                  >
                    <Sparkles className="w-3 h-3" /> Parse Knowledge
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Step 3 Card */}
          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="bg-white/45 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-white/90 transition-all relative"
          >
            <span className="absolute top-6 right-8 font-mono text-4xl sm:text-5xl font-extrabold text-slate-200 select-none">03</span>

            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-100/60 flex items-center justify-center text-blue-600 font-bold font-mono text-sm mb-6">
                3
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 mb-3 tracking-tight">Ask anything</h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                Officers query the board brain anytime on Discord or the web dashboard. Decisions are automatically logged.
              </p>
            </div>

            {/* Interactive prompt simulator */}
            <div className="bg-gradient-to-tr from-blue-600/90 to-indigo-600/90 backdrop-blur-md text-white p-4 rounded-2xl relative select-none shadow-lg shadow-blue-500/10">
              <div className="absolute top-0 right-0 p-4 text-blue-400 opacity-20 animate-pulse">
                <MessageSquare className="w-16 h-16" />
              </div>
              <span className="text-[8px] bg-white/20 border border-white/20 px-2 py-0.5 rounded-full font-mono uppercase tracking-widest font-semibold">ASK BOT</span>
              <p className="text-xs font-semibold mt-2.5">"@Clubbit what was decided on the ASB budget?"</p>
              <div className="bg-black/25 p-2.5 rounded-xl border border-white/10 text-[10px] sm:text-xs leading-normal font-medium mt-3 italic font-mono text-slate-100">
                "ASB approved **$1,200** ticket revenue target during the Sept 12 executive board session."
              </div>
            </div>
          </motion.div>

        </div>

        {/* Security & Confidentiality highlight to align with Cluely's "Confidence" style */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="bg-white/50 backdrop-blur-md border border-white/70 rounded-3xl p-6 max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-4 sm:gap-6 relative overflow-hidden shadow-sm hover:shadow-md transition-all"
        >
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-slate-950 font-display font-bold text-base sm:text-lg tracking-tight">Your data is fully encrypted and locally safe.</h4>
            <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed font-sans">
              We leverage safe, sandboxed Google Workspace read-only tokens and standard official API webhooks. We never train public AI models on your organizational secrets.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
