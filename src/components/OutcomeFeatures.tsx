import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, CheckCircle2, ListTodo, AlertCircle, 
  Clock, HeartHandshake, History
} from 'lucide-react';

export default function OutcomeFeatures() {
  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 24, filter: 'blur(3px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-[11px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            OUTCOME CONVERSIONS
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 mt-4 leading-tight mb-6">
            Run your organization like a modern venture-backed startup.
          </h2>
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Stop losing critical lists and directories down chat pipelines. Experience absolute visibility while dedicating your energy to actual student leadership.
          </p>
        </motion.div>

        {/* Bento Grid Styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Card 1: Never lose context again */}
          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.0 }}
            className="bg-white/45 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-10 flex flex-col justify-between hover:border-white/90 hover:bg-white/60 transition-all shadow-sm group duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-mono font-bold text-indigo-650 uppercase bg-indigo-505 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
                  1-Click Summaries
                </span>
                <Clock className="w-5 h-5 text-indigo-500" />
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mb-3">
                Never lose meeting context again.
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-8">
                Transcriptions go into Google Docs and fade from memory. Clubbit auto-digests meetings to highlight exact executive decision paths and immediate action assignees.
              </p>
            </div>

            {/* Visual Widget */}
            <div className="bg-white/50 border border-slate-200/40 backdrop-blur-md rounded-2xl p-4.5 space-y-3 shadow-inner h-[170px] overflow-hidden flex flex-col justify-center select-none font-mono text-[10px] sm:text-xs">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="p-1.5 bg-indigo-500/10 rounded-lg text-indigo-700 font-bold">LIVE BRIEFING</span>
                <span className="text-[9px] text-slate-400">June 8 • ASB Assembly</span>
              </div>
              <div className="space-y-1.5 leading-relaxed">
                <p className="text-slate-500"><span className="text-slate-900 font-semibold font-sans">0:14 Marcus:</span> "Okay, let's lock in the Student Plaza contract for $400. Sarah, please print out flyers."</p>
                <div className="p-2 border border-blue-500/15 bg-blue-50/50 rounded-lg flex flex-col gap-1 mt-1 font-sans">
                  <p className="text-xs font-bold text-blue-800 flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" /> Clubbit Summarized Milestone:</p>
                  <p className="text-[11px] text-slate-700 italic">"Reserve Student Plaza for $400 on Oct 10th. Coordinator designated: Sarah Jenkins."</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Know why decisions were made */}
          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="bg-white/45 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-10 flex flex-col justify-between hover:border-white/90 hover:bg-white/60 transition-all shadow-sm group duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-mono font-bold text-emerald-650 uppercase bg-emerald-505 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                  Institutional Memory
                </span>
                <History className="w-5 h-5 text-emerald-500" />
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mb-3">
                Know exactly why decisions were made.
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-8">
                Executive officers rotate out every term, but critical files shouldn't disappear. Keep a comprehensive chronological audit path of past decisions fully queryable by new board boards.
              </p>
            </div>

            {/* Visual Widget */}
            <div className="bg-white/50 border border-slate-200/40 backdrop-blur-md rounded-2xl p-4.5 space-y-3 shadow-inner h-[170px] overflow-hidden flex flex-col justify-center select-none font-mono text-[10px] sm:text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="p-1.5 bg-emerald-550 bg-emerald-500/10 text-emerald-700 font-bold rounded-lg uppercase text-[9px]">Decision Audit Ledger</span>
                <span className="text-[9px] text-slate-400">Total matched: 147</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-white/40 border border-slate-200/40 rounded p-2">
                  <div>
                    <p className="font-semibold text-slate-800">Approved: general admission set to $15</p>
                    <p className="text-[8px] text-slate-400 font-sans">Sourced from Drive: Proposal_V2 • Sept 12</p>
                  </div>
                  <span className="text-[8px] font-bold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 rounded px-1.5 py-0.5 animate-pulse">VERIFIED</span>
                </div>
                <div className="flex items-center justify-between bg-white/40 border border-slate-200/40 rounded p-2">
                  <div>
                    <p className="font-semibold text-slate-800">Partnered: Google College Relations</p>
                    <p className="text-[8px] text-slate-400 font-sans">Sourced from Gmail Thread • July 20</p>
                  </div>
                  <span className="text-[8px] font-bold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 rounded px-1.5 py-0.5 animate-pulse">VERIFIED</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Know exactly what needs attention */}
          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="bg-white/45 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-10 flex flex-col justify-between hover:border-white/90 hover:bg-white/60 transition-all shadow-sm group duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-mono font-bold text-amber-650 uppercase bg-amber-505 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                  Operational Pulse
                </span>
                <ListTodo className="w-5 h-5 text-amber-500" />
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mb-3">
                Know exactly what needs attention.
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-8">
                Ditch messy Trello links or manual spreadsheets. Clubbit scans chats and meeting highlights to map checklists to officers automatically, ensuring deadlines are respected.
              </p>
            </div>

            {/* Visual Widget */}
            <div className="bg-white/50 border border-slate-200/40 backdrop-blur-md rounded-2xl p-4.5 space-y-3 shadow-inner h-[170px] overflow-hidden flex flex-col justify-center select-none font-mono text-[10px] sm:text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="p-1.5 bg-amber-500/10 text-amber-700 font-bold rounded-lg uppercase text-[9px] flex items-center gap-1">⏰ Overdue Targets</span>
                <span className="text-[8px] font-bold text-red-500">2 ITEMS REQUIRING ATTENTION</span>
              </div>
              <div className="space-y-1.5 font-sans">
                <div className="flex items-center justify-between bg-red-500/10 border border-red-500/20 p-2 rounded">
                  <div className="flex items-center gap-1.5 text-xs text-slate-700">
                    <AlertCircle className="w-4 h-4 text-red-550 text-red-600 flex-shrink-0" />
                    <span>Print 200 copies fair booklets</span>
                  </div>
                  <span className="text-[9px] bg-red-100 text-red-700 font-semibold px-2 rounded-full border border-red-100 uppercase">Sarah J.</span>
                </div>
                <div className="flex items-center justify-between bg-white/40 border border-slate-200/40 p-2 rounded">
                  <div className="flex items-center gap-1.5 text-xs text-slate-450 line-through">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Register Plaza Permit</span>
                  </div>
                  <span className="text-[9px] bg-slate-100 text-slate-400 px-2 rounded-full font-semibold uppercase">Marcus V.</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Seamless Officer Handoffs */}
          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="bg-white/45 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-10 flex flex-col justify-between hover:border-white/90 hover:bg-white/60 transition-all shadow-sm group duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-mono font-bold text-blue-650 uppercase bg-blue-505 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                  Frictionless transitions
                </span>
                <HeartHandshake className="w-5 h-5 text-blue-500" />
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mb-3">
                Conduct seamless officer transitions.
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-8">
                Old officers graduate, but the organizational brain shouldn't. Ensure incoming cabinet leaders receive a beautifully compiled playbook detailing contacts, files, calendars, and decisions.
              </p>
            </div>

            {/* Visual Widget */}
            <div className="bg-white/50 border border-slate-200/40 backdrop-blur-md rounded-2xl p-4 flex flex-col justify-center h-[170px] select-none text-slate-800 text-[11px]">
              <div className="bg-slate-900/95 backdrop-blur-md text-white rounded-xl p-3.5 relative overflow-hidden flex items-center justify-between shadow-md">
                <div className="space-y-1">
                  <span className="text-[8px] bg-blue-500/20 text-blue-300 font-mono font-bold px-1.5 py-0.5 rounded-full">PLAYBOOK</span>
                  <p className="font-semibold text-slate-100 text-xs">24-25 Executive Binder</p>
                  <p className="text-[9px] text-slate-450 text-slate-400">Compiled by Clubbit AI Central</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-[9px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors shadow-sm shadow-blue-500/10">
                  Export PDF
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
