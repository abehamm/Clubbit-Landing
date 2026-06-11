import React from 'react';
import { motion } from 'motion/react';
import { 
  CalendarRange, Compass, Shuffle, ArchiveRestore, 
  CheckCircle2
} from 'lucide-react';

export default function CorePillars() {
  const pillars = [
    {
      id: 'plan',
      num: '01',
      title: 'Plan',
      tagline: 'Establish your strategy.',
      icon: <CalendarRange className="w-5 h-5 text-blue-600" />,
      bullets: [
        'Organize central meeting notes.',
        'Establish event planning lists.',
        'Publish operational reference folders.',
      ],
      desc: 'Keep current objectives pristine. Clubbit tracks recurring meeting outlines and draft guidelines so every cabinet officer knows what is next on the roadmap.',
      glow: 'from-blue-500/10 to-transparent'
    },
    {
      id: 'coordinate',
      num: '02',
      title: 'Coordinate',
      tagline: 'Align your executive board.',
      icon: <Compass className="w-5 h-5 text-indigo-600" />,
      bullets: [
        'Delegate officer responsibilities.',
        'Track timeline checklists dynamically.',
        'Automate repeating tasks with zero sheets.',
      ],
      desc: 'No more manual status reminders. Assign key results and let Clubbit observe check-ins, warning about oncoming milestones in private dashboard alerts.',
      glow: 'from-indigo-500/10 to-transparent'
    },
    {
      id: 'understand',
      num: '03',
      title: 'Understand',
      tagline: 'Navigate daily metrics with clarity.',
      icon: <Shuffle className="w-5 h-5 text-violet-600" />,
      bullets: [
        'See what changed while you were away.',
        'Spot critical details needing review.',
        'Clarify who owns outstanding roles.',
      ],
      desc: 'Receive automated daily executive briefings summarizing decision history, so you can guide the operations with complete situational clarity.',
      glow: 'from-violet-500/10 to-transparent'
    },
    {
      id: 'remember',
      num: '04',
      title: 'Remember',
      tagline: 'Preserve your institutional brain.',
      icon: <ArchiveRestore className="w-5 h-5 text-emerald-600" />,
      bullets: [
        'Maintain legacy officer directories.',
        'Preserve key contacts and sponsor details.',
        'Index absolute chronological resolutions.',
      ],
      desc: 'Ensure years of achievements persist after graduation. Give future student boards 1-click access to historic planning folders and playbook briefs.',
      glow: 'from-emerald-500/10 to-transparent'
    }
  ];

  return (
    <section id="pillars" className="py-24 bg-white relative overflow-hidden border-b border-slate-200/50">
      {/* Background soft blurred spheres */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-100 rounded-full blur-[140px] pointer-events-none opacity-40 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-slate-50 rounded-full blur-[100px] pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-[11px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            OUR ARCHITECTURE
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 mt-4 leading-tight mb-6">
            Everything leaders need. One workspace.
          </h2>
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto font-sans leading-relaxed">
            Four powerful execution pillars working together to bring complete operational order to your campus organization.
          </p>
        </motion.div>

        {/* 4-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div 
              key={pillar.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group bg-slate-50/50 border border-slate-200/60 hover:bg-white hover:border-blue-500/30 rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:shadow-xl relative overflow-hidden transition-colors duration-300"
            >
              {/* Dynamic subtle glow on top of card */}
              <div className={`absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br ${pillar.glow} rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-900">
                    {pillar.icon}
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400 tracking-wider">
                    {pillar.num}
                  </span>
                </div>

                <h3 className="font-display font-bold text-slate-900 text-xl tracking-tight mb-1">
                  {pillar.title}
                </h3>
                <p className="text-xs font-semibold text-blue-600 mb-4 font-mono uppercase tracking-wide">
                  {pillar.tagline}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed font-sans mb-6">
                  {pillar.desc}
                </p>
              </div>

              <div className="border-t border-slate-200/60 pt-4 mt-auto">
                <ul className="space-y-2">
                  {pillar.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-2 text-[11px] text-slate-600 font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
