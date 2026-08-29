"use client";

import React from 'react';

interface BadgeProps {
  label: string;
  variant?: 'cyan' | 'orange' | 'red' | 'green' | 'slate';
  pulsing?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'cyan',
  pulsing = true,
  className = '',
}) => {
  const badgeStyles = {
    cyan: 'bg-cyan-950/60 text-cyan-300 border-cyan-500/40',
    orange: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
    red: 'bg-red-950/60 text-red-300 border-red-500/40',
    green: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40',
    slate: 'bg-slate-800/80 text-slate-300 border-slate-600/40',
  };

  const dotStyles = {
    cyan: 'bg-cyan-400 shadow-[0_0_8px_#00E5FF]',
    orange: 'bg-amber-400 shadow-[0_0_8px_#FF9800]',
    red: 'bg-red-500 shadow-[0_0_8px_#EF4444]',
    green: 'bg-emerald-400 shadow-[0_0_8px_#22C55E]',
    slate: 'bg-slate-400',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono tracking-wider font-medium border uppercase backdrop-blur-sm
        ${badgeStyles[variant]}
        ${className}
      `}
    >
      {pulsing && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotStyles[variant]}`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotStyles[variant]}`} />
        </span>
      )}
      <span>{label}</span>
    </span>
  );
};
