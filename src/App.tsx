/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import InteractiveConsole from './components/InteractiveConsole';
import ProblemChaos from './components/ProblemChaos';
import FeatureShowcase from './components/FeatureShowcase';
import HowItWorks from './components/HowItWorks';
import OutcomeFeatures from './components/OutcomeFeatures';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import CorePillars from './components/CorePillars';
import TrustSection from './components/TrustSection';
import { PrivacyPage, TermsPage, SecurityPage, ContactPage } from './components/LegalPages';
import { ArrowRight, Sparkles, Play, ChevronRight, ShieldCheck } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

const screenshotVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.0,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.5
    }
  }
};

export default function App() {
  const [view, setView] = React.useState<'landing' | 'privacy' | 'terms' | 'security' | 'contact'>('landing');
  const [coords, setCoords] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // range: -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // range: -0.5 to 0.5
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
  };

  React.useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#privacy') setView('privacy');
      else if (hash === '#terms') setView('terms');
      else if (hash === '#security') setView('security');
      else if (hash === '#contact') setView('contact');
      else {
        setView('landing');
        // If hash is a real section id, scroll to it smoothly after small delay to let render
        if (hash && hash.startsWith('#') && hash.length > 1) {
          setTimeout(() => {
            const el = document.getElementById(hash.substring(1));
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      }
    };
    
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleScrollToWaitlist = () => {
    const element = document.getElementById('waitlist');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Render subpages if open
  if (view === 'privacy') {
    return <PrivacyPage onBack={() => { window.location.hash = ''; setView('landing'); }} />;
  }
  if (view === 'terms') {
    return <TermsPage onBack={() => { window.location.hash = ''; setView('landing'); }} />;
  }
  if (view === 'security') {
    return <SecurityPage onBack={() => { window.location.hash = ''; setView('landing'); }} />;
  }
  if (view === 'contact') {
    return <ContactPage onBack={() => { window.location.hash = ''; setView('landing'); }} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-600/10 selection:text-blue-700 relative overflow-hidden">
      
      {/* Frosted Gradient Background Accents */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-100 rounded-full blur-[120px] opacity-60 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-100px] w-[400px] h-[400px] bg-indigo-100 rounded-full blur-[100px] opacity-40 pointer-events-none" />
      <div className="absolute top-[45%] left-[-150px] w-[450px] h-[450px] bg-sky-100 rounded-full blur-[110px] opacity-40 pointer-events-none" />

      {/* Premium Header Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-8 sm:pt-28 sm:pb-12 bg-transparent">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        >
          
          {/* Animated Pitch Badge - Frosted Glass style */}
          <motion.div 
            variants={badgeVariants}
            className="inline-flex items-center space-x-2 bg-white/50 border border-slate-200/85 px-4 py-1.5 rounded-full mb-5 backdrop-blur-sm shadow-sm"
          >
            <span className="bg-blue-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">operating system</span>
            <span className="text-xs font-semibold text-slate-600">Built for modern student leaders</span>
          </motion.div>

          {/* Major Display Heading */}
          <motion.h1 
            variants={itemVariants}
            className="max-w-5xl mx-auto text-[40px] sm:text-[56px] lg:text-[64px] font-display font-bold text-slate-900 tracking-[0.015em] leading-[1.1] sm:leading-[1.05] mb-6"
          >
            <span className="block text-slate-900 mb-1 sm:mb-2 opacity-[0.98]">
              Run your organization
            </span>
            <span className="block text-[0.92em] text-transparent bg-clip-text bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-700">
              in one place.
            </span>
          </motion.h1>

          {/* Sophisticated Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="max-w-2xl mx-auto text-base sm:text-lg text-slate-500 font-medium leading-relaxed mb-3"
          >
            Clubbit combines planning, communication, task management, meetings, and AI-generated insights into one workspace built for student leaders.
          </motion.p>

          <motion.p 
            variants={itemVariants}
            className="max-w-xl mx-auto text-xs sm:text-sm text-slate-400/90 font-normal leading-relaxed mb-8"
          >
            Stop switching between Drive folder links, Gmail accounts, Discord threads, meeting notes, and endless task lists.
          </motion.p>

          {/* Action Row */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 max-w-sm mx-auto sm:max-w-none"
          >
            <button
              onClick={handleScrollToWaitlist}
              className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 hover:scale-[1.015] active:scale-[0.985] cursor-pointer"
            >
              Start Free
            </button>
            <button
              onClick={handleScrollToHowItWorks}
              className="w-full sm:w-auto bg-white border border-slate-200 text-slate-900 px-8 py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-slate-50 transition-all shadow-sm flex items-center justify-center gap-2 hover:scale-[1.015] active:scale-[0.985] cursor-pointer"
            >
              Watch Demo
            </button>
          </motion.div>

          {/* Central Interactive Console mockup */}
          <motion.div 
            variants={screenshotVariants}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative max-w-5xl mx-auto mt-6 -mb-32 sm:-mb-44 md:-mb-52 z-20"
            style={{
              transform: `perspective(1200px) rotateY(${coords.x * 6}deg) rotateX(${-coords.y * 6}deg)`,
              transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {/* Soft Glow behind the screenshot */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-blue-500/15 via-indigo-500/15 to-violet-500/15 rounded-3xl blur-2xl opacity-75 pointer-events-none" />
            
            <div className="relative group p-2 bg-white/45 border border-slate-200/80 backdrop-blur-md rounded-3xl shadow-2xl hover:shadow-[0_25px_60px_-15px_rgba(59,130,246,0.22)] transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none" />
              <InteractiveConsole />
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* Problem Chaos Section */}
      <ProblemChaos />

      {/* Solution Section (One Command Center) */}
      <FeatureShowcase />

      {/* Core Leadership Pillars */}
      <CorePillars />

      {/* How It Works (Stepper setup) */}
      <HowItWorks />

      {/* Outcome-focused Benefits (Bento style) */}
      <OutcomeFeatures />

      {/* Trust & Security Verification */}
      <TrustSection />

      {/* Social Proof (Student Testimonials) */}
      <Testimonials />

      {/* FAQ Accordions */}
      <FAQ />

      {/* Final Conversion CTA Footer */}
      <Footer />

    </div>
  );
}
