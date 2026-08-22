import React from 'react';
import { getRiskBadgeClasses } from '../utils/riskUtils';

export default function Badge({ 
  children, 
  variant = 'default', 
  riskLevel = null,
  size = 'md',
  className = '' 
}) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm font-semibold'
  }[size] || 'px-2.5 py-1 text-xs';

  let variantClasses = 'bg-navy-800 text-slate-300 border-navy-600';

  if (riskLevel) {
    variantClasses = getRiskBadgeClasses(riskLevel);
  } else if (variant === 'cyan') {
    variantClasses = 'bg-cyan-950/60 text-cyan-300 border-cyan-800/50';
  } else if (variant === 'blue') {
    variantClasses = 'bg-blue-950/60 text-blue-300 border-blue-800/50';
  } else if (variant === 'purple') {
    variantClasses = 'bg-purple-950/60 text-purple-300 border-purple-800/50';
  } else if (variant === 'slate') {
    variantClasses = 'bg-navy-800/90 text-slate-300 border-navy-700';
  }

  return (
    <span className={`inline-flex items-center gap-1.5 font-mono uppercase tracking-wider font-semibold border rounded ${sizeClasses} ${variantClasses} ${className}`}>
      {children}
    </span>
  );
}
