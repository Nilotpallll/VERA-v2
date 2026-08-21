import React from 'react';

export default function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  icon: Icon,
  disabled = false,
  className = '',
  type = 'button'
}) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base font-semibold'
  }[size] || 'px-4 py-2 text-sm';

  const variantClasses = {
    primary: 'bg-teal-300 hover:bg-teal-200 text-[#08201e] font-semibold shadow-lg shadow-teal-950/30 border border-teal-200',
    critical: 'bg-red-600 hover:bg-red-500 text-white font-medium shadow-lg shadow-red-950/50 border border-red-500/50',
    secondary: 'bg-white/10 hover:bg-white/15 text-slate-100 border border-white/10',
    outline: 'bg-transparent hover:bg-white/5 text-slate-300 border border-white/10 hover:border-white/20',
    demo: 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 text-amber-300 border border-amber-500/40 font-medium'
  }[variant] || 'bg-cyan-600 hover:bg-cyan-500 text-white';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-teal-300/40 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}
