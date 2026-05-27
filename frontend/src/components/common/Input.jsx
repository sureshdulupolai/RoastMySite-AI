import React from 'react';

export function Input({
  type = 'text',
  placeholder,
  value,
  onChange,
  label,
  error,
  icon,
  required = false,
  className = '',
  id
}) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-slate-400 font-sans tracking-wide">
          {label} {required && <span className="text-[#8b5cf6]">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-4 text-slate-400 pointer-events-none select-none flex items-center justify-center">
            {icon}
          </div>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`
            w-full h-11 bg-[#0f172a]/30 rounded-xl border border-[#1e293b] px-4 text-sm text-white placeholder-slate-500
            transition-all duration-200 outline-none
            focus:border-[#8b5cf6]/50 focus:ring-1 focus:ring-[#8b5cf6]/30 focus:bg-[#0f172a]/60
            ${icon ? 'pl-11' : ''}
            ${error ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/10' : ''}
          `}
        />
      </div>
      {error && (
        <span className="text-[11px] font-sans text-rose-400 mt-0.5 pl-1">
          {error}
        </span>
      )}
    </div>
  );
}

export default Input;
