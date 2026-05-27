import React from 'react';

export function GlassCard({ children, className = '', hover = true, glow = false, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`
        relative rounded-2xl border border-[#1e293b]/70 bg-[#0f172a]/40 backdrop-blur-xl p-6 transition-all duration-300
        ${hover ? 'hover:-translate-y-1 hover:border-[#8b5cf6]/30 hover:bg-[#0f172a]/60 hover:shadow-2xl hover:shadow-[#8b5cf6]/5' : ''}
        ${glow ? 'shadow-lg shadow-[#8b5cf6]/10 border-[#8b5cf6]/20' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Decorative inner glow */}
      {glow && (
        <div className="absolute -inset-[1px] -z-10 rounded-2xl bg-gradient-to-r from-[#8b5cf6]/20 to-[#06b6d4]/20 opacity-30 blur-lg transition-opacity duration-300"></div>
      )}
      {children}
    </div>
  );
}
export default GlassCard;
