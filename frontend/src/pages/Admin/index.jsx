import React, { useState } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { GlassCard } from '../../components/ui/GlassCard';
import { MOCK_ADMIN_STATS } from '../../services/mock/reportMock';
import { Shield, Users, Cpu, AlertTriangle, Activity, BarChart2, CheckCircle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export function Admin() {
  const [activeSubTab, setActiveSubTab] = useState('users');

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex text-white font-sans">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex flex-col gap-6">
        
        {/* Top bar */}
        <div className="flex flex-col bg-[#0f172a]/30 p-4 border border-[#1e293b]/50 rounded-2xl">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Admin Control Room</div>
          <h1 className="text-xl font-extrabold tracking-tight mt-1 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#06b6d4]" />
            <span>Platform Administration Panels</span>
          </h1>
        </div>

        {/* Platform Metrics Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <GlassCard hover={false} className="p-4 border-[#1e293b]/60 flex items-center gap-3">
            <Users className="w-8 h-8 text-[#06b6d4]" />
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-500 uppercase">Active Users</span>
              <span className="text-lg font-bold text-white">{MOCK_ADMIN_STATS.usersCount}</span>
            </div>
          </GlassCard>
          <GlassCard hover={false} className="p-4 border-[#1e293b]/60 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-[#8b5cf6]" />
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-500 uppercase">Queue Requests</span>
              <span className="text-lg font-bold text-white">{MOCK_ADMIN_STATS.activeRequests}</span>
            </div>
          </GlassCard>
          <GlassCard hover={false} className="p-4 border-[#1e293b]/60 flex items-center gap-3">
            <Activity className="w-8 h-8 text-[#10b981]" />
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-500 uppercase">Core Latency</span>
              <span className="text-lg font-bold text-white">{MOCK_ADMIN_STATS.platformLatency}</span>
            </div>
          </GlassCard>
          <GlassCard hover={false} className="p-4 border-[#1e293b]/60 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-amber-500" />
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-500 uppercase">System Uptime</span>
              <span className="text-lg font-bold text-white">{MOCK_ADMIN_STATS.uptime}</span>
            </div>
          </GlassCard>
        </div>

        {/* Nested tab selection */}
        <div className="flex bg-[#0f172a]/30 p-1 border border-[#1e293b]/50 rounded-xl gap-1 self-start">
          <button
            onClick={() => setActiveSubTab('users')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
              activeSubTab === 'users' ? 'bg-[#06b6d4] text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Users Management
          </button>
          <button
            onClick={() => setActiveSubTab('usage')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
              activeSubTab === 'usage' ? 'bg-[#06b6d4] text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            AI Usage Monitoring
          </button>
        </div>

        {/* Tab contents */}
        {activeSubTab === 'users' ? (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Users list table */}
            <GlassCard hover={false} className="border-[#1e293b]/60 overflow-hidden p-0">
              <div className="p-5 border-b border-[#1e293b]/50 flex justify-between items-center bg-[#0f172a]/10">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">Registered Platform Clients</h3>
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Aggregate Registry</span>
              </div>

              <div className="flex flex-col font-sans">
                {/* Header row */}
                <div className="grid grid-cols-4 bg-[#020617] p-3 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-[#1e293b]/70 select-none">
                  <div>User Details</div>
                  <div>Account Type</div>
                  <div>Audits Conducted</div>
                  <div>Mock Actions</div>
                </div>

                {/* Rows */}
                {MOCK_ADMIN_STATS.recentUsers.map((u) => (
                  <div key={u.id} className="grid grid-cols-4 p-4 border-b border-[#1e293b]/30 items-center text-xs font-semibold">
                    <div className="flex flex-col">
                      <span className="text-slate-200">{u.name}</span>
                      <span className="text-[10px] text-slate-500 font-mono mt-0.5">{u.email}</span>
                    </div>
                    <div>
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                        u.role === 'admin' ? 'bg-[#06b6d4]/10 border-[#06b6d4]/20 text-[#06b6d4]' : 'bg-[#8b5cf6]/10 border-[#8b5cf6]/20 text-[#8b5cf6]'
                      }`}>
                        {u.role}
                      </span>
                    </div>
                    <div className="text-slate-300 font-mono">{u.scans} audits</div>
                    <div>
                      <button className="text-[10px] font-bold text-slate-400 hover:text-white border border-[#1e293b] bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-xl transition-all duration-150">
                        Adjust Plan
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
            {/* AI requests area graph */}
            <GlassCard hover={false} className="lg:col-span-2 border-[#1e293b]/60 flex flex-col gap-4 h-72 bg-[#020617]/40 p-5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">Total Monthly API Transactions</h4>
              
              <div className="flex-1 w-full h-full text-xs">
                <ResponsiveContainer width="100%" height="90%">
                  <AreaChart data={MOCK_ADMIN_STATS.monthlyRequests} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorAdminRequests" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                    <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '9px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '9px' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }} />
                    <Area type="monotone" dataKey="requests" name="Total Daily Scans" stroke="#06b6d4" fillOpacity={1} fill="url(#colorAdminRequests)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* Provider weight breakdown */}
            <GlassCard hover={false} className="lg:col-span-1 border-[#1e293b]/60 p-5 bg-[#0f172a]/15 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 mb-4">API Token Routing Distribution</h4>
                <div className="flex flex-col gap-3">
                  {MOCK_ADMIN_STATS.providersUsage.map((p, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-[#020617]/50 border border-[#1e293b]">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">{p.name}</span>
                      <span className="text-xs font-bold text-white font-mono">{p.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <span className="text-[9px] text-slate-500 mt-4 leading-relaxed font-sans text-center block">
                * Tracks weights of API credits processed by 플랫폼/Gemini/OpenAI/Claude systems.
              </span>
            </GlassCard>
          </div>
        )}

      </main>
    </div>
  );
}

export default Admin;
