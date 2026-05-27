import React from 'react';
import { GlassCard } from '../ui/GlassCard';

export function EmptyState({
  title = "No audits found",
  description = "Start analyzing your first website to populate this screen.",
  icon,
  actionButton,
  className = ""
}) {
  return (
    <GlassCard className={`flex flex-col items-center justify-center text-center py-12 px-6 border-dashed border-[#1e293b] ${className}`}>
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
}

export default EmptyState;
