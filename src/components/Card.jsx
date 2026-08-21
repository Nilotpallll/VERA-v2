import React from 'react';

export default function Card({ children, className = '', title, subtitle, badge, action, noPadding = false }) {
  return (
    <div className={`bg-navy-900/90 border border-navy-700/80 rounded-lg backdrop-blur-sm shadow-xl transition-all duration-200 ${className}`}>
      {(title || badge || action) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-navy-700/80">
          <div>
            <div className="flex items-center gap-2.5">
              {title && <h3 className="font-semibold text-slate-100 text-sm tracking-wide uppercase">{title}</h3>}
              {badge}
            </div>
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={noPadding ? '' : 'p-5'}>
        {children}
      </div>
    </div>
  );
}
