import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/landingData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-[11px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            QUESTIONS & ANSWER
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mt-4 leading-tight">
            Frequently asked questions
          </h2>
          <p className="text-slate-500 text-sm mt-2 font-sans">
            Everything you need to know about implementing Clubbit on your campus chapter.
          </p>
        </motion.div>

        {/* Accordions */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                className={`border rounded-2xl transition-all duration-300 ${
                  isOpen 
                    ? 'border-blue-500/30 bg-white/60 backdrop-blur-md shadow-md' 
                    : 'border-white/60 bg-white/40 backdrop-blur-md hover:bg-white/60 shadow-sm'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`w-4.5 h-4.5 flex-shrink-0 transition-colors duration-300 ${isOpen ? 'text-blue-500' : 'text-slate-400'}`} />
                    <span className="font-display font-semibold text-sm sm:text-base text-slate-900 leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className="p-1 rounded-lg border border-slate-205 border-slate-200/40 bg-white/50 backdrop-blur-sm shadow-sm flex-shrink-0">
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                    </motion.div>
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-500 leading-relaxed font-sans border-t border-slate-200/40">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
