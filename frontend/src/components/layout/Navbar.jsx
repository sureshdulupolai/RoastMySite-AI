import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Flame, Shield, LogOut, Settings, BarChart2, HelpCircle, History, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1e293b]/70 bg-[#020617]/75 backdrop-blur-xl px-6 h-16 flex items-center justify-between">
      
      {/* Brand Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center text-white shadow-lg shadow-[#8b5cf6]/20">
          <Flame className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300 fill-white/10" />
        </div>
        <span className="font-sans font-black tracking-tight text-lg text-white">
          RoastMySite<span className="text-[#06b6d4]">.AI</span>
        </span>
      </Link>

      {/* Center Navigation Links Removed as requested by user */}


      {/* Auth Interface */}
      <div className="flex items-center gap-3">
        {isAuthenticated ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 p-1 rounded-full border border-[#1e293b] hover:border-[#8b5cf6]/40 transition-colors"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full border border-[#1e293b] object-cover"
              />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-0 cursor-default" onClick={() => setDropdownOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2.5 w-60 rounded-2xl border border-[#1e293b] bg-[#0f172a] p-2 shadow-2xl z-10"
                  >
                    {/* Header info */}
                    <div className="px-3.5 py-3 border-b border-[#1e293b] mb-1.5 overflow-hidden">
                      <h4 className="text-sm font-bold font-sans text-white truncate">{user.name}</h4>
                      <p className="text-[10px] font-sans text-slate-400 truncate mt-0.5">{user.email}</p>
                      <div className="mt-2.5 flex items-center gap-1.5">
                        <span className={`text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full border ${
                          user.role === 'admin' ? 'bg-[#06b6d4]/10 border-[#06b6d4]/20 text-[#06b6d4]' : 'bg-[#8b5cf6]/10 border-[#8b5cf6]/20 text-[#8b5cf6]'
                        }`}>
                          {user.role}
                        </span>
                        {user.connectedGoogleAccount && (
                          <span className="text-[9px] font-bold text-slate-400 flex items-center gap-0.5">
                            <span className="w-1 h-1 rounded-full bg-[#10b981]"></span> Google Linked
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions List */}
                    <div className="flex flex-col gap-0.5">
                      <Link
                        to="/dashboard"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold font-sans text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-[#8b5cf6]" />
                        My Dashboard
                      </Link>
                      <Link
                        to="/settings"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold font-sans text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <Settings className="w-4 h-4 text-slate-400" />
                        Account Settings
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold font-sans text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <Shield className="w-4 h-4 text-[#06b6d4]" />
                          System Admin
                        </Link>
                      )}
                      
                      <hr className="border-[#1e293b] my-1" />
                      
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          logout();
                          navigate('/');
                        }}
                        className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-xl text-xs font-semibold font-sans text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-4 py-2 text-xs font-bold font-sans text-slate-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-[#8b5cf6] hover:bg-[#7c3aed] text-xs font-bold font-sans text-white rounded-xl border border-[#8b5cf6]/50 shadow-md shadow-[#8b5cf6]/20 transition-all duration-200"
            >
              Register
            </Link>
          </div>
        )}
      </div>

    </header>
  );
}

export default Navbar;
