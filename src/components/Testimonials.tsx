import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/landingData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-100/30 border-t border-slate-200/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[11px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            SOCIAL PROOF
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 mt-4 leading-tight mb-4">
            Adopted by leading student associations.
          </h2>
          <p className="text-slate-500 max-w-md mx-auto text-sm sm:text-base leading-relaxed font-sans">
            See how board presidents, ASB treasurers, and operations officers manage their communities without the administrative friction.
          </p>
        </motion.div>

        {/* Testimonials Stack */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white/45 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-8 hover:border-white/90 hover:bg-white/60 shadow-sm flex flex-col justify-between hover:shadow-md relative transition-colors"
            >
              <Quote className="absolute top-6 right-8 text-blue-500/10 w-12 h-12 stroke-[1.5]" />
              
              <div>
                {/* Visual Stars */}
                <div className="flex gap-1.5 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 font-sans text-xs sm:text-sm leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-200 to-indigo-100 border border-slate-200/50 flex items-center justify-center font-display font-bold text-slate-700 text-sm select-none">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-sm">{t.author}</h4>
                  <p className="text-[11px] text-slate-400 font-medium font-mono">{t.role} • <span className="text-slate-600">{t.org}</span></p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logo cloud mimicking Cluely / Linear style */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="mt-20 pt-12 border-t border-slate-200/50 text-center"
        >
          <p className="text-xs uppercase tracking-widest font-mono text-slate-400 font-bold mb-6">TRUSTED BY OFFICERS AT CAMPUS CHAPTERS NATIONWIDE</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-display font-bold text-sm tracking-tight text-slate-700 font-mono">ASB COUNCIL</span>
            <span className="font-display font-bold text-sm tracking-tight text-slate-700 font-mono">SWE CAMPUS</span>
            <span className="font-display font-bold text-sm tracking-tight text-slate-700 font-mono">ALPHA KAPPA PSI</span>
            <span className="font-display font-bold text-sm tracking-tight text-slate-700 font-mono">CAMPUS CONSULTING</span>
            <span className="font-display font-bold text-sm tracking-tight text-slate-700 font-mono">BRUIN ROBOTICS</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
