import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function ScoreMeter({ score = 0, size = 180, strokeWidth = 14 }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    // Animate score display on mount or change
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 150);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  // Determine score color scheme
  let color = "stroke-[#rose-500]";
  let glowColor = "shadow-rose-500/20";
  let textColor = "text-rose-400";
  let statusText = "SAVAGE CRITIQUE REQUIRED 😭";

  if (score >= 80) {
    color = "stroke-[#10b981]"; // Success Emerald
    glowColor = "shadow-emerald-500/20";
    textColor = "text-emerald-400";
    statusText = "COMPLETELY PASSABLE 💎";
  } else if (score >= 60) {
    color = "stroke-[#06b6d4]"; // Accent Cyan
    glowColor = "shadow-cyan-500/20";
    textColor = "text-cyan-400";
    statusText = "SLIGHTLY OUTDATED 🧐";
  } else {
    color = "stroke-[#f43f5e]"; // Danger Rose
    glowColor = "shadow-rose-500/20";
    textColor = "text-rose-500";
    statusText = "EMOTIONAL DAMAGE AREA 😭";
  }

  return (
    <div className="flex flex-col items-center justify-center select-none font-sans">
      <div className="relative" style={{ width: size, height: size }}>
        
        {/* Background track ring */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-[#1e293b]/40 fill-none"
            strokeWidth={strokeWidth}
          />
          
          {/* Animated active scoring track */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className={`fill-none ${color} transition-all duration-1000 ease-out`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            strokeLinecap="round"
          />
        </svg>

        {/* Text score label in the center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-5xl font-black font-sans text-white leading-none tracking-tight flex items-baseline"
          >
            {animatedScore}
            <span className="text-xs text-slate-500 font-semibold ml-0.5">/100</span>
          </motion.span>
          <span className={`text-[9px] font-bold tracking-widest uppercase mt-1 ${textColor}`}>
            Score
          </span>
        </div>
      </div>
      
      {/* Visual Status Tag */}
      <div className={`mt-4 px-3.5 py-1 rounded-full border border-current/10 bg-[#0f172a]/60 text-[10px] font-bold tracking-wider ${textColor} shadow-lg shadow-[#020617]`}>
        {statusText}
      </div>
    </div>
  );
}

export default ScoreMeter;
