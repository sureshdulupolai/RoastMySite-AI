import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Sidebar } from '../../components/layout/Sidebar';
import { GlassCard } from '../../components/ui/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { GooglePickerModal } from '../../components/common/GooglePickerModal';
import { 
  User, Shield, Key, Volume2, 
  Settings as SettingsIcon, CreditCard, Cpu, BarChart2, Bell, Sparkles, CheckCircle
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export function Settings() {
  const { 
    user, saveAiKey, selectAiSource, connectGoogle, disconnectGoogle 
  } = useAuth();

  const [geminiKey, setGeminiKey] = useState(user?.aiProviders?.gemini?.apiKey || '');
  const [openaiKey, setOpenaiKey] = useState(user?.aiProviders?.openai?.apiKey || '');
  const [claudeKey, setClaudeKey] = useState(user?.aiProviders?.claude?.apiKey || '');
  const [googleOpen, setGoogleOpen] = useState(false);

  // Simulated requests stats chart
  const usageChartData = [
    { day: "May 20", platform: 1, custom: 0 },
    { day: "May 22", platform: 4, custom: 2 },
    { day: "May 24", platform: 8, custom: 5 },
    { day: "May 26", platform: 12, custom: 10 },
    { day: "May 27", platform: 14, custom: 12 }
  ];

  const handleSaveGemini = (e) => {
    e.preventDefault();
    saveAiKey('gemini', geminiKey);
  };

  const handleSaveOpenai = (e) => {
    e.preventDefault();
    saveAiKey('openai', openaiKey);
  };

  const handleSaveClaude = (e) => {
    e.preventDefault();
    saveAiKey('claude', claudeKey);
  };

  const handleGoogleSelect = (account) => {
    connectGoogle(account.email, account.name, account.avatar);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex text-white font-sans">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex flex-col gap-6">
        
        {/* Top bar */}
        <div className="flex flex-col bg-[#0f172a]/30 p-4 border border-[#1e293b]/50 rounded-2xl">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Platform Settings</div>
          <h1 className="text-xl font-extrabold tracking-tight mt-1 flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-[#8b5cf6]" />
            <span>Account & Configuration</span>
          </h1>
        </div>

        {/* Outer grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          {/* Profile & Google SSO column */}
          <div className="flex flex-col gap-6 xl:col-span-1">
            
            {/* Profile info */}
            <GlassCard hover={false} className="border-[#1e293b]/60 flex flex-col items-center text-center p-6 bg-[#0f172a]/15">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-16 h-16 rounded-2xl border-2 border-[#8b5cf6]/40 object-cover mb-4 shadow-lg shadow-[#8b5cf6]/10"
              />
              <h3 className="text-base font-bold text-white leading-none">{user?.name}</h3>
              <p className="text-[11px] text-slate-400 mt-1 font-mono">{user?.email}</p>
              
              <div className="mt-4 flex gap-1.5 justify-center">
                <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#8b5cf6]/20 bg-[#8b5cf6]/10 text-[#8b5cf6]">
                  {user?.role} Role
                </span>
                <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#06b6d4]/20 bg-[#06b6d4]/10 text-[#06b6d4]">
                  {user?.selectedAiSource === 'platform' ? 'Platform Credits' : 'Custom AI Provider'}
                </span>
              </div>
            </GlassCard>

            {/* Google Linked Account card */}
            <GlassCard hover={false} className="border-[#1e293b]/60 p-5 bg-[#0f172a]/15 flex flex-col gap-4">
              <div className="flex items-center gap-2 border-b border-[#1e293b]/50 pb-3">
                <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </svg>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">Connected Accounts</h4>
              </div>

              {user?.connectedGoogleAccount ? (
                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#020617]/50 border border-emerald-500/20">
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Google Linked Account</span>
                    <span className="text-xs font-semibold text-slate-200 truncate block mt-0.5">{user.connectedGoogleAccount}</span>
                  </div>
                  <button
                    onClick={disconnectGoogle}
                    className="text-[10px] font-bold text-rose-400 hover:text-rose-300 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 px-3.5 py-1.5 rounded-xl transition-all duration-150"
                  >
                    Unlink
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <p className="text-[11px] text-slate-500 font-sans leading-relaxed">
                    Connect your Google credentials to enable one-click OAuth login pickers for seamless sessions.
                  </p>
                  <Button
                    onClick={() => setGoogleOpen(true)}
                    variant="glass"
                    size="sm"
                    className="w-full text-xs border-[#1e293b]"
                  >
                    <svg className="w-3.5 h-3.5 mr-0.5" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        fill="#EA4335"
                      />
                    </svg>
                    <span>Link Google Account</span>
                  </Button>
                </div>
              )}
            </GlassCard>

            {/* AI Source selector */}
            <GlassCard hover={false} className="border-[#1e293b]/60 p-5 bg-[#0f172a]/15 flex flex-col gap-4">
              <div className="flex items-center gap-2 border-b border-[#1e293b]/50 pb-3">
                <Cpu className="w-4.5 h-4.5 text-[#8b5cf6]" />
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">AI Request Source Selector</h4>
              </div>

              <div className="flex flex-col gap-2.5">
                {/* Platform */}
                <label className="flex items-center justify-between p-3 rounded-xl bg-[#020617]/40 border border-[#1e293b]/70 hover:border-[#8b5cf6]/30 cursor-pointer select-none">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="ai-source"
                      checked={user?.selectedAiSource === 'platform'}
                      onChange={() => selectAiSource('platform')}
                      className="accent-[#8b5cf6] w-4 h-4 cursor-pointer"
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-200">Platform Credits</span>
                      <span className="text-[10px] text-slate-500 mt-0.5">Consume platform monthly quotas</span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">
                    {user?.platformCredits?.used}/{user?.platformCredits?.total} used
                  </span>
                </label>

                {/* Gemini keys */}
                <label className={`flex items-center justify-between p-3 rounded-xl bg-[#020617]/40 border cursor-pointer select-none ${
                  !user?.aiProviders?.gemini?.connected ? 'opacity-40 pointer-events-none' : 'border-[#1e293b]/70 hover:border-[#8b5cf6]/30'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="ai-source"
                      disabled={!user?.aiProviders?.gemini?.connected}
                      checked={user?.selectedAiSource === 'gemini'}
                      onChange={() => selectAiSource('gemini')}
                      className="accent-[#8b5cf6] w-4 h-4 cursor-pointer"
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-200">My Gemini Account</span>
                      <span className="text-[10px] text-slate-500 mt-0.5">Use custom Google developer keys</span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#06b6d4]">Gemini Active</span>
                </label>

                {/* OpenAI keys */}
                <label className={`flex items-center justify-between p-3 rounded-xl bg-[#020617]/40 border cursor-pointer select-none ${
                  !user?.aiProviders?.openai?.connected ? 'opacity-40 pointer-events-none' : 'border-[#1e293b]/70 hover:border-[#8b5cf6]/30'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="ai-source"
                      disabled={!user?.aiProviders?.openai?.connected}
                      checked={user?.selectedAiSource === 'openai'}
                      onChange={() => selectAiSource('openai')}
                      className="accent-[#8b5cf6] w-4 h-4 cursor-pointer"
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-200">My OpenAI API Key</span>
                      <span className="text-[10px] text-slate-500 mt-0.5">Use custom GPT-4 developer keys</span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#8b5cf6]">GPT-4 Active</span>
                </label>
              </div>
            </GlassCard>

          </div>

          {/* API keys & usage analytics column */}
          <div className="flex flex-col gap-6 xl:col-span-2">
            
            {/* Provider API Key connection manager */}
            <GlassCard hover={false} className="border-[#1e293b]/60 p-5 bg-[#0f172a]/15 flex flex-col gap-4">
              <div className="flex items-center gap-2 border-b border-[#1e293b]/50 pb-3">
                <Key className="w-4.5 h-4.5 text-[#06b6d4]" />
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">AI Provider Key Connections</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Gemini Form */}
                <form onSubmit={handleSaveGemini} className="flex flex-col gap-3 p-4 bg-[#020617]/50 border border-[#1e293b] rounded-2xl justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-bold text-[#06b6d4] uppercase tracking-wide">Google Gemini</span>
                      {user?.aiProviders?.gemini?.connected && (
                        <span className="text-[9px] font-black text-emerald-400 flex items-center gap-0.5">
                          <CheckCircle className="w-3 h-3" /> Connected
                        </span>
                      )}
                    </div>
                    <Input
                      id="gemini-key-input"
                      type="password"
                      placeholder="AIzaSyD-••••••••"
                      value={geminiKey}
                      onChange={(e) => setGeminiKey(e.target.value)}
                    />
                  </div>
                  <Button type="submit" variant="secondary" size="sm" className="w-full text-xs font-mono h-9 border-[#1e293b]">
                    Save Gemini Key
                  </Button>
                </form>

                {/* OpenAI Form */}
                <form onSubmit={handleSaveOpenai} className="flex flex-col gap-3 p-4 bg-[#020617]/50 border border-[#1e293b] rounded-2xl justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-bold text-[#8b5cf6] uppercase tracking-wide">OpenAI GPT-4</span>
                      {user?.aiProviders?.openai?.connected && (
                        <span className="text-[9px] font-black text-emerald-400 flex items-center gap-0.5">
                          <CheckCircle className="w-3 h-3" /> Connected
                        </span>
                      )}
                    </div>
                    <Input
                      id="openai-key-input"
                      type="password"
                      placeholder="sk-••••••••"
                      value={openaiKey}
                      onChange={(e) => setOpenaiKey(e.target.value)}
                    />
                  </div>
                  <Button type="submit" variant="secondary" size="sm" className="w-full text-xs font-mono h-9 border-[#1e293b]">
                    Save OpenAI Key
                  </Button>
                </form>
              </div>
            </GlassCard>

            {/* Usage charts analytics */}
            <GlassCard hover={false} className="border-[#1e293b]/60 flex flex-col gap-4 h-72 bg-[#020617]/40 p-5">
              <div className="flex items-center justify-between border-b border-[#1e293b]/50 pb-3">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-4.5 h-4.5 text-[#8b5cf6]" />
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">Requests Used Analytics</h4>
                </div>
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Aggregate May 2026</span>
              </div>

              <div className="flex-1 w-full h-full text-xs">
                <ResponsiveContainer width="100%" height="90%">
                  <AreaChart data={usageChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPlatform" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorCustom" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                    <XAxis dataKey="day" stroke="#64748b" style={{ fontSize: '9px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '9px' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }} />
                    <Area type="monotone" dataKey="platform" name="Platform Audits" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorPlatform)" />
                    <Area type="monotone" dataKey="custom" name="My Key Audits" stroke="#06b6d4" fillOpacity={1} fill="url(#colorCustom)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

          </div>

        </div>

      </main>

      {/* Google Link Selector popup */}
      <GooglePickerModal
        isOpen={googleOpen}
        onClose={() => setGoogleOpen(false)}
        onSelectAccount={handleGoogleSelect}
      />
    </div>
  );
}

export default Settings;
