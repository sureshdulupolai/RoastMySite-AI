import React from 'react';
import { Flame } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-[#020617] border-t border-[#1e293b]/70 py-12 px-6 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand block */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center text-white">
              <Flame className="w-4.5 h-4.5 fill-white/10" />
            </div>
            <span className="font-sans font-black tracking-tight text-base text-white">
              RoastMySite<span className="text-[#06b6d4]">.AI</span>
            </span>
          </div>
          <p className="text-xs font-sans text-slate-400 max-w-sm leading-relaxed mt-1">
            Enterprise website audits powered by deep-learning intelligence, custom AI providers configuration, and a massive dose of savage developer humor.
          </p>
          <span className="text-[10px] text-slate-500 font-sans mt-3">
            &copy; 2026 RoastMySite AI Inc. All rights reserved.
          </span>
        </div>

        {/* Links Column 1 */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-bold font-sans tracking-widest text-slate-300 uppercase">Features</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="#features" className="text-xs text-slate-400 hover:text-white transition-colors">AI Roast Critiques</a></li>
            <li><a href="#features" className="text-xs text-slate-400 hover:text-white transition-colors">SEO Audit Checklist</a></li>
            <li><a href="#features" className="text-xs text-slate-400 hover:text-white transition-colors">Responsiveness Scanner</a></li>
            <li><a href="#features" className="text-xs text-slate-400 hover:text-white transition-colors">Progress Progression</a></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-bold font-sans tracking-widest text-slate-300 uppercase">SaaS Enterprise</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="#pricing" className="text-xs text-slate-400 hover:text-white transition-colors">Pricing Options</a></li>
            <li><a href="#testimonials" className="text-xs text-slate-400 hover:text-white transition-colors">Developer Reviews</a></li>
            <li><span className="text-xs text-slate-500 cursor-not-allowed">FastAPI Backend (Future)</span></li>
            <li><span className="text-xs text-slate-500 cursor-not-allowed">API Sandbox Node</span></li>
          </ul>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
