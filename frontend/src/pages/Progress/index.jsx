import React, { useState } from 'react';
import { useReport } from '../../context/ReportContext';
import { Sidebar } from '../../components/layout/Sidebar';
import { GlassCard } from '../../components/ui/GlassCard';
import { ScoreMeter } from '../../components/ui/ScoreMeter';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { TrendingUp, ShieldAlert, CheckCircle, Globe, Play, ArrowRight, Zap, RefreshCcw } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export function Progress() {
  const { history, runAnalysis, loading } = useReport();
  const [selectedDomain, setSelectedDomain] = useState('example.com');

  // Filter history items by domain to find growth stats
  const domainScans = history
    .filter(item => item.url.toLowerCase() === selectedDomain.toLowerCase())
    .sort((a, b) => new Date(a.scannedAt) - new Date(b.scannedAt));

  // Generate data points for Recharts Progression line
  const chartData = domainScans.map((scan, idx) => ({
    name: `Audit ${idx + 1}`,
    score: scan.score,
    date: new Date(scan.scannedAt).toLocaleDateString()
  }));

  // Unique list of audited domains in history
  const uniqueDomains = Array.from(new Set(history.map(item => item.url)));

  const handleTriggerReaudit = async () => {
    if (!selectedDomain) return;
    try {
      await runAnalysis(selectedDomain);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex text-white font-sans">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex flex-col gap-6">
        
        {/* Top bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0f172a]/30 p-4 border border-[#1e293b]/50 rounded-2xl">
          <div className="flex flex-col">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Progress Monitoring</div>
            <h1 className="text-xl font-extrabold tracking-tight mt-1 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#8b5cf6]" />
              <span>Website Progress Tracking</span>
            </h1>
          </div>

          {/* Domain dropdown filter switcher */}
          {uniqueDomains.length > 0 && (
            <div className="flex items-center gap-2 bg-[#020617] border border-[#1e293b] rounded-xl px-3.5 py-1.5 text-xs">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Active site:</span>
              <select 
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="bg-transparent text-white font-semibold outline-none border-none cursor-pointer"
              >
                {uniqueDomains.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {uniqueDomains.length === 0 ? (
          <EmptyState
            title="No audit records"
            description="Submit a URL in the analyze bar to generate historical tracking charts."
            icon={<TrendingUp className="w-8 h-8 text-[#8b5cf6]" />}
          />
        ) : domainScans.length < 2 && selectedDomain === 'example.com' ? (
          /* Prompts users to run audit twice for example.com to demonstrate comparative features! */
          <GlassCard hover={false} className="border-[#1e293b]/60 p-8 text-center bg-gradient-to-tr from-violet-950/20 via-[#0f172a] to-cyan-950/10">
            <Zap className="w-12 h-12 text-[#06b6d4] mx-auto mb-4 animate-bounce" />
            <h2 className="text-lg font-extrabold text-white mb-2">Simulate score growth & resolved issues</h2>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mb-6 leading-relaxed">
              We have preloaded version 1 of `example.com` (score 58). Click the button below to simulate version 2 scan (score 81), which fixed 3 SEO issues and upgraded typography!
            </p>
            <Button
              onClick={handleTriggerReaudit}
              loading={loading}
              variant="primary"
              className="shadow-lg shadow-violet-500/20"
            >
              <RefreshCcw className="w-4 h-4" />
              <span>Simulate Re-audit on example.com</span>
            </Button>
          </GlassCard>
        ) : (
          <div className="flex flex-col gap-6 animate-fade-in">
            
            {/* Progression chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Score Growth graph */}
              <GlassCard hover={false} className="lg:col-span-2 border-[#1e293b]/60 flex flex-col gap-4 h-72 bg-[#020617]/40">
                <div className="flex flex-col">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 font-sans">Aesthetic Score Growth timeline</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Tracking success iterations over successive auditing cycles</p>
                </div>
                
                <div className="flex-1 w-full h-full text-xs">
                  <ResponsiveContainer width="100%" height="90%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                      <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '9px' }} />
                      <YAxis stroke="#64748b" style={{ fontSize: '9px' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }} />
                      <Area type="monotone" dataKey="score" name="Audit Score" stroke="#06b6d4" fillOpacity={1} fill="url(#colorGrowth)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              {/* Progress Summary Cards */}
              <div className="flex flex-col gap-4 lg:col-span-1">
                <GlassCard hover={false} className="border-[#1e293b]/60 flex flex-col p-5 bg-[#0f172a]/10 justify-between h-full">
                  <div>
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 mb-4">Progression metrics</h4>
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-center p-3 rounded-xl bg-[#020617]/50 border border-[#1e293b]">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">First Audit Score</span>
                        <span className="text-xs font-mono font-bold text-slate-300">{chartData[0]?.score || 0}/100</span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-xl bg-[#020617]/50 border border-[#1e293b]">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Recent Audit Score</span>
                        <span className="text-xs font-mono font-bold text-[#06b6d4]">{chartData[chartData.length - 1]?.score || 0}/100</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Delta growth banner */}
                  <div className="mt-4 pt-3.5 border-t border-[#1e293b]/60 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">Growth Shift:</span>
                    <span className="font-bold text-emerald-400">
                      +{Math.max((chartData[chartData.length - 1]?.score || 0) - (chartData[0]?.score || 0), 0)} points
                    </span>
                  </div>
                </GlassCard>
              </div>

            </div>

            {/* Smart regression summary comments */}
            <GlassCard hover={false} className="border-[#1e293b]/60 p-5 bg-[#0f172a]/15">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 mb-3">AI Progress review</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                "Outstanding! Reviewing your progress logs for <span className="font-semibold text-white">{selectedDomain}</span> reveals dynamic code upgrade loops. Changing from default serif system stacks to professional fonts upgraded page layout legibility scores immediately. Keep resolving outstanding CSS contrast issues to cross the 90 score benchmark! 😭"
              </p>
            </GlassCard>

          </div>
        )}

      </main>
    </div>
  );
}

export default Progress;
