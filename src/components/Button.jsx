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
    primary: 'bg-cyan-600 hover:bg-cyan-500 text-white font-medium shadow-lg shadow-cyan-900/30 border border-cyan-500/50',
    critical: 'bg-red-600 hover:bg-red-500 text-white font-medium shadow-lg shadow-red-950/50 border border-red-500/50',
    secondary: 'bg-navy-800 hover:bg-navy-750 text-slate-200 border border-navy-600 hover:border-navy-500',
    outline: 'bg-transparent hover:bg-navy-800/60 text-slate-300 border border-navy-700 hover:border-navy-500',
    demo: 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 text-amber-300 border border-amber-500/40 font-medium'
  }[variant] || 'bg-cyan-600 hover:bg-cyan-500 text-white';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-md transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}
