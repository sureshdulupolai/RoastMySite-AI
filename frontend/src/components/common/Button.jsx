import React from 'react';
import { motion } from 'framer-motion';

export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className = ''
}) {
  const baseStyles = "inline-flex items-center justify-center font-sans font-medium rounded-xl transition-all duration-200 outline-none focus:ring-2 focus:ring-violet-500/40 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-[#8b5cf6] hover:bg-[#7c3aed] text-white shadow-lg shadow-[#8b5cf6]/20 border border-[#8b5cf6]/50 active:scale-[0.98]",
    secondary: "bg-[#0f172a] hover:bg-[#1e293b] border border-[#1e293b] text-slate-200 hover:text-white active:scale-[0.98]",
    accent: "bg-[#06b6d4] hover:bg-[#0891b2] text-white shadow-lg shadow-[#06b6d4]/20 border border-[#06b6d4]/50 active:scale-[0.98]",
    glass: "bg-white/5 hover:bg-white/10 border border-white/10 text-white backdrop-blur-md active:scale-[0.98]",
    danger: "bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-600/20 active:scale-[0.98]"
  };

  const sizes = {
    sm: "px-3 h-9 text-xs gap-1.5",
    md: "px-5 h-11 text-sm gap-2",
    lg: "px-7 h-13 text-base gap-2.5"
  };

  return (
    <motion.button
      whileHover={{ y: disabled || loading ? 0 : -1 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </>
      ) : children}
    </motion.button>
  );
}

export default Button;
