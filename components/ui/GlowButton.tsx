"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface GlowButtonProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'orange' | 'red' | 'green' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export const GlowButton: React.FC<GlowButtonProps> = ({
  children,
  variant = 'cyan',
  size = 'md',
  icon,
  onClick,
  className = '',
  disabled = false,
}) => {
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs font-mono tracking-wider',
    md: 'px-5 py-2.5 text-sm font-semibold tracking-wide',
    lg: 'px-7 py-3.5 text-base font-bold tracking-wider',
  };

  const variantStyles = {
    cyan: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,229,255,0.7)] border border-cyan-300',
    orange: 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-[0_0_20px_rgba(255,152,0,0.4)] hover:shadow-[0_0_30px_rgba(255,152,0,0.7)] border border-amber-300',
    red: 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_25px_rgba(239,68,68,0.6)] hover:shadow-[0_0_35px_rgba(239,68,68,0.9)] border border-red-400 animate-pulse',
    green: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.7)] border border-emerald-300',
    outline: 'bg-slate-900/60 hover:bg-slate-800/80 text-cyan-400 border border-cyan-500/50 hover:border-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.15)] hover:shadow-[0_0_25px_rgba(0,229,255,0.35)]',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.04 }}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2.5 rounded-lg uppercase
        transition-all duration-300 select-none cursor-pointer
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${disabled ? 'opacity-50 cursor-not-allowed filter grayscale' : ''}
        ${className}
      `}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{children}</span>
    </motion.button>
  );
};
