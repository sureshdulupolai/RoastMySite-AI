import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReport } from '../../context/ReportContext';
import { Sidebar } from '../../components/layout/Sidebar';
import { GlassCard } from '../../components/ui/GlassCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { History as HistoryIcon, Search, Eye, Trash2, Calendar, Sparkles } from 'lucide-react';

export function History() {
  const { history, loadReportDirectly, removeHistoryItem } = useReport();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleReopen = async (url) => {
    try {
      await loadReportDirectly(url);
      navigate('/dashboard');
    } catch (error) {
      console.error("Reopen failed:", error);
    }
  };

  const filteredHistory = history.filter(item => 
    item.url.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex text-white font-sans">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex flex-col gap-6">
        
        {/* Top bar */}
        <div className="flex flex-col bg-[#0f172a]/30 p-4 border border-[#1e293b]/50 rounded-2xl">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Saved Audits</div>
          <h1 className="text-xl font-extrabold tracking-tight mt-1 flex items-center gap-2">
            <HistoryIcon className="w-5 h-5 text-[#8b5cf6]" />
            <span>Audit History Logs</span>
          </h1>
        </div>

        {/* Search bar controls */}
        <div className="relative flex items-center bg-[#020617] rounded-xl border border-[#1e293b] w-full max-w-md focus-within:border-[#8b5cf6]/50">
          <Search className="absolute left-4 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved domains..."
            className="w-full bg-transparent h-11 pl-11 pr-4 text-xs text-white placeholder-slate-500 outline-none"
          />
        </div>

        {/* History logs grid */}
        {filteredHistory.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {filteredHistory.map((item) => {
              // Determine badge colors
              let color = "border-rose-500/20 bg-rose-500/10 text-rose-400";
              if (item.score >= 80) {
                color = "border-emerald-500/20 bg-emerald-500/10 text-emerald-400";
              } else if (item.score >= 60) {
                color = "border-cyan-500/20 bg-cyan-500/10 text-cyan-400";
              }

              return (
                <GlassCard key={item.id} hover className="flex flex-col justify-between p-5 border-[#1e293b]/60 relative overflow-hidden bg-[#0f172a]/15">
                  
                  {/* Glowing corner indicator */}
                  <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-20 h-20 bg-gradient-to-tr from-slate-800/10 to-transparent blur-xl pointer-events-none"></div>

                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start gap-2 mb-3.5">
                      <span className="text-xs font-bold font-sans text-white truncate max-w-[140px]">
                        {item.url}
                      </span>
                      <span className={`text-[10px] font-black tracking-wider px-2 py-0.5 rounded-full border ${color}`}>
                        {item.score}/100
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-col gap-2 border-t border-[#1e293b]/50 pt-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500 font-sans">
                        <Sparkles className="w-3.5 h-3.5 text-[#8b5cf6]" />
                        <span className="truncate">Mood: <span className="font-semibold text-slate-300">{item.mood}</span></span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500 font-sans">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>Audited: {new Date(item.scannedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="mt-5 flex gap-2.5 pt-3 border-t border-[#1e293b]/40">
                    <Button
                      onClick={() => handleReopen(item.url)}
                      variant="glass"
                      size="sm"
                      className="flex-1 text-xs border-[#1e293b]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Review</span>
                    </Button>
                    <button
                      onClick={() => removeHistoryItem(item.id)}
                      className="p-2 h-9 rounded-xl border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/15 text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </GlassCard>
              );
            })}
          </div>
        ) : (
          <EmptyState
            title={search ? "No matches found" : "No audit history"}
            description={search ? "Try refining your keywords or search query." : "Submit a URL in the analyze bar to generate analysis history logs."}
            icon={<HistoryIcon className="w-8 h-8 text-[#8b5cf6]" />}
          />
        )}

      </main>
    </div>
  );
}

export default History;
