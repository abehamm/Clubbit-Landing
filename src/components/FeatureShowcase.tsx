import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Calendar, FileText, ArrowRight, CheckCircle2, 
  Search, ShieldCheck, Mail, Users2, ArrowRightLeft, ListTodo
} from 'lucide-react';

interface TabItem {
  id: string;
  name: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
}

export default function FeatureShowcase() {
  const [activeTab, setActiveTab] = useState('assistant');

  const tabs: TabItem[] = [
    {
      id: 'assistant',
      name: 'Get answers instantly.',
      badge: 'AI Assistant',
      title: 'A chief of staff in your pocket.',
      tagline: 'Get quick, source-backed insights across your organization instantly.',
      description: 'Ask complex organizational questions. Clubbit matches your chat question against meeting transcripts, Drive folders, and emails to compile the cohesive answer, fully cited, with zero waiting.'
    },
    {
      id: 'meeting',
      name: 'Know what happened.',
      badge: 'Meeting Intelligence',
      title: 'Transcripts turned into solid briefs.',
      tagline: 'Designed to improve visibility and overall communication execution.',
      description: 'Clubbit runs in the background of your favorite audio tools or analyzes copy-pasted meeting recordings. It extracts critical decisions, drafts actionable subtasks, designs custom summaries, and notifies officers.'
    },
    {
      id: 'decision',
      name: 'Never lose context.',
      badge: 'Decision Registry',
      title: 'An immutable organizational history ledger.',
      tagline: 'Trace exactly why, when, and who approved key motions.',
      description: 'Helps organizations stay organized by compiling a centralized timeline log of board resolutions, major expenses, and system updates directly compiled from historical files and channels.'
    },
    {
      id: 'knowledge',
      name: 'Everything in one place.',
      badge: 'Knowledge Base',
      title: 'Automated organizational lookup index.',
      tagline: 'All documents, folders, and threads, semantically indexed.',
      description: 'Clubbit charts out relationships between your Google documents, Gmail threads, and Discord chat channels, creating a secure centralized index. Search anything from a vendor contact to speaker invites.'
    },
    {
      id: 'tasks',
      name: "Know who's doing what.",
      badge: 'Task Management',
      title: 'Ensure action items get closed.',
      tagline: 'Track tasks with zero manual input boards or tracking sheets.',
      description: 'Clubbit extracts checkboxes and operational responsibilities directly from meeting summaries and Gmail briefs, linking them to responsible board officers, warning on late statuses naturally.'
    },
    {
      id: 'handoff',
      name: 'Seamless officer handovers.',
      badge: 'Officer Handoffs',
      title: 'Unbreakable institutional transitions.',
      tagline: 'Minimize end-of-year officer transition friction.',
      description: 'Combs through the entire year\'s operational records to compile transition playbooks containing key processes, ongoing sponsorship lists, recurring events, and contacts.'
    }
  ];

  // Mock checklist state for interactive tasks tab
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Confirm room reservations with General Activities', done: true, owner: 'Marcus V.' },
    { id: 2, text: 'Print 200 copies of Club Fair pamphlets', done: false, owner: 'Sarah J.' },
    { id: 3, text: 'Publish final sponsorship budget worksheet to Drive', done: false, owner: 'Jessica L.' },
    { id: 4, text: 'Register food trucks with campus permit office', done: true, owner: 'Dave R.' }
  ]);

  const toggleCheck = (id: number) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  const activeData = tabs.find(t => t.id === activeTab) || tabs[0];

  return (
    <section id="solution" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/30 to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 24, filter: 'blur(3px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-[11px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            THE PLATFORM
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 mt-4 leading-tight mb-6">
            One command center for your entire organization.
          </h2>
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto">
            Get instant answers, build timelines, and transition boards seamlessly without changing where your files or teams operate.
          </p>
        </motion.div>

        {/* Tabbed Showcase Grid */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.985, y: 22 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Tabs Selector list (left side on desktop) */}
          <div className="lg:col-span-4 flex flex-col gap-2.5 w-full">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left p-4.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                  activeTab === tab.id
                    ? 'bg-slate-950 text-white border-slate-950 shadow-xl shadow-slate-950/10 scale-[1.01]'
                    : 'bg-white/40 hover:bg-white/60 text-slate-650 hover:text-slate-900 border-white/65 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono font-bold uppercase ${activeTab === tab.id ? 'text-blue-300' : 'text-slate-400'}`}>
                      {tab.badge}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-base mt-1 tracking-tight">
                    {tab.name}
                  </h4>
                </div>
                <ArrowRight className={`w-4 h-4 transition-transform ${activeTab === tab.id ? 'text-blue-400 translate-x-1' : 'text-slate-350 group-hover:translate-x-0.5'}`} />
              </button>
            ))}
          </div>

          {/* Visualization Board (right side on desktop) */}
          <div className="lg:col-span-8 bg-white/45 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-10 min-h-[500px] flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-full pointer-events-none" />
            
            {/* Tab Header Detail */}
            <div className="mb-8 relative z-10">
              <span className="text-xs font-bold text-blue-600 font-mono uppercase bg-blue-50/50 border border-blue-105 border-blue-100 px-3 py-1 rounded-full">
                {activeData.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mt-4 tracking-tight">
                {activeData.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-800 font-medium mt-2">
                {activeData.tagline}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-3 leading-relaxed max-w-xl">
                {activeData.description}
              </p>
            </div>

            {/* Interactive Dynamic Previews base on Tab selection */}
            <div className="bg-white/50 backdrop-blur-md rounded-2xl border border-slate-200/40 shadow-inner p-4.5 sm:p-6 overflow-hidden min-h-[220px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {activeTab === 'assistant' && (
                  <motion.div
                    key="assistant-anim"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 font-sans"
                  >
                    <div className="flex items-center gap-3 bg-blue-50/50 p-3 rounded-xl border border-blue-50">
                      <Search className="w-4.5 h-4.5 text-blue-600 animate-pulse" />
                      <p className="text-xs sm:text-sm font-semibold text-slate-900">"Who owns the speaker invitations for our Fall Conference?"</p>
                    </div>
                    <div className="p-4 border border-slate-250 bg-slate-50/30 rounded-xl space-y-1.5 font-mono text-[11px] sm:text-xs">
                      <p className="font-semibold text-blue-700 uppercase flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> Core Synthesis Answer:</p>
                      <p className="text-slate-700 italic">Speaker invitations are managed by **Elena Markova**. She coordinate submissions via Drive folder `/FallConf/Speakers`. Two offers remain pending to keynote invitees.</p>
                      <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                        <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 rounded-full font-bold">Drive: Invitation_Log.xlsx</span>
                        <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 rounded-full font-bold">Discord: #conference-com</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'meeting' && (
                  <motion.div
                    key="meeting-anim"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <h4 className="font-semibold text-xs sm:text-sm text-slate-800">Executive Briefing — June 8th</h4>
                        <p className="text-[10px] text-slate-400 font-mono">Synced from Google Calendar Room • 14 Attended</p>
                      </div>
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-full border border-emerald-100">Summarized 100%</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2.5">
                        <span className="text-xs bg-indigo-50 text-indigo-600 p-0.5 mt-0.5 rounded font-bold font-mono">DECISION</span>
                        <p className="text-xs text-slate-700 font-sans">Corporate registration fee set at $150. Student startups entry remain free.</p>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <span className="text-xs bg-amber-50 text-amber-600 p-0.5 mt-0.5 rounded font-bold font-mono">ACTION</span>
                        <p className="text-xs text-slate-700 font-sans">Jessica to design marketing slide deck and publish to #announcements by Wed.</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'decision' && (
                  <motion.div
                    key="decision-anim"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3 font-mono text-[11px] sm:text-xs"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="font-bold text-slate-500">TIMELINE LEDGER</span>
                      <span className="text-slate-400">Total votes archived: 14</span>
                    </div>
                    <div className="space-y-2.5">
                      <div className="p-2 border border-slate-100 bg-slate-50/50 rounded-lg flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-slate-900">Passed: $400 Food Truck Deposit</p>
                          <p className="text-[10px] text-slate-400">Approved by Marcus, Sarah, Rohan • Oct 3</p>
                        </div>
                        <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full border border-emerald-100">APPROVED</span>
                      </div>
                      <div className="p-2 border border-slate-100 bg-slate-50/50 rounded-lg flex items-center justify-between font-mono">
                        <div>
                          <p className="font-semibold text-slate-900">Passed: Fall Fair Booth Expansion</p>
                          <p className="text-[10px] text-slate-400">Approved unanimously • Sept 28</p>
                        </div>
                        <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full border border-emerald-100">APPROVED</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'knowledge' && (
                  <motion.div
                    key="knowledge-anim"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <div className="p-3 border border-slate-200 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-emerald-15 bg-emerald-50 text-emerald-650">
                          <FileText className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-800">Sponsorship_Tiers_2026.docx</p>
                          <p className="text-[9px] text-slate-400 font-mono">Drive Root / FallConf / Assets</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono text-slate-400">Synced today</span>
                    </div>
                    <div className="p-3 border border-slate-200 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-indigo-50 text-indigo-650">
                          <Users2 className="w-4 h-4 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-800">Discord #outreach channel history</p>
                          <p className="text-[9px] text-slate-400 font-mono">314 messages analyzed</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono text-slate-400">Synced 1h ago</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'tasks' && (
                  <motion.div
                    key="tasks-anim"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1"><ListTodo className="w-4 h-4" /> RECENTLY EXTRACTED TASKS</span>
                      <span className="text-[10px] text-slate-400 font-mono">Interactable Checklist</span>
                    </div>
                    <div className="space-y-2">
                      {checklist.slice(0, 3).map((item) => (
                        <div 
                          key={item.id} 
                          onClick={() => toggleCheck(item.id)}
                          className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-all border border-slate-100/70"
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${item.done ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'}`}>
                              {item.done && <CheckCircle2 className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <span className={`text-xs ${item.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>{item.text}</span>
                          </div>
                          <span className="text-[9px] font-mono font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md">
                            {item.owner}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'handoff' && (
                  <motion.div
                    key="handoff-anim"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3 font-sans text-slate-700 text-xs text-center py-4"
                  >
                    <div className="max-w-xs mx-auto border border-dashed border-slate-300/85 p-4 rounded-xl flex flex-col items-center gap-3">
                      <div className="p-3 bg-blue-50 rounded-full text-blue-600">
                        <ArrowRightLeft className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 text-sm">2026 Officer Transition Package</h4>
                        <p className="text-[10px] text-slate-400 mt-1">Ready with 14 meeting briefs, 2 sponsor spreadsheets, 8 contacts, and 1 timeline rubric.</p>
                      </div>
                      <button className="cursor-pointer text-[11px] font-bold tracking-tight bg-slate-950 text-white px-4 py-1.5 rounded-lg hover:bg-slate-900 transition-colors">
                        Generate Playbook
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
