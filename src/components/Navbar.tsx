import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Menu, X, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      id="main-nav"
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/60 backdrop-blur-md border-white/40 shadow-sm py-3'
          : 'bg-white/30 backdrop-blur-sm border-white/20 py-4.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-sm shadow-blue-500/25 text-white transition-transform group-hover:scale-[1.03]">
              <Sparkles className="w-5 h-5" />
              <div className="absolute inset-0 rounded-xl bg-blue-600 animate-ping opacity-0 group-hover:opacity-10 duration-1000" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-xl tracking-tight text-slate-900">Clubbit</span>
                <span className="text-[10px] bg-slate-100 text-slate-600 border border-slate-200 px-1.5 py-0.5 rounded-full font-medium font-mono">
                  BETA
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide uppercase hidden sm:block">AI COMMAND CENTER</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('problem')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer relative group py-1"
            >
              The Chaos
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-350 group-hover:w-full" />
            </button>
            <button
              onClick={() => scrollToSection('solution')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer relative group py-1"
            >
              Solutions
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-350 group-hover:w-full" />
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer relative group py-1"
            >
              How It Works
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-350 group-hover:w-full" />
            </button>
            <button
              onClick={() => scrollToSection('features')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer relative group py-1"
            >
              Benefits
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-350 group-hover:w-full" />
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer relative group py-1"
            >
              FAQs
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-350 group-hover:w-full" />
            </button>
          </nav>

          {/* Desktop Call to Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors px-3 py-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              Watch Demo
            </button>
            <button
              onClick={() => scrollToSection('waitlist')}
              className="relative group overflow-hidden bg-slate-950 text-white text-sm font-semibold px-4.5 py-2.5 rounded-xl hover:bg-slate-900 transition-all shadow-md shadow-slate-950/10 hover:shadow-lg cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Start Free
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900 p-1.5 rounded-lg border border-slate-200/60 bg-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-slate-200 px-4 py-6 space-y-4 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex flex-col gap-3">
            <button
              onClick={() => scrollToSection('problem')}
              className="text-left py-2 px-3 hover:bg-slate-50 rounded-lg text-slate-700 font-medium"
            >
              The Chaos
            </button>
            <button
              onClick={() => scrollToSection('solution')}
              className="text-left py-2 px-3 hover:bg-slate-50 rounded-lg text-slate-700 font-medium"
            >
              Solutions
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-left py-2 px-3 hover:bg-slate-50 rounded-lg text-slate-700 font-medium"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('features')}
              className="text-left py-2 px-3 hover:bg-slate-50 rounded-lg text-slate-700 font-medium"
            >
              Benefits
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-left py-2 px-3 hover:bg-slate-50 rounded-lg text-slate-700 font-medium"
            >
              FAQs
            </button>
          </div>
          <hr className="border-slate-100" />
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="text-center w-full py-3 border border-slate-200 rounded-lg text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              Watch Demo
            </button>
            <button
              onClick={() => scrollToSection('waitlist')}
              className="text-center w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              Start Free
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </motion.header>
  );
}
