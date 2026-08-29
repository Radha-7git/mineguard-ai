"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'orange' | 'red' | 'green' | 'none';
  interactive?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glowColor = 'none',
  interactive = false,
  onClick,
}) => {
  const glowStyles = {
    cyan: 'hover:border-cyan-400/60 hover:shadow-[0_0_30px_rgba(0,229,255,0.25)]',
    orange: 'hover:border-orange-500/60 hover:shadow-[0_0_30px_rgba(255,152,0,0.25)]',
    red: 'hover:border-red-500/60 hover:shadow-[0_0_30px_rgba(239,68,68,0.25)]',
    green: 'hover:border-emerald-500/60 hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]',
    none: '',
  };

  return (
    <motion.div
      whileHover={interactive ? { y: -4, transition: { duration: 0.2 } } : undefined}
      whileTap={interactive && onClick ? { scale: 0.98 } : undefined}
      onClick={onClick}
      className={`
        relative rounded-xl backdrop-blur-md bg-slate-900/70 border border-slate-800/80
        shadow-xl overflow-hidden transition-all duration-300
        ${interactive ? 'cursor-pointer' : ''}
        ${glowStyles[glowColor]}
        ${className}
      `}
    >
      {/* Corner bracket decorative elements for command center aesthetic */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400/40 pointer-events-none" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400/40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400/40 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400/40 pointer-events-none" />

      {children}
    </motion.div>
  );
};
