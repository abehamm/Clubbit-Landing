import React from 'react';
import { 
  Shield, FileText, Lock, Mail, ArrowLeft, Sparkles, 
  CheckCircle2, Send, Check
} from 'lucide-react';

interface LegalPageProps {
  onBack: () => void;
}

export function PrivacyPage({ onBack }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Visual background rings */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-indigo-100/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <button 
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="bg-white/40 border border-white/60 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-200/50">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-105 border-blue-100 shadow-sm">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                Legal Readiness
              </span>
              <h1 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight mt-1">
                Privacy Policy
              </h1>
            </div>
          </div>

          <div className="space-y-6 text-slate-600 text-sm leading-relaxed font-sans">
            <p className="text-slate-900 font-medium">
              Last Updated: June 8, 2026
            </p>
            <p>
              At Clubbit, we are committed to hosting and security for student organization metadata. This Privacy Policy outlines how your team information is retrieved, protected, and referenced to power your private organizational assistant experience.
            </p>
            
            <h2 className="text-slate-950 font-display font-semibold text-lg tracking-tight mt-8">
              1. Information We Access
            </h2>
            <p>
              Clubbit only retrieves information you explicitly grant read-only access to when linking tools. This includes:
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li><strong>Google Workspace</strong>: Sourced metadata from marked Drive folder structures, Gmail threads, and Google Calendar events.</li>
              <li><strong>Discord</strong>: Team communications inside designated server channels authorized via our official bot integration.</li>
              <li><strong>Account registration</strong>: High-level name and professional board email representing your student chapter.</li>
            </ul>

            <h2 className="text-slate-950 font-display font-semibold text-lg tracking-tight mt-8">
              2. How Your Data is Protected
            </h2>
            <p>
              We prioritize institutional confidentiality. Your organization's files, meeting transcripts, or chat records are never used to train standard public foundational AI models. All knowledge embeddings are compartmentalized inside secure sandboxes utilizing high-grade AES-256 encryption protocol.
            </p>

            <h2 className="text-slate-950 font-display font-semibold text-lg tracking-tight mt-8">
              3. Absolute User Control
            </h2>
            <p>
              You can instantly revoke authorization or disconnect any integrated stream directly from your Settings dashboard. Doing so immediately purges associated index files from our servers.
            </p>

            <div className="bg-blue-50/50 rounded-2xl border border-blue-200/30 p-4 mt-8 flex gap-3 text-xs text-blue-800">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span>
                Clubbit is designed to safely improve internal visibility and execution without selling or distributing student data.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TermsPage({ onBack }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Visual background rings */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-indigo-100/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <button 
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="bg-white/40 border border-white/60 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-200/50">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-105 border-blue-100 shadow-sm">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                Legal Readiness
              </span>
              <h1 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight mt-1">
                Terms of Service
              </h1>
            </div>
          </div>

          <div className="space-y-6 text-slate-600 text-sm leading-relaxed font-sans">
            <p className="text-slate-900 font-medium">
              Last Updated: June 8, 2026
            </p>
            <p>
              Welcome to Clubbit. By accessing or integrating your organization with our platform, you agree to these Terms of Service.
            </p>

            <h2 className="text-slate-950 font-display font-semibold text-lg tracking-tight mt-8">
              1. Intended Use and Account Setup
            </h2>
            <p>
              Clubbit is provided as a unified productivity command center designed to help student organizations stay organized. You are responsible for ensuring that you have authority from your student cabinet or association prior to conducting folder or channel synchronizations.
            </p>

            <h2 className="text-slate-950 font-display font-semibold text-lg tracking-tight mt-8">
              2. Service Delivery
            </h2>
            <p>
              We supply AI-generated insights, outcome summaries, and search indexes based on your connected streams. While we strive to ensure high uptime and helpful responses, details may occasionally require verification of original sources directly linked in your citations.
            </p>

            <h2 className="text-slate-950 font-display font-semibold text-lg tracking-tight mt-8">
              3. User Restrictions
            </h2>
            <p>
              You may not leverage the platform for unauthorized, harmful, or illegal data indexing. Any abusive behavior can result in immediate access termination.
            </p>

            <div className="bg-blue-50/50 rounded-2xl border border-blue-200/30 p-4 mt-8 flex gap-3 text-xs text-blue-800">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span>
                These playbooks are governed to safely transition roles while respecting community guidelines.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SecurityPage({ onBack }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Visual background rings */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-indigo-100/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <button 
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="bg-white/40 border border-white/60 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-200/50">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-105 border-blue-100 shadow-sm">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                Security Callout
              </span>
              <h1 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight mt-1">
                Security Infrastructure
              </h1>
            </div>
          </div>

          <div className="space-y-6 text-slate-600 text-sm leading-relaxed font-sans">
            <p className="text-slate-900 font-medium">
              Built for Student Trust
            </p>
            <p>
              When leading organizations, your files contain private lists, sponsor negotiations, and event targets. We designed Clubbit to offer enterprise-grade boundaries in a simple student workspace.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="p-5 rounded-2xl bg-white border border-slate-200">
                <h3 className="font-display font-bold text-slate-900 text-base mb-1">Under Your Control</h3>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  Decide exactly which Google Folders or Discord channels our integrations can view. Revoke tokens anytime with a simple instant disconnect option.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-slate-200">
                <h3 className="font-display font-bold text-slate-900 text-base mb-1">Source-Cited AI</h3>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  Clubbit does not make up claims. Every generated answer points to a verifiable link back to your Drive spreadsheets, mail threads, or minutes.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-slate-200">
                <h3 className="font-display font-bold text-slate-900 text-base mb-1">Encrypted & Compartmentalized</h3>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  We isolate credentials and cache files utilizing modern containerization sandboxes. All data transit happens using HTTPS, with databases covered by SSL.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-slate-200">
                <h3 className="font-display font-bold text-slate-900 text-base mb-1">Never Publicly Shared</h3>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  Your minutes, rosters, or sponsorship files are secure. We never publish materials or sell student analytics to advertising groups.
                </p>
              </div>
            </div>

            <h2 className="text-slate-950 font-display font-semibold text-lg tracking-tight mt-8">
              Why leadership networks trust Clubbit:
            </h2>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2 text-slate-600">
                <Check className="w-4 h-4 text-blue-500" /> Connected tools stay entirely under your control.
              </li>
              <li className="flex items-center gap-2 text-slate-600">
                <Check className="w-4 h-4 text-blue-500" /> AI answers explicitly reference exact source files.
              </li>
              <li className="flex items-center gap-2 text-slate-600">
                <Check className="w-4 h-4 text-blue-500" /> Organization documents are never publicly indexed or shared.
              </li>
              <li className="flex items-center gap-2 text-slate-600">
                <Check className="w-4 h-4 text-blue-500" /> Secure OAuth endpoints prevent exposing passwords.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage({ onBack }: LegalPageProps) {
  const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Visual background rings */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-indigo-100/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-xl mx-auto relative z-10">
        <button 
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="bg-white/40 border border-white/60 backdrop-blur-xl rounded-3xl p-8 sm:p-10 shadow-xl">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-200/50">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-105 border-blue-100 shadow-sm">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-mono text-blue-600 font-bold bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                Get In Touch
              </span>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight mt-1">
                Contact Team
              </h1>
            </div>
          </div>

          {success ? (
            <div className="p-6 bg-emerald-50/50 border border-emerald-500/20 rounded-2xl space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 text-lg">Message Received!</h3>
                <p className="text-xs text-slate-500 mt-1 font-sans leading-relaxed">
                  Thanks for reaching out. A Clubbit community representative will email you back within 24 hours.
                </p>
              </div>
              <button 
                onClick={() => setSuccess(false)}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline mt-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-[10px] font-mono text-slate-500 font-semibold uppercase tracking-wider mb-1.5">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Elena Markova"
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 text-slate-850 placeholder-slate-405 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-500 font-semibold uppercase tracking-wider mb-1.5">Officer / Campus Email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. elena@mit.edu"
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 text-slate-850 placeholder-slate-405 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-500 font-semibold uppercase tracking-wider mb-1.5">What can we help you solve?</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Ask and discuss early campus onboarding, secure integrations, or suggest feature inputs..."
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 text-slate-850 placeholder-slate-405 focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all leading-relaxed"
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full py-3.5 mt-2 bg-blue-600 text-white font-semibold text-sm rounded-xl cursor-pointer hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Sending...' : 'Send Message'} <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
