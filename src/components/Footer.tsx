import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, Mail, CheckCircle2, ArrowRight, Twitter, 
  Linkedin, Github, ShieldCheck, Heart, User 
} from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('President');
  const [clubName, setClubName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [waitlistNumber, setWaitlistNumber] = useState(1428);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Read from localStorage to check persistent status
    const isSignedUp = localStorage.getItem('clubbit_waitlist_signup');
    const position = localStorage.getItem('clubbit_waitlist_position');
    if (isSignedUp && position) {
      setSubmitted(true);
      setWaitlistNumber(parseInt(position));
    } else {
      // Simulate ticking baseline number
      const mockCounter = Math.floor(1420 + Math.random() * 20);
      setWaitlistNumber(mockCounter);
    }
  }, []);

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setTimeout(() => {
      const finalPosition = waitlistNumber + 1;
      setWaitlistNumber(finalPosition);
      localStorage.setItem('clubbit_waitlist_signup', email);
      localStorage.setItem('clubbit_waitlist_position', finalPosition.toString());
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  return (
    <footer id="waitlist" className="bg-slate-950 text-white pt-24 pb-12 relative overflow-hidden">
      {/* Visual background rings */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-25" />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Convergent CTA Block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden shadow-2xl mb-24"
        >
          <div className="absolute top-0 right-0 p-4 text-blue-500/10 pointer-events-none">
            <Sparkles className="w-32 h-32" />
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            <span className="text-[11px] uppercase tracking-widest font-mono text-blue-400 font-bold bg-blue-500/10 border border-blue-500/20 px-3.5 py-1 rounded-full">
              JOIN CLUBBIT TODAY
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-50 mt-4 leading-tight">
              Run your organization from one single place.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-medium">
              Stop searching. Start leading. Connect your tools and let Clubbit unify your institutional memories.
            </p>

            {/* Simulated signup confirmation */}
            {!submitted ? (
              <form onSubmit={handleWaitlistSubmit} className="space-y-4 max-w-md mx-auto pt-4 text-left">
                
                {/* Inputs Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5Col">
                    <label className="text-[10px] font-mono text-slate-400 font-bold uppercase">Organization Role</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-slate-200 p-2.5 rounded-xl font-sans text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    >
                      <option value="President">President / Coordinator</option>
                      <option value="Treasurer">Treasurer / Finance</option>
                      <option value="VP">Vice President</option>
                      <option value="Secretariat">Secretary / Admin</option>
                      <option value="Advisor">Club Advisor</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 font-bold uppercase">Club / Org Name</label>
                    <input
                      type="text"
                      required
                      value={clubName}
                      onChange={(e) => setClubName(e.target.value)}
                      placeholder="e.g. Bruin AI Club"
                      className="w-full bg-slate-950 border border-slate-800 text-slate-200 p-2.5 rounded-xl font-sans text-xs placeholder-slate-600 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email in Row */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
                    <Mail className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your campus or officer email..."
                    className="w-full pl-12 pr-32 py-3.5 bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 font-medium rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                  />
                  <div className="absolute right-1.5 inset-y-1.5">
                    <button 
                      type="submit"
                      disabled={loading}
                      className="h-full px-5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      {loading ? 'Processing...' : 'Start Free'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-slate-500 mt-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  Join <span className="text-slate-300 font-bold">{waitlistNumber}</span> student leaders already on the waitlist.
                </div>
              </form>
            ) : (
              <div className="bg-slate-950 border border-blue-500/15 p-6 rounded-2xl max-w-md mx-auto space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-slate-50 text-base">You are officially in the workspace queue!</h4>
                  <p className="text-xs text-slate-400 leading-normal mt-1.5">
                    We've registered your slot as **waitlist position #{waitlistNumber}**. We have sent a validation checklist to <span className="text-blue-400 font-mono underline">{email || 'your inbox'}</span> representing **{clubName || 'your student organization'}**.
                  </p>
                </div>
                <div className="pt-2.5 border-t border-slate-900 flex items-center justify-center gap-2.5 text-[10px] font-mono text-slate-500">
                  <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Authorized</span>
                  <span className="text-slate-700">|</span>
                  <span className="flex items-center gap-1"><User className="w-4 h-4 text-blue-500" /> {role} slot secure</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Footer Link Hub */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-12 border-t border-slate-800">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-blue-600 text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight">Clubbit</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The AI command center and chief of staff for campus associations, fraternities, ASB cabinets, and student departments. Built with absolute institutional memory.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-emerald-500 bg-emerald-500/5 px-3 py-1 rounded-full border border-emerald-550/15 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              All Systems Operational
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Organization OS</h5>
            <div className="flex flex-col gap-2 text-xs text-slate-400">
              <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              <a href="#solution" className="hover:text-white transition-colors">Platform Vision</a>
              <a href="#pillars" className="hover:text-white transition-colors">Our Pillars</a>
              <a href="#faq" className="hover:text-white transition-colors">Platform FAQ</a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Trust & Integrity</h5>
            <div className="flex flex-col gap-2 text-xs text-slate-400">
              <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#security" className="hover:text-white transition-colors">Security Infrastructure</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact Team</a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h5 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Stay connected</h5>
            <p className="text-xs text-slate-400 leading-relaxed">Join discussions or report suggestions directly to the team.</p>
            <div className="flex items-center gap-3 pt-1">
              <motion.a 
                whileHover={{ scale: 1.08, y: -2, rotate: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://x.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-900 border border-slate-850 hover:bg-slate-800 rounded-lg text-slate-350 hover:text-white transition-colors cursor-pointer"
              >
                <Twitter className="w-4 h-4" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.08, y: -2, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
                href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-900 border border-slate-850 hover:bg-slate-800 rounded-lg text-slate-350 hover:text-white transition-colors cursor-pointer"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.08, y: -2, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-900 border border-slate-850 hover:bg-slate-800 rounded-lg text-slate-350 hover:text-white transition-colors cursor-pointer"
              >
                <Github className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono gap-4">
          <p>© 2026 Clubbit. Sourced with honor for campus leaders.</p>
          <p className="flex items-center gap-1">Designed with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for institutional transparency</p>
        </div>
      </div>
    </footer>
  );
}
