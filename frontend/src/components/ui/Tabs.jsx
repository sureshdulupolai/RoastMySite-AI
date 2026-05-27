import React from 'react';
import { motion } from 'framer-motion';

export function Tabs({ tabs = [], activeTab, onChange, className = "" }) {
  return (
    <div className={`flex border-b border-[#1e293b] p-0.5 overflow-x-auto no-scrollbar gap-1.5 ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              relative px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase font-sans whitespace-nowrap transition-colors duration-200 outline-none
              ${isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'}
            `}
          >
            {/* Active sliding pill background */}
            {isActive && (
              <motion.div
                layoutId="activeTabPill"
                className="absolute inset-0 bg-[#8b5cf6]/10 border-b-2 border-[#8b5cf6] rounded-t-lg -z-0"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
