import React, { useState } from 'react';
import { useReport } from '../../context/ReportContext';
import { Sidebar } from '../../components/layout/Sidebar';
import { GlassCard } from '../../components/ui/GlassCard';
import { ScoreMeter } from '../../components/ui/ScoreMeter';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { Globe, Cpu, Sparkles, Copy, ArrowRight, ShieldAlert } from 'lucide-react';

export function Compare() {
  const { runComparison, compareData, loading } = useReport();
  const [urlA, setUrlA] = useState('');
  const [urlB, setUrlB] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!urlA.trim() || !urlB.trim()) return;
    runComparison(urlA.trim(), urlB.trim());
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex text-white font-sans overflow-hidden">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex flex-col gap-6 no-scrollbar min-w-0">
        
        {/* Top bar */}
        <div className="flex flex-col bg-[#0f172a]/30 p-4 border border-[#1e293b]/50 rounded-2xl flex-shrink-0">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Compare Domains</div>
          <h1 className="text-xl font-extrabold tracking-tight mt-1 flex items-center gap-2">
            <Copy className="w-5 h-5 text-[#8b5cf6]" />
            <span>AI Roast Battle Arena</span>
          </h1>
        </div>

        {/* Input Form Card */}
        <GlassCard hover={false} className="border-[#1e293b]/60 flex-shrink-0">
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-grow w-full">
              <Input
                id="compare-url-a"
                type="text"
                placeholder="e.g. apple.com"
                label="Website A URL"
                value={urlA}
                onChange={(e) => setUrlA(e.target.value)}
                icon={<Globe className="w-4 h-4 text-slate-500" />}
                required
              />
            </div>
            
            <div className="hidden md:flex text-slate-600 font-sans font-bold text-xs uppercase self-center pb-3">vs</div>
            
            <div className="flex-grow w-full">
              <Input
                id="compare-url-b"
                type="text"
                placeholder="e.g. google.com"
                label="Website B URL"
                value={urlB}
                onChange={(e) => setUrlB(e.target.value)}
                icon={<Globe className="w-4 h-4 text-slate-500" />}
                required
              />
            </div>
            
            <Button
              type="submit"
              variant="primary"
              loading={loading}
              className="h-11 shadow-lg shadow-violet-500/20 w-full md:w-auto flex-shrink-0"
            >
              <span>Fight!</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </GlassCard>

        {/* Loading logs sweep */}
        {loading ? (
          <div className="flex-grow flex flex-col items-center justify-center p-12 text-center">
            <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-[#8b5cf6]/30 border-t-[#8b5cf6] animate-spin" />
              <Cpu className="w-8 h-8 text-[#06b6d4] animate-pulse" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Simulating Roast Battle...</h3>
            <p className="text-xs text-slate-400 max-w-xs">Aggregating visual screenshot DOMs and compiling competitive critiques.</p>
          </div>
        ) : compareData ? (
          <div className="flex flex-col gap-6 animate-fade-in w-full min-w-0">
            
            {/* Winner panel banner */}
            <GlassCard hover={false} glow className="border-[#8b5cf6]/30 p-6 flex flex-col items-center text-center bg-gradient-to-tr from-violet-950/25 via-[#0f172a] to-cyan-950/15">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/10 text-[#06b6d4] text-[10px] font-black uppercase tracking-wider mb-4 animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Winner declared</span>
              </div>
              <h2 className="text-xl md:text-2xl font-black text-white leading-tight">
                {compareData.winner === 'Tie' ? "It's a Draw!" : `${compareData.winner} Wins the Roast Battle!`}
              </h2>
              <p className="text-sm font-sans font-medium text-slate-300 max-w-2xl mt-4 leading-relaxed italic">
                "{compareData.commentary}"
              </p>
            </GlassCard>

            {/* Side-by-side Premium Browser Mockups */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full min-w-0">
              
              {/* Site A Browser */}
              <GlassCard hover={false} className="flex flex-col p-0 overflow-hidden border-[#1e293b]/70 bg-[#020617]/50 shadow-2xl relative min-w-0">
                {/* Browser bar */}
                <div className="bg-[#0f172a] px-4 py-2 border-b border-[#1e293b] flex items-center justify-between text-[8px] font-mono text-slate-500 select-none">
                  <div className="flex gap-1.5 items-center flex-shrink-0">
                    <span className="w-2 h-2 rounded-full bg-rose-500/60"></span>
                    <span className="w-2 h-2 rounded-full bg-amber-500/60"></span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500/60"></span>
                  </div>
                  <span className="truncate max-w-[150px] bg-[#020617] px-3 py-0.5 rounded border border-[#1e293b]/50">
                    {compareData.siteA.url}
                  </span>
                  <span className="text-[10px] font-sans font-black text-[#8b5cf6]">{compareData.siteA.score} PTS</span>
                </div>
                
                {/* Score gauge & screenshot deck */}
                <div className="p-6 flex flex-col md:flex-row gap-6 items-center justify-center min-h-[220px]">
                  <ScoreMeter score={compareData.siteA.score} size={110} />
                  <div 
                    style={{ minHeight: '130px', height: '130px' }}
                    className="flex-1 w-full rounded-xl overflow-hidden border border-[#1e293b] relative"
                  >
                    <img src={compareData.siteA.screenshot} alt="A screenshot preview" className="w-full h-full object-cover" />
                  </div>
                </div>
              </GlassCard>

              {/* Site B Browser */}
              <GlassCard hover={false} className="flex flex-col p-0 overflow-hidden border-[#1e293b]/70 bg-[#020617]/50 shadow-2xl relative min-w-0">
                {/* Browser bar */}
                <div className="bg-[#0f172a] px-4 py-2 border-b border-[#1e293b] flex items-center justify-between text-[8px] font-mono text-slate-500 select-none">
                  <div className="flex gap-1.5 items-center flex-shrink-0">
                    <span className="w-2 h-2 rounded-full bg-rose-500/60"></span>
                    <span className="w-2 h-2 rounded-full bg-amber-500/60"></span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500/60"></span>
                  </div>
                  <span className="truncate max-w-[150px] bg-[#020617] px-3 py-0.5 rounded border border-[#1e293b]/50">
                    {compareData.siteB.url}
                  </span>
                  <span className="text-[10px] font-sans font-black text-[#06b6d4]">{compareData.siteB.score} PTS</span>
                </div>
                
                {/* Score gauge & screenshot deck */}
                <div className="p-6 flex flex-col md:flex-row gap-6 items-center justify-center min-h-[220px]">
                  <ScoreMeter score={compareData.siteB.score} size={110} />
                  <div 
                    style={{ minHeight: '130px', height: '130px' }}
                    className="flex-1 w-full rounded-xl overflow-hidden border border-[#1e293b] relative"
                  >
                    <img src={compareData.siteB.screenshot} alt="B screenshot preview" className="w-full h-full object-cover" />
                  </div>
                </div>
              </GlassCard>

            </div>

            {/* Battle Matrix Matrix list */}
            <GlassCard hover={false} className="border-[#1e293b]/60 overflow-hidden p-0 flex-shrink-0">
              <div className="p-4 bg-slate-900/60 border-b border-[#1e293b] flex justify-between items-center">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-300">Battle Audit Matrix</span>
                <span className="text-[9px] font-bold text-slate-500 uppercase font-mono">Comparison log</span>
              </div>
              
              <div className="flex flex-col font-sans text-xs">
                {/* Header row */}
                <div className="grid grid-cols-3 bg-[#020617] p-3 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-[#1e293b] select-none">
                  <div>Metric Segment</div>
                  <div className="truncate">{compareData.siteA.url}</div>
                  <div className="truncate">{compareData.siteB.url}</div>
                </div>

                {/* Score */}
                <div className="grid grid-cols-3 p-3.5 border-b border-[#1e293b]/30 font-semibold items-center">
                  <div className="text-slate-400">Design Score</div>
                  <div className={compareData.siteA.score >= compareData.siteB.score ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
                    {compareData.siteA.score}/100
                  </div>
                  <div className={compareData.siteB.score >= compareData.siteA.score ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
                    {compareData.siteB.score}/100
                  </div>
                </div>

                {/* Performance */}
                <div className="grid grid-cols-3 p-3.5 border-b border-[#1e293b]/30 font-semibold items-center">
                  <div className="text-slate-400">FCP load time</div>
                  <div className="text-slate-300">{compareData.siteA.performance.fcp}</div>
                  <div className="text-slate-300">{compareData.siteB.performance.fcp}</div>
                </div>

                {/* SEO */}
                <div className="grid grid-cols-3 p-3.5 border-b border-[#1e293b]/30 font-semibold items-center">
                  <div className="text-slate-400">SEO active alerts</div>
                  <div className="text-slate-300">{compareData.siteA.seoIssues.length} issues</div>
                  <div className="text-slate-300">{compareData.siteB.seoIssues.length} issues</div>
                </div>

                {/* Mood */}
                <div className="grid grid-cols-3 p-3.5 font-semibold items-center">
                  <div className="text-slate-400">Design Mood</div>
                  <div className="text-slate-300 font-mono">{compareData.siteA.mood}</div>
                  <div className="text-slate-300 font-mono">{compareData.siteB.mood}</div>
                </div>
              </div>
            </GlassCard>

          </div>
        ) : (
          <EmptyState
            title="Start Roast Battle"
            description="Submit two URL paths to compare scores, layout structures, loading benchmarks, and declare the winner."
            icon={<Copy className="w-8 h-8 text-[#8b5cf6]" />}
          />
        )}

      </main>
    </div>
  );
}

export default Compare;
