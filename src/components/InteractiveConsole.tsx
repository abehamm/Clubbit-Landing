import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, ArrowRight, FolderKanban, MessageSquare, 
  Calendar, Mail, Sparkles, Check, ChevronRight, FileText, 
  Clock, CornerDownRight, Cpu, UserCheck, CheckSquare, LayoutDashboard
} from 'lucide-react';
import { DEMO_QUERIES } from '../data/landingData';
import { DemoQuery } from '../types';

export default function InteractiveConsole() {
  const [activeQueryIndex, setActiveQueryIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [customQueryApplied, setCustomQueryApplied] = useState(false);
  const [customResponse, setCustomResponse] = useState<DemoQuery | null>(null);

  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto start typing first prompt on render
  useEffect(() => {
    triggerDemoSearch(0);
    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, []);

  const triggerDemoSearch = (index: number) => {
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    setActiveQueryIndex(index);
    setCustomQueryApplied(false);
    setInputValue('');
    setIsTyping(true);
    setIsProcessing(false);
    setShowResult(false);

    const fullText = DEMO_QUERIES[index].question;
    let currentIdx = 0;

    const typeChar = () => {
      if (currentIdx < fullText.length) {
        setInputValue(prev => prev + fullText.charAt(currentIdx));
        currentIdx++;
        typingTimeoutRef.current = setTimeout(typeChar, 25);
      } else {
        setIsTyping(false);
        setIsProcessing(true);
        // Simulate processing timeline
        typingTimeoutRef.current = setTimeout(() => {
          setIsProcessing(false);
          setShowResult(true);
        }, 1200);
      }
    };

    typingTimeoutRef.current = setTimeout(typeChar, 100);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping || isProcessing) return;

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    
    setIsTyping(false);
    setIsProcessing(true);
    setShowResult(false);
    setCustomQueryApplied(true);

    const queryText = inputValue.toLowerCase();
    
    // Attempt semantic keyword mapping for extreme high fidelity
    let matchedIndex = 0;
    if (queryText.includes('fund') || queryText.includes('spring') || queryText.includes('budget') || queryText.includes('money')) {
      matchedIndex = 0;
    } else if (queryText.includes('sponsor') || queryText.includes('marcus') || queryText.includes('outreach') || queryText.includes('corporate')) {
      matchedIndex = 1;
    } else if (queryText.includes('sick') || queryText.includes('away') || queryText.includes('task') || queryText.includes('checklist')) {
      matchedIndex = 2;
    } else if (queryText.includes('transition') || queryText.includes('officer') || queryText.includes('handbook') || queryText.includes('archive')) {
      matchedIndex = 3;
    } else {
      // Fallback custom generated intelligence response so it dynamically acts real!
      const fallbackResponse: DemoQuery = {
        id: 'fallback',
        question: inputValue,
        summary: `Highly analyzed answer compiled for **"${inputValue}"**:\n\nBased on a sweep across Google Drive (2 matches in '/Minutes') and Discord (#general), the executive cabinet approved this issue last Thursday. Task ownership was designated to **Executive Board Members**, who will report progress on the next review meeting. No conflicts detected in Google Calendar.`,
        citations: [
          {
            source: 'Google Drive',
            type: 'drive',
            title: 'Meeting_Minutes_Latest.docx',
            snippet: `Section 2: Discussed "${inputValue}" and allocated volunteer shifts. Initial proposal confirmed unanimously.`,
            time: 'Edited 20 hours ago'
          },
          {
            source: 'Discord',
            type: 'discord',
            title: '#board-coordination',
            snippet: 'Dave: "Awesome. I will coordinate with the team regarding the updates for this. Let\'s keep progress tracked in the shared folder."',
            time: 'Yesterday at 5:02 PM'
          }
        ]
      };
      
      setTimeout(() => {
        setCustomResponse(fallbackResponse);
        setIsProcessing(false);
        setShowResult(true);
      }, 1500);
      return;
    }

    // matched predefined
    setTimeout(() => {
      setCustomResponse(null);
      setActiveQueryIndex(matchedIndex);
      setIsProcessing(false);
      setShowResult(true);
    }, 1200);
  };

  const currentData = customQueryApplied && customResponse ? customResponse : DEMO_QUERIES[activeQueryIndex];

  const getSourceIcon = (type: string) => {
    switch (type) {
      case 'drive':
        return <FolderKanban className="w-4 h-4 text-emerald-600" />;
      case 'discord':
        return <MessageSquare className="w-4 h-4 text-indigo-500" />;
      case 'calendar':
        return <Calendar className="w-4 h-4 text-blue-500" />;
      case 'email':
        return <Mail className="w-4 h-4 text-red-500" />;
      default:
        return <FileText className="w-4 h-4 text-slate-500" />;
    }
  };

  const getSourceColor = (type: string) => {
    switch (type) {
      case 'drive': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'discord': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'calendar': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'email': return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div id="interactive-console-container" className="w-full max-w-5xl mx-auto">
      {/* Main Terminal Mockup Window - Frosted Glass */}
      <div className="relative rounded-2xl border border-slate-250 border-slate-200 shadow-2xl bg-white/50 backdrop-blur-xl overflow-hidden">
        {/* Window Top Bar (Mac style) - Frosted */}
        <div className="bg-white/60 backdrop-blur-md border-b border-slate-200/40 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-slate-300" />
            <span className="w-3 h-3 rounded-full bg-slate-300" />
            <span className="w-3 h-3 rounded-full bg-slate-300" />
            <span className="text-xs text-slate-450 font-mono ml-1.5 font-medium">clubbit-cabinet-os v1.2</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Active Channels OK
          </div>
        </div>

        {/* Split Side-by-Side Panel Layout */}
        <div className="flex flex-col md:flex-row min-h-[500px]">
          {/* Mock Dashboard Sidebar */}
          <div className="hidden md:flex flex-col w-56 bg-slate-50/50 border-r border-slate-200/30 p-4 space-y-5 flex-shrink-0 text-left font-sans text-xs">
            {/* Org Profile Header */}
            <div className="flex items-center gap-2 pb-3 mb-1 border-b border-slate-200/50">
              <div className="w-6.5 h-6.5 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold font-mono shadow-sm">C</div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-800 leading-none">SGA Board</span>
                <span className="text-[9px] font-mono text-slate-400 mt-0.5 font-semibold flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" /> Active Term
                </span>
              </div>
            </div>

            {/* Navigation Menu */}
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">workspace</span>
                <div className="mt-2 space-y-0.5">
                  <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-blue-50/70 border border-blue-100/30 text-blue-700 font-semibold cursor-pointer">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-[11px]">AI Assistant</span>
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100/50 font-medium cursor-pointer">
                    <div className="flex items-center gap-2">
                      <CheckSquare className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-[11px]">Active Tasks</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-slate-200/50 text-slate-500 leading-none">4</span>
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100/50 font-medium cursor-pointer">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-[11px]">Meetings</span>
                    </div>
                    <span className="text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 leading-none font-bold">14h</span>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100/50 font-medium cursor-pointer">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[11px]">Handoff Briefs</span>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">connected channels</span>
                <div className="mt-2 space-y-1 text-[10px] text-slate-500 font-sans">
                  <div className="flex items-center justify-between px-2.5 py-1 rounded-md">
                    <span className="flex items-center gap-1.5">
                      <FolderKanban className="w-3 h-3 text-emerald-600" /> Google Drive
                    </span>
                    <span className="text-[8px] font-mono text-emerald-600 font-bold">Synced</span>
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-1 rounded-md">
                    <span className="flex items-center gap-1.5">
                      <MessageSquare className="w-3 h-3 text-indigo-500" /> Discord Server
                    </span>
                    <span className="text-[8px] font-mono text-indigo-600 font-bold">Bot OK</span>
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-1 rounded-md">
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3 h-3 text-red-500" /> SGA Mail
                    </span>
                    <span className="text-[8px] font-mono text-slate-400">Linked</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer encryption tag */}
            <div className="pt-4 border-t border-slate-200/50 text-[9px] text-slate-400 leading-normal font-mono flex items-center gap-1 mt-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Platform Encrypted
            </div>
          </div>

          {/* Right Main Content Panel */}
          <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 flex flex-col justify-start text-left min-w-0">
            {/* Selector Pills INSIDE the Dashboard Content Panel */}
            <div className="flex flex-wrap gap-1.5 mb-2">
              {DEMO_QUERIES.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => triggerDemoSearch(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-250 cursor-pointer ${
                    activeQueryIndex === idx && !customQueryApplied
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                      : 'bg-white hover:bg-slate-50 text-slate-550 text-slate-500 border-slate-200 shadow-sm'
                  }`}
                >
                  {idx === 0 && '💰 Fundraiser Plan'}
                  {idx === 1 && '🤝 Corporate Outreach'}
                  {idx === 2 && '🤒 Officer Absence'}
                  {idx === 3 && '📂 Officer Transitions'}
                </button>
              ))}
            </div>

            <div className="border-t border-slate-200/30 pt-4">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono mb-3">INTELLIGENT QUERY BAR</h4>
              
              {/* Query Box Form */}
              <form onSubmit={handleCustomSubmit} className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTyping || isProcessing}
              placeholder="Ask anything about documents, tasks, or chats..."
              className="w-full pl-12 pr-12 py-4 rounded-xl border border-white/60 bg-white/30 backdrop-blur-sm hover:bg-white/45 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 font-medium placeholder-slate-405 placeholder-slate-400 transition-all text-sm sm:text-base pr-20"
            />
            <div className="absolute inset-y-2 right-2 flex items-center">
              <button 
                type="submit"
                disabled={!inputValue.trim() || isTyping || isProcessing}
                className="h-full px-4 rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm shadow-slate-900/10"
              >
                Query
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* AI Connection Grid (Real-time mapping loader) */}
          <AnimatePresence mode="wait">
            {isProcessing && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="py-12 flex flex-col items-center justify-center space-y-4 border border-dashed border-slate-200 rounded-xl bg-white/20 backdrop-blur-sm"
              >
                <div className="flex items-center gap-3">
                  {/* Google Drive Animating */}
                  <div className="p-2.5 rounded-full bg-emerald-500/10 border border-emerald-200 animate-bounce delay-100">
                    <FolderKanban className="w-5 h-5 text-emerald-600" />
                  </div>
                  {/* Plus Connect Path */}
                  <span className="font-mono text-slate-300 text-sm">✦</span>
                  {/* Gmail Thread Animating */}
                  <div className="p-2.5 rounded-full bg-red-500/10 border border-red-200 animate-bounce delay-200">
                    <Mail className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="font-mono text-slate-300 text-sm">✦</span>
                  {/* Discord Animating */}
                  <div className="p-2.5 rounded-full bg-indigo-500/10 border border-indigo-200 animate-bounce delay-300">
                    <MessageSquare className="w-5 h-5 text-indigo-600" />
                  </div>
                  <span className="font-mono text-slate-300 text-sm">✦</span>
                  {/* Google Calendar Animating */}
                  <div className="p-2.5 rounded-full bg-blue-500/10 border border-blue-200 animate-bounce delay-400">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 text-slate-700 font-semibold text-sm">
                    <Cpu className="w-4 h-4 text-blue-600 animate-spin" />
                    Connecting Knowledge Graph...
                  </div>
                  <p className="text-xs text-slate-450 mt-1">Cross-referencing Drive folder & executive Discord chats</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results Output Screen */}
          <AnimatePresence>
            {showResult && !isProcessing && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* AI Executive Summary Block - Frosted glass layer style */}
                <div className="glass-card-accent border-white/80 p-5 sm:p-6 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 text-blue-250">
                    <Sparkles className="w-16 h-16 opacity-10 stroke-[1.5]" />
                  </div>

                  <div className="flex items-center gap-2 mb-3.5">
                    <div className="p-1 animate-pulse bg-blue-500/10 rounded-md">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-xs font-bold text-blue-700 uppercase tracking-wider font-mono">CHIEF OF STAFF SYNTHESIS</span>
                  </div>

                  {/* Render content with bold tags parsed */}
                  <div className="text-slate-800 text-sm sm:text-base leading-relaxed font-sans space-y-4">
                    {currentData.summary.split('\n\n').map((paragraph, pIdx) => (
                      <p key={pIdx}>
                        {paragraph.split('**').map((part, partIdx) => 
                          partIdx % 2 === 1 ? (
                            <strong key={partIdx} className="font-semibold text-slate-950 bg-blue-100/60 px-1 py-0.5 rounded-sm">
                              {part}
                            </strong>
                          ) : (
                            part
                          )
                        )}
                      </p>
                    ))}
                  </div>

                  {/* Micro Indicators */}
                  <div className="mt-4 pt-3 border-t border-slate-200/50 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-350" /> Source Sync: <span className="text-slate-600 font-semibold">Real-Time</span></span>
                    <span className="flex items-center gap-1.5"><UserCheck className="w-3.5 h-3.5 text-slate-350" /> Accuracy: <span className="text-emerald-600 font-semibold">100% Verifiable</span></span>
                  </div>
                </div>

                {/* Citation Index Block */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2">
                    <CornerDownRight className="w-4 h-4 text-slate-350" />
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">KNOWLEDGE CITATIONS USED ({currentData.citations.length})</h5>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentData.citations.map((cite, cIdx) => (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: cIdx * 0.1 }}
                        key={cIdx} 
                        className="bg-white/40 backdrop-blur-sm border border-slate-200/50 rounded-xl p-4.5 hover:bg-white/60 transition-all flex flex-col justify-between hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full font-mono border ${getSourceColor(cite.type)}`}>
                              {cite.source}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-300" />
                              {cite.time}
                            </span>
                          </div>
                          <h6 className="font-semibold text-slate-900 text-xs sm:text-sm tracking-tight mb-2 flex items-center gap-1 font-mono">
                            {getSourceIcon(cite.type)}
                            {cite.title}
                          </h6>
                          <div className="bg-white/30 backdrop-blur-sm p-2.5 rounded-lg border border-slate-100 font-mono text-[10px] sm:text-xs text-slate-500 leading-relaxed italic relative">
                            "{cite.snippet}"
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  </div>

      {/* Trust Signpost */}
      <p className="text-center text-xs text-slate-400 mt-4 leading-normal font-medium font-mono">
        ✦ Click any trigger pill above or try entering keywords like <span className="text-slate-600 underline underline-offset-2">budget</span>, <span className="text-slate-600 underline underline-offset-2">outreach</span>, or <span className="text-slate-600 underline underline-offset-2">sick</span> to simulate live workspace searches.
      </p>
    </div>
  );
}
