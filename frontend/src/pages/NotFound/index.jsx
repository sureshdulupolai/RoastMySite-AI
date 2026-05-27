import React from 'react';
import { Link } from 'react-router-dom';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/common/Button';
import { Flame, Compass, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex items-center justify-center p-6 font-sans relative overflow-hidden text-white">
      {/* Background glowing decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-rose-500/10 to-transparent blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md flex flex-col gap-6 z-10 text-center">
        <GlassCard hover={false} glow className="p-8 border-rose-500/20 shadow-2xl flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-rose-950/30 border border-rose-500/20 flex items-center justify-center text-rose-500 mb-6 shadow-lg shadow-rose-500/10">
            <Flame className="w-8 h-8 fill-rose-500/10 animate-bounce" />
          </div>
          
          <h1 className="text-4xl font-black font-mono text-white tracking-tight leading-none mb-2">404</h1>
          <h2 className="text-base font-bold text-slate-300 font-sans mb-3">Audited path not found</h2>
          
          <p className="text-xs font-sans text-slate-400 max-w-xs mx-auto mb-8 leading-relaxed">
            "Your website isn't the only thing that's completely broken today. The page you are looking for has either been roasted out of existence or never existed in the first place." 😭
          </p>

          <Link to="/" className="w-full">
            <Button
              variant="glass"
              className="w-full border-rose-500/20 text-rose-300 hover:text-white hover:bg-rose-500/10 flex items-center justify-center gap-2 h-11"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Safety</span>
            </Button>
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}

export default NotFound;
