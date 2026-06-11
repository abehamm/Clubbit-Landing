import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FolderIcon, Calendar, Mail, MessageSquare, AlertCircle, 
  HelpCircle, Sparkles, CheckCircle2, RefreshCw, XCircle,
  ArrowRight, ClipboardList, Users, Zap, Search, Repeat
} from 'lucide-react';

export default function ProblemChaos() {
  const [activeTab, setActiveTab2] = useState<'chaos' | 'clubbit'>('chaos');

  const oldWorkflow = [
    { num: '1', task: 'Open email', desc: 'Sift through unread campus invitations and advisor notices.', icon: <Mail className="w-4 h-4 text-rose-500" /> },
    { num: '2', task: 'Open planning docs', desc: 'Hunt down the correct Google Drive folder or spreadsheet link.', icon: <FolderIcon className="w-4 h-4 text-rose-500" /> },
    { num: '3', task: 'Message officers', desc: 'Copy links, ping Discord channels, and nudge officers on chat.', icon: <MessageSquare className="w-4 h-4 text-rose-500" /> },
    { num: '4', task: 'Follow up manually', desc: 'Track down verbal agreements and check if tasks got completed.', icon: <ClipboardList className="w-4 h-4 text-rose-500" /> },
    { num: '5', task: 'Schedule meetings', desc: 'Juggle calendar openings, send links, and format calendar description agendas.', icon: <Calendar className="w-4 h-4 text-rose-500" /> },
    { num: '6', task: 'Search old notes', desc: 'Read old Google briefs to understand previous terms or decisions.', icon: <Search className="w-4 h-4 text-rose-500" /> },
    { num: '7', task: 'Repeat', desc: 'Do it all over again next week. Spend hours on administration instead of leading.', icon: <Repeat className="w-4 h-4 text-rose-500" /> }
  ];

  const clubbitWorkflow = [
    { num: '1', task: 'Open Clubbit', desc: 'Access your secure single-screen organization operations dashboard.', icon: <Sparkles className="w-4 h-4 text-blue-500" /> },
    { num: '2', task: 'See today\'s priorities', desc: 'Review unified team alerts, upcoming events, and urgent actions.', icon: <Zap className="w-4 h-4 text-blue-500" /> },
    { num: '3', task: 'Assign work', desc: 'Delegate roles, set deadlines, and tie tasks to existing tool assets.', icon: <Users className="w-4 h-4 text-blue-500" /> },
    { num: '4', task: 'Track progress', desc: 'Watch checklists advance as officers update responsibilities in real-time.', icon: <CheckCircle2 className="w-4 h-4 text-blue-500" /> },
    { num: '5', task: 'Ask AI questions', desc: 'Query the organizational brain on any previous topic, document or chat.', icon: <Sparkles className="w-4 h-4 text-blue-500" /> },
    { num: '6', task: 'Run meetings', desc: 'Refer to instantly generated agendas and log decisions cleanly in the app.', icon: <Calendar className="w-4 h-4 text-blue-500" /> },
    { num: '7', task: 'Stay aligned', desc: 'Keep every cabinet officer connected on a single shared dashboard source.', icon: <CheckCircle2 className="w-4 h-4 text-blue-500" /> }
  ];

  return (
    <section id="problem" className="pt-36 pb-20 sm:pt-48 sm:pb-24 md:pt-60 md:pb-24 bg-slate-100/60 text-slate-900 relative overflow-hidden border-y border-slate-200/50">
      {/* Decorative background grid effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-150 bg-blue-100 rounded-full blur-[120px] pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 22, filter: 'blur(3px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-[11px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50/70 border border-blue-100 px-3 py-1 rounded-full">
            THE LEADERSHIP GAP
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 mt-4 leading-tight mb-6">
            Leadership shouldn't require six different apps.
          </h2>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto font-sans">
            Managing an organization is hard. Chasing folder paths, scanning chat logs, and manual following-up shouldn't make it harder.
          </p>
        </motion.div>

        {/* Visual Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Traditional scattered workflow (LEFT COLUMN) */}
          <motion.div 
            initial={{ opacity: 0, x: -16, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-rose-50/10 backdrop-blur-md border border-rose-100 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-rose-100/30">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-xl bg-rose-500/10 text-rose-600">
                    <XCircle className="w-5 h-5" />
                  </span>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-rose-700 font-mono">Traditional Scattered Chaos</h3>
                </div>
                <span className="text-[10px] font-mono text-rose-550 text-rose-600 font-bold bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-full">6+ Apps</span>
              </div>
              
              <div className="space-y-4">
                {oldWorkflow.map((item) => (
                  <div key={item.num} className="flex items-start gap-3 p-2 bg-white/30 backdrop-blur-[2px] rounded-xl border border-rose-100/10 hover:border-rose-200/20 hover:bg-white/50 transition-all">
                    <div className="w-6 h-6 rounded-lg bg-rose-105 bg-rose-50 text-rose-700 font-semibold text-xs flex items-center justify-center flex-shrink-0 font-mono border border-rose-100">
                      {item.num}
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs sm:text-sm font-semibold text-slate-900 flex items-center gap-1.5 leading-snug">
                        {item.task}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-normal font-sans">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-rose-100/30 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5 text-rose-550 text-rose-500" /> Non-productive Admin Time</span>
              <span className="text-rose-650 text-rose-650 text-rose-600 font-semibold">Over 4+ hours/week</span>
            </div>
          </motion.div>

          {/* Connected Clubbit workflow (RIGHT COLUMN) */}
          <motion.div 
            initial={{ opacity: 0, x: 16, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="bg-blue-50/10 backdrop-blur-md border border-blue-200/50 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-lg shadow-blue-500/5 hover:border-blue-300 transition-all duration-300 relative overflow-hidden"
          >
            {/* Visual glow indicator */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full pointer-events-none blur-2xl" />
            
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-blue-100/30">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-500/15">
                    <Sparkles className="w-5 h-5 text-blue-100" />
                  </span>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-blue-700 font-mono">One Unified Clubbit operating system</h3>
                </div>
                <span className="text-[10px] font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">1 Platform</span>
              </div>
              
              <div className="space-y-4">
                {clubbitWorkflow.map((item) => (
                  <div key={item.num} className="flex items-start gap-3 p-2 bg-white/60 backdrop-blur-md rounded-xl border border-blue-500/10 hover:border-blue-500/20 hover:bg-white/90 transition-all shadow-sm">
                    <div className="w-6 h-6 rounded-lg bg-blue-600 text-white font-semibold text-xs flex items-center justify-center flex-shrink-0 font-mono shadow-sm">
                      {item.num}
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs sm:text-sm font-semibold text-slate-900 flex items-center gap-1.5 leading-snug">
                        {item.task}
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-auto flex-shrink-0" />
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-normal font-sans">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-blue-100/30 flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Unified Operations</span>
              <span className="text-blue-600 font-semibold flex items-center gap-1">Complete Visibility <Zap className="w-3 h-3 text-amber-500" /></span>
            </div>
          </motion.div>

        </div>

        {/* Projections or Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-16 max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/40 border border-white/60 backdrop-blur-md p-6 rounded-2xl text-center shadow-sm hover:scale-[1.015] hover:bg-white/50 transition-all duration-300"
          >
            <h5 className="font-mono text-3xl font-extrabold text-blue-600 tracking-tight">4.2 Hours</h5>
            <p className="text-[10px] uppercase tracking-widest font-mono font-bold text-slate-400 mt-2">Saved / Officer Weekly</p>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">No more infinite link retrieval or chat scouring.</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="bg-white/40 border border-white/60 backdrop-blur-md p-6 rounded-2xl text-center shadow-sm hover:scale-[1.015] hover:bg-white/50 transition-all duration-300"
          >
            <h5 className="font-mono text-3xl font-extrabold text-blue-600 tracking-tight">100% Secure</h5>
            <p className="text-[10px] uppercase tracking-widest font-mono font-bold text-slate-400 mt-2">Historical Access</p>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Transition new cabinet boards into fully documented history.</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="bg-white/40 border border-white/60 backdrop-blur-md p-6 rounded-2xl text-center shadow-sm hover:scale-[1.015] hover:bg-white/50 transition-all duration-300"
          >
            <h5 className="font-mono text-3xl font-extrabold text-blue-600 tracking-tight">1 Command</h5>
            <p className="text-[10px] uppercase tracking-widest font-mono font-bold text-slate-400 mt-2">Student Center</p>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Planning, communication, tasks, meetings, and AI unified.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
