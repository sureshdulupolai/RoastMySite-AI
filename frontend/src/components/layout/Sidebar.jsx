import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Copy, History, TrendingUp, Settings, Shield, Flame, ChevronLeft, ChevronRight } from 'lucide-react';
import { safeStorage } from '../../utils/localStorage';

export function Sidebar() {
  const { user, isAdmin } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(() => {
    return safeStorage.getItem('roastmysite_sidebar_collapsed', false);
  });

  const toggleCollapse = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    safeStorage.setItem('roastmysite_sidebar_collapsed', newState);
    // Dispatch a custom window event so pages can optionally adjust layouts in real-time
    window.dispatchEvent(new Event('sidebar-resize'));
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { path: '/compare', label: 'Roast Battle', icon: <Copy className="w-4 h-4" /> },
    { path: '/history', label: 'Audit History', icon: <History className="w-4 h-4" /> },
    { path: '/progress', label: 'Progress Flow', icon: <TrendingUp className="w-4 h-4" /> },
    { path: '/settings', label: 'API & Config', icon: <Settings className="w-4 h-4" /> }
  ];

  return (
    <aside 
      className={`
        hidden lg:flex flex-col border-r border-[#1e293b]/70 bg-[#020617] h-[calc(100vh-4rem)] p-4 flex-shrink-0 font-sans transition-all duration-300 relative
        ${isCollapsed ? 'w-20' : 'w-64'}
      `}
    >
      
      {/* Collapse Toggle Button */}
      <button
        onClick={toggleCollapse}
        className="absolute -right-3.5 top-6 z-10 w-7 h-7 rounded-full bg-[#0f172a] border border-[#1e293b] flex items-center justify-center text-slate-400 hover:text-white hover:border-[#8b5cf6]/50 shadow-md cursor-pointer transition-colors"
      >
        {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
      
      {/* Active Session Info Card */}
      <div className={`rounded-2xl bg-[#0f172a]/40 border border-[#1e293b]/60 p-3 mb-6 overflow-hidden transition-all duration-300 ${isCollapsed ? 'flex justify-center items-center' : ''}`}>
        <div className="flex items-center gap-3">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-10 h-10 rounded-xl border border-[#1e293b] object-cover flex-shrink-0"
          />
          {!isCollapsed && (
            <div className="overflow-hidden">
              <h5 className="text-xs font-bold text-white truncate">{user?.name}</h5>
              <p className="text-[10px] text-slate-400 truncate mt-0.5">{user?.email}</p>
            </div>
          )}
        </div>
        
        {/* Platform usage bar */}
        {!isCollapsed && (
          <div className="mt-4 pt-3.5 border-t border-[#1e293b]/60">
            <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 mb-1.5 uppercase">
              <span>Usage</span>
              <span className="text-slate-300">
                {user?.selectedAiSource === 'platform' 
                  ? `${user?.platformCredits?.used}/${user?.platformCredits?.total}`
                  : `custom active`}
              </span>
            </div>
            {user?.selectedAiSource === 'platform' && (
              <div className="w-full bg-[#1e293b]/50 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-[#8b5cf6] h-full rounded-full" 
                  style={{ width: `${(user?.platformCredits?.used / user?.platformCredits?.total) * 100}%` }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Nav List */}
      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={isCollapsed ? item.label : undefined}
            className={({ isActive }) => `
              flex items-center rounded-xl text-xs font-bold font-sans tracking-wide uppercase transition-all duration-150 border border-transparent
              ${isCollapsed ? 'justify-center p-3 w-12 h-12 mx-auto' : 'px-4 py-3 gap-3'}
              ${isActive 
                ? 'bg-[#8b5cf6]/10 border-[#8b5cf6]/20 text-[#8b5cf6]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}
            `}
          >
            <div className="flex-shrink-0">{item.icon}</div>
            {!isCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}

        {/* Admin Switch inside Nav list if admin */}
        {isAdmin && (
          <NavLink
            to="/admin"
            title={isCollapsed ? "System Admin" : undefined}
            className={({ isActive }) => `
              mt-6 flex items-center rounded-xl text-xs font-bold font-sans tracking-wide uppercase transition-all duration-150 border border-transparent
              ${isCollapsed ? 'justify-center p-3 w-12 h-12 mx-auto' : 'px-4 py-3 gap-3'}
              ${isActive 
                ? 'bg-[#06b6d4]/10 border-[#06b6d4]/20 text-[#06b6d4]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}
            `}
          >
            <div className="flex-shrink-0">
              <Shield className="w-4 h-4 text-[#06b6d4]" />
            </div>
            {!isCollapsed && <span className="text-[#06b6d4]">System Admin</span>}
          </NavLink>
        )}
      </nav>

      {/* Status footer */}
      <div className={`text-[10px] text-slate-500 font-sans leading-relaxed text-center px-2 py-4 border-t border-[#1e293b]/60 flex items-center justify-center gap-1.5 ${isCollapsed ? 'flex-col' : ''}`}>
        <Flame className="w-3.5 h-3.5 text-[#8b5cf6] fill-[#8b5cf6]/10 animate-bounce flex-shrink-0" />
        {!isCollapsed && <span>Spitting hot fire 24/7.</span>}
      </div>

    </aside>
  );
}

export default Sidebar;
