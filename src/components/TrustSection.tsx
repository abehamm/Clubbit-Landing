import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, EyeOff, FileSymlink, Settings2, 
  Lock, Sparkles, CheckSquare, RefreshCw
} from 'lucide-react';

export default function TrustSection() {
  const cards = [
    {
      id: 'integrations',
      title: 'Secure Integrations',
      desc: 'Connect tools via official Google OAuth and Discord bots. We only read data you explicitly grant access to and never read unrelated sensitive folders.',
      icon: <Lock className="w-5 h-5 text-blue-600" />
    },
    {
      id: 'privacy',
      title: 'Organization-Level Privacy',
      desc: "Our model sandbox handles data privately. Your minutes, budgets, and rosters are never used to train public models or exposed outside your executive crew.",
      icon: <EyeOff className="w-5 h-5 text-indigo-600" />
    },
    {
      id: 'citations',
      title: 'Source-Cited AI Answers',
      desc: "Clubbit avoids hallucinating. Every summary and search response lists exact Drive file links and Discord timestamps so you can verify any decision.",
      icon: <FileSymlink className="w-5 h-5 text-violet-600" />
    },
    {
      id: 'control',
      title: 'You Control Your Data',
      desc: 'Instantly pause syncing or unlink accounts in one click from your Settings. Disconnecting instantly purges cached index vectors from our databases.',
      icon: <Settings2 className="w-5 h-5 text-emerald-600" />
    }
  ];

  const points = [
    'Connected tools stay under your control at all times.',
    'AI answers reference source material with direct backlinks.',
    'Organization metadata is never publicly indexed or shared with advertisers.',
    'Future integrations will utilize modern, secure OAuth token handshakes.'
  ];

  return (
    <section id="trust" className="py-24 bg-slate-50/60 relative overflow-hidden border-t border-slate-200/50">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-indigo-50 rounded-full blur-[120px] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 22, filter: 'blur(3px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-[11px] uppercase tracking-widest font-mono text-indigo-600 font-bold bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
            TRUST & SECURITY
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 mt-4 leading-tight mb-5">
            Built with privacy in mind.
          </h2>
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto font-sans leading-relaxed">
            Clubbit only accesses the specific resources you explicitly choose to connect. Your organization's files remain secure and are used only to power your private assistant experiences.
          </p>
        </motion.div>

        {/* Responsive Grid with Trust Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {cards.map((card, idx) => (
            <motion.div 
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white/70 border border-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm hover:border-slate-350 hover:bg-white flex gap-4 hover:shadow-md transition-colors"
            >
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex-shrink-0 h-fit">
                {card.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Security Callout Box */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 22 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto bg-slate-900 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-2xl"
        >
          {/* Subtle background glow */}
          <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-indigo-600/20 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-300 font-bold bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full">
                Guaranteed Framework
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight leading-none text-white">
                Why executive teams trust us.
              </h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                We design with realistic constraints to prioritize reliability and clear source auditing, so campus leaders can lead without friction.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="space-y-3 font-sans text-xs sm:text-sm text-slate-300">
                {points.map((p, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + idx * 0.08 }}
                    className="flex items-start gap-2.5"
                  >
                    <span className="p-0.5 rounded bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 mt-1 flex-shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </span>
                    <span>{p}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
