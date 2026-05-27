import React from 'react';

export function SkeletonLoader({ variant = 'card', count = 1, className = "" }) {
  const baseClass = "bg-[#0f172a]/50 border border-[#1e293b]/70 rounded-2xl p-6 animate-pulse w-full";

  const renderSkeleton = () => {
    switch (variant) {
      case 'text':
        return (
          <div className="flex flex-col gap-2.5 w-full">
            <div className="h-4 bg-slate-800 rounded-md w-3/4"></div>
            <div className="h-3 bg-slate-800/60 rounded-md w-full"></div>
            <div className="h-3 bg-slate-800/60 rounded-md w-5/6"></div>
          </div>
        );
      case 'circle':
        return (
          <div className="flex items-center gap-4 w-full">
            <div className="w-12 h-12 rounded-full bg-slate-800"></div>
            <div className="flex-1 flex flex-col gap-2">
              <div className="h-4 bg-slate-800 rounded-md w-1/3"></div>
              <div className="h-3 bg-slate-800/60 rounded-md w-2/3"></div>
            </div>
          </div>
        );
      case 'dashboard':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <div className="md:col-span-1 h-64 bg-[#0f172a]/50 border border-[#1e293b] rounded-2xl animate-pulse"></div>
            <div className="md:col-span-2 flex flex-col gap-6 w-full">
              <div className="h-32 bg-[#0f172a]/50 border border-[#1e293b] rounded-2xl animate-pulse"></div>
              <div className="h-28 bg-[#0f172a]/50 border border-[#1e293b] rounded-2xl animate-pulse"></div>
            </div>
          </div>
        );
      case 'card':
      default:
        return (
          <div className={baseClass}>
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-slate-800"></div>
              <div className="flex flex-col gap-2 flex-1">
                <div className="h-4 bg-slate-800 rounded-md w-1/4"></div>
                <div className="h-3 bg-slate-800/60 rounded-md w-1/2"></div>
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="h-3 bg-slate-800 rounded-md w-full"></div>
              <div className="h-3 bg-slate-800 rounded-md w-11/12"></div>
              <div className="h-3 bg-slate-800 rounded-md w-4/5"></div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`flex flex-col gap-4 w-full ${className}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <React.Fragment key={idx}>{renderSkeleton()}</React.Fragment>
      ))}
    </div>
  );
}

export default SkeletonLoader;
