import React, { useState, useEffect, useRef } from 'react';
import { useReport } from '../../context/ReportContext';
import { Sidebar } from '../../components/layout/Sidebar';
import { GlassCard } from '../../components/ui/GlassCard';
import { ScoreMeter } from '../../components/ui/ScoreMeter';
import { Button } from '../../components/common/Button';
import { 
  Globe, AlertTriangle, CheckCircle, Flame, Send, 
  Monitor, Smartphone, Play, Code, BarChart2, Sparkles, Terminal, Volume2
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export function Dashboard() {
  const { 
    activeReport, chatMessages, aiTyping, sendChatMessage, runAnalysis 
  } = useReport();

  const [activeAccordion, setActiveAccordion] = useState('seo');
  const [emulatorMode, setEmulatorMode] = useState('desktop');
  const [inputText, setInputText] = useState('');
  const [playingAudio, setPlayingAudio] = useState(false);
  const messagesEndRef = useRef(null);
  const synthRef = useRef(null);

  // Auto scroll chat to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, aiTyping]);

  // Clean up speech synthesis on component unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!activeReport) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex">
        <Sidebar />
        <div className="flex-1 p-6 flex flex-col items-center justify-center">
          <EmptyState
            title="Configure Website Scan"
            description="Type a domain name in the analyze page or start scanning right here to generate the website intelligence metrics."
            icon={<Globe className="w-8 h-8 text-[#8b5cf6]" />}
            actionButton={
              <Button 
                onClick={() => runAnalysis('example.com')}
                variant="primary"
                className="shadow-lg shadow-violet-500/20"
              >
                Scan default: example.com
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage(inputText);
    setInputText('');
  };

  const handleQuickPrompt = (prompt) => {
    sendChatMessage(prompt);
  };

  const triggerAudioPlay = () => {
    if (playingAudio) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setPlayingAudio(false);
      return;
    }

    setPlayingAudio(true);

    if ('speechSynthesis' in window) {
      // Find the latest message sent by the AI from chatMessages
      const aiMessages = chatMessages.filter(m => m.sender !== 'user');
      const latestAiMessage = aiMessages[aiMessages.length - 1];
      
      // Determine what text to speak: latest chat response or the initial site audit roast
      let speechText = "";
      if (latestAiMessage) {
        // Strip markdown code blocks so the speech synthesizer doesn't read out CSS/HTML/JSX code!
        speechText = latestAiMessage.text.replace(/```[\s\S]*?```/g, ''); 
        // Strip markdown bold formatting indicators
        speechText = speechText.replace(/\*\*/g, '');
        speechText = speechText.trim();
        
        if (!speechText) {
          speechText = "Here is my recommended code modification as presented in the code window.";
        }
      } else {
        speechText = activeReport.roast || "Please select a website scan to hear the AI Voice Critique.";
      }

      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.pitch = 1.05;
      utterance.rate = 1.05;
      
      const voices = window.speechSynthesis.getVoices();
      // Try to find a high-quality Google US English or standard premium voice
      const preferredVoice = voices.find(v => 
        v.name.includes('Google US English') || 
        v.name.includes('Natural') || 
        v.name.includes('Samantha') || 
        v.name.includes('Zira') ||
        v.lang.startsWith('en')
      );
      if (preferredVoice) utterance.voice = preferredVoice;

      utterance.onend = () => {
        setPlayingAudio(false);
      };
      
      utterance.onerror = () => {
        setPlayingAudio(false);
      };

      synthRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    } else {
      // Fallback timer if browser doesn't support SpeechSynthesis
      setTimeout(() => {
        setPlayingAudio(false);
      }, 5000);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex text-white font-sans overflow-hidden">
      <Sidebar />
      
      {/* Split Column Workspace Grid */}
      <main className="flex-1 p-6 flex flex-col lg:flex-row gap-6 max-h-[calc(100vh-4rem)] overflow-hidden min-w-0">
        
        {/* LEFT COLUMN: Design metrics Console (Unified Cyber Diagnostics Console, 2/5 width) */}
        <section className="w-full lg:w-[38%] flex flex-col gap-6 overflow-y-auto pr-2 no-scrollbar flex-shrink-0 min-w-0">
          
          {/* Header block (Locked from collapsing) */}
          <div className="flex-shrink-0 flex justify-between items-center bg-gradient-to-r from-[#0f172a]/60 to-[#020617]/60 p-4 border border-[#1e293b] rounded-2xl shadow-lg shadow-black/25">
            <div className="flex flex-col overflow-hidden">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]"></span>
                Aesthetic Console
              </span>
              <h1 className="text-sm font-extrabold tracking-tight mt-1 truncate flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#06b6d4]" />
                <span className="truncate text-white">{activeReport.url}</span>
              </h1>
            </div>
            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.15)] uppercase tracking-wider">
              Scan Pass
            </span>
          </div>

          {/* Glowing concentric score circle (Locked from collapsing, min-h-[320px]) */}
          <GlassCard hover={false} className="flex-shrink-0 min-h-[320px] flex flex-col items-center p-6 border-[#1e293b] bg-gradient-to-br from-[#0f172a]/50 to-[#020617]/50 relative overflow-hidden shadow-2xl shadow-black/35">
            <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-[#8b5cf6]/5 blur-3xl pointer-events-none"></div>
            
            <div className="flex flex-col items-center gap-1.5 w-full">
              <ScoreMeter score={activeReport.score} size={135} />
              
              {/* Premium Health Grade Badge */}
              <div className="mt-3 flex flex-col items-center text-center">
                <span className={`text-[10px] font-black tracking-widest uppercase px-3.5 py-1 rounded-full border ${
                  activeReport.score >= 90 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.2)]' 
                    : activeReport.score >= 75 
                    ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.2)]' 
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                }`}>
                  {activeReport.score >= 90 ? 'Grade A • Pristine Layout' : activeReport.score >= 75 ? 'Grade B • Highly Optimized' : 'Grade C • Action Required'}
                </span>
                <p className="text-[10px] font-sans text-slate-400 max-w-[240px] leading-relaxed mt-2.5 italic">
                  "{activeReport.mood || 'Standard scan analysis completed.'}"
                </p>
              </div>

              {/* High-Fidelity Breakdown metrics */}
              <div className="w-full mt-5 pt-4 border-t border-[#1e293b] grid grid-cols-2 gap-x-4 gap-y-3.5">
                
                {/* Metric 1 */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center text-[9px]">
                    <span className="font-bold text-slate-400">Aesthetics</span>
                    <span className="font-mono font-black text-white">{Math.min(100, Math.round(activeReport.score * 1.02))}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div className="h-full bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] rounded-full" style={{ width: `${Math.min(100, Math.round(activeReport.score * 1.02))}%` }}></div>
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center text-[9px]">
                    <span className="font-bold text-slate-400">Performance</span>
                    <span className="font-mono font-black text-[#06b6d4]">{Math.min(100, Math.round(activeReport.score * 0.96))}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div className="h-full bg-[#06b6d4] rounded-full animate-pulse" style={{ width: `${Math.min(100, Math.round(activeReport.score * 0.96))}%` }}></div>
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center text-[9px]">
                    <span className="font-bold text-slate-400">SEO Strategy</span>
                    <span className="font-mono font-black text-emerald-400">{Math.min(100, Math.round(activeReport.score * 0.98))}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.min(100, Math.round(activeReport.score * 0.98))}%` }}></div>
                  </div>
                </div>

                {/* Metric 4 */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center text-[9px]">
                    <span className="font-bold text-slate-400">UX Ergonomics</span>
                    <span className="font-mono font-black text-amber-400">{Math.min(100, Math.round(activeReport.score * 0.94))}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min(100, Math.round(activeReport.score * 0.94))}%` }}></div>
                  </div>
                </div>

              </div>

            </div>
          </GlassCard>

          {/* Premium Overlapping Device Emulator Showcase (Locked from collapsing) */}
          <GlassCard hover={false} className="flex-shrink-0 border-[#1e293b] p-4 flex flex-col gap-3 relative overflow-hidden bg-gradient-to-br from-[#0f172a]/60 to-slate-950/60 shadow-xl shadow-black/25">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 rounded-full bg-[#8b5cf6]/10 blur-3xl pointer-events-none"></div>
            
            <div className="flex justify-between items-center border-b border-[#1e293b] pb-2">
              <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-pulse"></span>
                Device Mockups Showcase
              </span>
              <span className="text-[9px] font-sans font-black text-[#06b6d4] tracking-widest uppercase bg-[#06b6d4]/10 px-2 py-0.5 rounded border border-[#06b6d4]/20 shadow-[0_0_8px_rgba(6,182,212,0.15)]">
                Live Viewport
              </span>
            </div>

            {/* Overlapping Showcase Frame with solid, uncollapsed height style */}
            <div 
              style={{ minHeight: '200px', height: '200px' }}
              className="w-full relative bg-[#020617]/60 border border-[#1e293b] rounded-2xl flex items-center justify-center p-3 select-none overflow-hidden"
            >
              {/* Subtle background grid pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:16px_16px] opacity-30"></div>
              
              {/* Back Mockup: Desktop Chrome browser */}
              <div 
                style={{ width: '76%', height: '82%', left: '16px', top: '16px' }}
                className="absolute rounded-xl border border-slate-700/80 bg-[#020617] shadow-2xl shadow-[#8b5cf6]/15 overflow-hidden flex flex-col transition-all duration-300 hover:z-20 group hover:border-[#8b5cf6]/60"
              >
                {/* Browser bar */}
                <div className="bg-[#0f172a] px-2.5 py-1.5 border-b border-slate-800 flex items-center justify-between text-[7px] font-mono text-slate-300 select-none">
                  <div className="flex gap-1.5 flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_4px_rgba(244,63,94,0.3)]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_4px_rgba(245,158,11,0.3)]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_4px_rgba(16,185,129,0.3)]"></span>
                  </div>
                  <span className="truncate max-w-[140px] bg-[#020617] px-2 py-0.5 rounded border border-slate-800 font-sans text-slate-300 font-bold">
                    {activeReport.url}
                  </span>
                  <span className="text-[6px] font-sans font-bold text-[#8b5cf6] uppercase tracking-wider">Desktop</span>
                </div>
                <div className="flex-grow w-full overflow-hidden relative bg-slate-950 flex flex-col">
                  {/* High quality screenshot overlay */}
                  <img 
                    src={activeReport.screenshot} 
                    alt="Desktop frame preview" 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 absolute inset-0 z-10 opacity-90"
                    onError={(e) => {
                      e.target.style.display = 'none'; // Fallback if image fails to load
                    }}
                  />
                  
                  {/* Premium Fallback Interactive Dashboard GUI inside frame */}
                  <div className="w-full h-full p-2.5 flex flex-col gap-2 bg-[#020617] text-[6px] text-slate-400 font-sans select-none justify-between">
                    <div className="flex justify-between items-center border-b border-slate-900 pb-1">
                      <span className="font-extrabold text-white">Console Panel</span>
                      <div className="flex gap-1">
                        <span className="w-4 h-1 bg-[#8b5cf6]/30 rounded"></span>
                        <span className="w-4 h-1 bg-[#06b6d4]/30 rounded"></span>
                      </div>
                    </div>
                    <div className="flex-1 flex gap-2 items-center">
                      <div className="w-10 h-10 rounded-full border border-dashed border-[#8b5cf6]/40 flex items-center justify-center relative">
                        <span className="text-[8px] font-black text-white">{activeReport.score}</span>
                        <div className="absolute inset-0.5 rounded-full border border-slate-800 border-t-[#8b5cf6] animate-spin"></div>
                      </div>
                      <div className="flex-1 flex flex-col gap-1">
                        <div className="h-1.5 w-16 bg-slate-800 rounded"></div>
                        <div className="h-1 w-20 bg-slate-900 rounded"></div>
                        <div className="h-1 w-12 bg-slate-900 rounded"></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1 pt-1 border-t border-slate-900">
                      <div className="h-2 bg-[#0f172a] rounded flex items-center justify-center font-bold text-[4px] text-[#06b6d4]">99.8% Speed</div>
                      <div className="h-2 bg-[#0f172a] rounded flex items-center justify-center font-bold text-[4px] text-emerald-400">SEO Pass</div>
                      <div className="h-2 bg-[#0f172a] rounded flex items-center justify-center font-bold text-[4px] text-amber-400">UX Alert</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Front Mockup: Overlapping vertical Smartphone */}
              <div 
                style={{ width: '96px', height: '148px', right: '16px', top: '26px' }}
                className="absolute rounded-2xl border-4 border-slate-800 bg-[#020617] shadow-2xl shadow-[#06b6d4]/20 flex flex-col overflow-hidden z-10 transition-all duration-300 hover:scale-105 hover:border-[#06b6d4]/60"
              >
                {/* Speaker top bar */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-slate-800 rounded-full z-20 flex items-center justify-center"></div>
                <div className="bg-[#0f172a] pt-3 pb-1 px-1 border-b border-slate-800 text-center text-[5px] font-mono text-slate-300 truncate font-semibold">
                  {activeReport.url}
                </div>
                <div className="flex-1 overflow-hidden relative bg-slate-900 flex flex-col">
                  {/* Smartphone Image screenshot overlay */}
                  <img 
                    src={activeReport.screenshot} 
                    alt="Smartphone frame preview" 
                    className="w-full h-full object-cover opacity-90 absolute inset-0 z-10"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  
                  {/* Premium Fallback Smartphone App Mockup */}
                  <div className="w-full h-full p-2 flex flex-col gap-1.5 justify-between bg-slate-950 text-white">
                    <div className="flex justify-between items-center">
                      <span className="text-[4px] font-bold text-[#8b5cf6]">ROAST.AI</span>
                      <span className="text-[4px] text-slate-500 font-mono">10:42 AM</span>
                    </div>
                    <div className="flex-grow flex flex-col items-center justify-center gap-1">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center text-[7px] font-bold text-white shadow-lg">
                        🔥
                      </div>
                      <span className="text-[5px] font-extrabold tracking-tight">Website Roaster</span>
                      <div className="w-12 h-1 bg-slate-800 rounded"></div>
                      <div className="w-10 h-1 bg-slate-900 rounded"></div>
                    </div>
                    <div className="bg-[#8b5cf6] py-0.5 rounded text-center text-[4px] font-bold">
                      Scan Again
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </GlassCard>

          {/* Extracted Brand Palettes (Locked from collapsing, redesigned swatches) */}
          <GlassCard hover={false} className="flex-shrink-0 border-[#1e293b] p-4 bg-gradient-to-br from-[#0f172a]/55 to-[#020617]/55 flex flex-col gap-3.5 shadow-xl shadow-black/25">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]"></span>
                Identified Palette
              </span>
              <p className="text-[9px] text-slate-500 mt-1 font-sans">
                Aesthetic tone mood: <span className="font-extrabold text-[#06b6d4]">{activeReport.mood}</span>
              </p>
            </div>
            
            <div className="flex flex-col gap-2">
              {activeReport.colors.map((color, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center justify-between p-2 rounded-xl bg-[#020617]/60 border border-[#1e293b]/60 transition-all duration-300 hover:border-[#8b5cf6]/40 hover:bg-[#020617]/90"
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-8 h-8 rounded-lg shadow-inner border border-white/10 flex-shrink-0" 
                      style={{ backgroundColor: color.hex, boxShadow: `0 0 10px ${color.hex}25` }}
                    />
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-slate-200">{color.name || 'Swatch hex'}</span>
                      <span className="text-[8.5px] font-mono text-slate-500 uppercase">{color.hex}</span>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono font-black text-[#8b5cf6] bg-[#8b5cf6]/10 px-2.5 py-0.5 rounded-lg border border-[#8b5cf6]/20">
                    {color.usage || 'N/A'}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Accordion checkup tabs (Locked from collapsing) */}
          <div className="flex-shrink-0 flex flex-col gap-3">
            {/* SEO Accordion */}
            <div className="rounded-2xl border border-[#1e293b] bg-gradient-to-br from-[#0f172a]/40 to-[#020617]/40 overflow-hidden font-sans shadow-lg shadow-black/25">
              <button 
                onClick={() => setActiveAccordion(activeAccordion === 'seo' ? '' : 'seo')}
                className="w-full p-4 flex justify-between items-center text-xs font-black uppercase tracking-widest text-slate-200 bg-[#0f172a]/20 hover:bg-white/5 transition-colors border-none outline-none cursor-pointer"
              >
                <span>SEO checklist audit</span>
                <span className="text-[9px] font-bold bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/20 px-2 py-0.5 rounded-md">
                  {activeReport.seoIssues.length === 0 ? "Perfect" : `${activeReport.seoIssues.length} alerts`}
                </span>
              </button>
              {activeAccordion === 'seo' && (
                <div className="p-4 border-t border-[#1e293b] bg-[#020617]/60 flex flex-col gap-2.5">
                  {activeReport.seoIssues.map((issue) => (
                    <div key={issue.id} className="flex gap-2.5 p-3 rounded-xl border border-amber-500/20 bg-amber-500/5 items-start">
                      <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-extrabold text-slate-200">{issue.title}</span>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{issue.description}</p>
                      </div>
                    </div>
                  ))}
                  {activeReport.seoIssues.length === 0 && (
                    <span className="text-xs font-bold text-emerald-400 text-center py-2 flex items-center justify-center gap-1"><CheckCircle className="w-4 h-4" /> Perfect SEO metadata.</span>
                  )}
                </div>
              )}
            </div>

            {/* Performance Accordion */}
            <div className="rounded-2xl border border-[#1e293b] bg-gradient-to-br from-[#0f172a]/40 to-[#020617]/40 overflow-hidden font-sans shadow-lg shadow-black/25">
              <button 
                onClick={() => setActiveAccordion(activeAccordion === 'speed' ? '' : 'speed')}
                className="w-full p-4 flex justify-between items-center text-xs font-black uppercase tracking-widest text-slate-200 bg-[#0f172a]/20 hover:bg-white/5 transition-colors border-none outline-none cursor-pointer"
              >
                <span>Performance speeds</span>
                <span className="text-[9px] font-bold bg-[#06b6d4]/10 text-[#06b6d4] border border-[#06b6d4]/20 px-2 py-0.5 rounded-md font-mono">{activeReport.performance.loadTime} FCP</span>
              </button>
              {activeAccordion === 'speed' && (
                <div className="p-4 border-t border-[#1e293b] bg-[#020617]/60 flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 bg-[#020617]/60 border border-[#1e293b] rounded-xl text-center shadow-inner">
                      <span className="text-[9px] font-bold text-slate-500 block uppercase">FID latency</span>
                      <span className="text-white font-mono font-black block mt-0.5">{activeReport.performance.fid}</span>
                    </div>
                    <div className="p-2.5 bg-[#020617]/60 border border-[#1e293b] rounded-xl text-center shadow-inner">
                      <span className="text-[9px] font-bold text-slate-500 block uppercase">CLS shifts</span>
                      <span className="text-white font-mono font-black block mt-0.5">{activeReport.performance.cls}</span>
                    </div>
                  </div>
                  
                  {/* Performance chart */}
                  <div className="h-28 text-[9px] bg-slate-950/40 border border-slate-900 rounded-xl p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={activeReport.performance.history} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorSpeedDash" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.2} />
                        <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '8px' }} />
                        <YAxis stroke="#64748b" style={{ fontSize: '8px' }} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '10px' }} />
                        <Area type="monotone" dataKey="load" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorSpeedDash)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          </div>

        </section>

        {/* RIGHT COLUMN: ChatGPT AI Copilot Chat Workspace (3/5 width, min-w-0 prevents layout stretching!) */}
        <section className="flex-1 flex flex-col border border-[#1e293b] bg-[#0f172a]/20 rounded-3xl overflow-hidden shadow-2xl relative min-w-0">
          
          {/* Cyber Header bar */}
          <div className="bg-[#0f172a]/80 border-b border-[#1e293b]/70 px-6 py-4 flex items-center justify-between z-10 flex-shrink-0">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-bold text-white flex items-center gap-1">
                  AI Website Consultant <Sparkles className="w-3.5 h-3.5 text-[#06b6d4] flex-shrink-0" />
                </span>
                <span className="text-[9px] font-sans text-slate-500">Live conversation session</span>
              </div>
            </div>

            {/* Listen audio synth trigger */}
            <Button
              onClick={triggerAudioPlay}
              variant="glass"
              size="sm"
              className={`text-[10px] font-mono h-8 border-[#1e293b] text-slate-300 hover:text-white flex items-center gap-2 transition-all ${
                playingAudio ? 'bg-[#8b5cf6]/10 border-[#8b5cf6]/30 text-[#8b5cf6] shadow-[0_0_12px_rgba(139,92,246,0.1)]' : ''
              }`}
            >
              {playingAudio ? (
                // Pulse Equalizer bars
                <div className="flex items-center gap-0.5 h-3 flex-shrink-0">
                  <span className="w-0.5 h-2.5 bg-[#06b6d4] rounded-full animate-bounce [animation-duration:0.6s]"></span>
                  <span className="w-0.5 h-1 bg-[#8b5cf6] rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.1s]"></span>
                  <span className="w-0.5 h-3 bg-[#10b981] rounded-full animate-bounce [animation-duration:0.5s] [animation-delay:0.2s]"></span>
                  <span className="w-0.5 h-2 bg-[#8b5cf6] rounded-full animate-bounce [animation-duration:0.7s] [animation-delay:0.15s]"></span>
                </div>
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-slate-400" />
              )}
              <span>{playingAudio ? "Speaking..." : "Voice Critique"}</span>
            </Button>
          </div>

          {/* Bounded Chat Scroll Feed (w-full overflow-x-hidden min-w-0 guarantees zero layout shaking) */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 no-scrollbar bg-[#020617]/10 w-full overflow-x-hidden min-w-0">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col w-full min-w-0 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-4 rounded-2xl border text-xs font-sans leading-relaxed whitespace-pre-wrap w-fit max-w-[90%] break-words overflow-hidden ${
                    msg.sender === 'user'
                      ? 'bg-[#8b5cf6] border-[#8b5cf6] text-white shadow-lg shadow-[#8b5cf6]/10 rounded-tr-none'
                      : 'bg-[#0f172a] border-[#1e293b]/70 text-slate-200 shadow-lg shadow-black/20 rounded-tl-none'
                  }`}
                >
                  {/* Render markdown code blocks using secure wrapping classes! */}
                  {msg.text.split('```').map((block, idx) => {
                    if (idx % 2 === 1) {
                      // Code block: whitespace-pre-wrap break-all w-full max-w-full overflow-x-auto keeps it locked!
                      const lines = block.split('\n');
                      const lang = lines[0];
                      const code = lines.slice(1).join('\n');
                      return (
                        <div key={idx} className="my-3 w-full max-w-full rounded-xl border border-[#1e293b] overflow-hidden font-mono text-[9px] bg-slate-950 flex flex-col shadow-inner min-w-0">
                          <div className="bg-slate-900/60 px-3 py-1.5 border-b border-[#1e293b] text-[#06b6d4] font-bold flex justify-between items-center select-none font-sans uppercase tracking-widest text-[8px]">
                            <span>{lang || 'Code block'}</span>
                            <span className="text-[#8b5cf6]">AI Recommendation</span>
                          </div>
                          <pre className="p-3 leading-relaxed overflow-x-auto whitespace-pre-wrap break-all w-full max-w-full text-emerald-400 no-scrollbar">
                            {code}
                          </pre>
                        </div>
                      );
                    }
                    // Text blocks
                    return (
                      <span key={idx}>
                        {block.split('**').map((subBlock, subIdx) => {
                          if (subIdx % 2 === 1) {
                            return <strong key={subIdx} className="text-white font-extrabold">{subBlock}</strong>;
                          }
                          return subBlock;
                        })}
                      </span>
                    );
                  })}
                </div>
                <span className="text-[8px] font-sans text-slate-500 mt-1 select-none font-medium px-1.5 uppercase">
                  {msg.sender === 'user' ? 'You' : 'AI Copilot'} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}

            {/* Active AI typing loading pulse */}
            {aiTyping && (
              <div className="self-start flex flex-col max-w-[90%] items-start animate-pulse min-w-0">
                <div className="bg-[#0f172a] border border-[#1e293b]/70 p-4 rounded-2xl rounded-tl-none shadow-lg flex gap-1.5 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-bounce [animation-delay:0.4s]"></span>
                </div>
                <span className="text-[8px] font-sans text-slate-600 mt-1 select-none uppercase font-semibold">AI is analyzing fixes...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Prompt Template Chips */}
          <div className="px-6 py-2.5 bg-[#0f172a]/20 border-t border-[#1e293b]/40 flex gap-2 overflow-x-auto no-scrollbar z-10 flex-shrink-0">
            <button
              onClick={() => handleQuickPrompt("How do I resolve the text contrast issue on my buttons?")}
              className="px-3.5 py-1.5 rounded-full border border-[#1e293b] bg-[#020617]/50 text-[10px] font-semibold text-slate-400 hover:text-white hover:border-[#8b5cf6]/40 transition-colors whitespace-nowrap outline-none cursor-pointer"
            >
              Fix contrast 🧐
            </button>
            <button
              onClick={() => handleQuickPrompt("Write Tailwind CSS code for a premium responsive navbar.")}
              className="px-3.5 py-1.5 rounded-full border border-[#1e293b] bg-[#020617]/50 text-[10px] font-semibold text-slate-400 hover:text-white hover:border-[#8b5cf6]/40 transition-colors whitespace-nowrap outline-none cursor-pointer"
            >
              Optimize mobile navbar 📱
            </button>
            <button
              onClick={() => handleQuickPrompt("What CSS typography setup should I use to replace Times New Roman?")}
              className="px-3.5 py-1.5 rounded-full border border-[#1e293b] bg-[#020617]/50 text-[10px] font-semibold text-slate-400 hover:text-white hover:border-[#8b5cf6]/40 transition-colors whitespace-nowrap outline-none cursor-pointer"
            >
              Upgrade Outfit & Inter typography 🎓
            </button>
          </div>

          {/* Premium Bottom Input bar */}
          <form 
            onSubmit={handleSend}
            className="p-6 bg-[#020617]/60 border-t border-[#1e293b]/70 flex gap-3 items-center z-10 flex-shrink-0"
          >
            <div className="relative flex-1 flex items-center">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask AI Copilot to fix typography, suggest palettes, or draft code solutions..."
                className="w-full h-11 bg-[#0f172a]/40 rounded-2xl border border-[#1e293b] px-4 pr-11 text-xs text-white placeholder-slate-500 outline-none transition-all duration-200 focus:border-[#8b5cf6]/50 focus:ring-1 focus:ring-[#8b5cf6]/20"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || aiTyping}
                className="absolute right-3 p-1.5 rounded-xl bg-[#8b5cf6] text-white hover:bg-[#7c3aed] disabled:opacity-30 disabled:pointer-events-none transition-all outline-none"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

        </section>

      </main>
    </div>
  );
}

// Fallback empty state element in case active domain is missing
const EmptyState = ({ title, description, icon, actionButton }) => (
  <GlassCard hover={false} className="flex flex-col items-center justify-center text-center py-12 px-6 border-dashed border-[#1e293b] max-w-md w-full">
    {icon && (
      <div className="w-16 h-16 rounded-full bg-slate-900/60 border border-[#1e293b] flex items-center justify-center text-slate-400 mb-4 animate-pulse">
        {icon}
      </div>
    )}
    <h3 className="text-lg font-semibold font-sans text-slate-200 mb-1.5">{title}</h3>
    <p className="text-sm font-sans text-slate-400 max-w-sm mb-6 leading-relaxed">{description}</p>
    {actionButton && <div>{actionButton}</div>}
  </GlassCard>
);

export default Dashboard;
