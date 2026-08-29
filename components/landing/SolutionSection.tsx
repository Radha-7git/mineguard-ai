"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Flame,
  Eye,
  ShieldAlert,
  Cpu,
  UserCheck,
  Radio,
  MapPin,
  Zap,
  AlertTriangle,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { ROVER_MODULES, RoverModule } from '../../data/roverModules';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';

export const SolutionSection: React.FC = () => {
  const [activeModule, setActiveModule] = useState<RoverModule>(ROVER_MODULES[0]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-5 h-5 text-cyan-400" />;
      case 'Flame': return <Flame className="w-5 h-5 text-orange-400" />;
      case 'Eye': return <Eye className="w-5 h-5 text-cyan-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-amber-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 'UserCheck': return <UserCheck className="w-5 h-5 text-cyan-400" />;
      case 'Radio': return <Radio className="w-5 h-5 text-purple-400" />;
      case 'MapPin': return <MapPin className="w-5 h-5 text-blue-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-yellow-400" />;
      case 'AlertTriangle': return <AlertTriangle className="w-5 h-5 text-red-400" />;
      default: return <Activity className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="solution-section" className="relative py-24 px-4 md:px-8 bg-slate-900/60 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge label="Intelligent Hardware & Edge AI Architecture" variant="cyan" className="mb-3" />
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            The Ultimate Autonomous Solution
          </h2>
          <p className="text-slate-300 text-sm md:text-base">
            Hover or select any modular subsystem around the MineGuard Rover payload core to inspect live telemetry sensors and AI detection specs.
          </p>
        </div>

        {/* Modular Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Module Buttons (5 modules) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {ROVER_MODULES.slice(0, 5).map((mod) => {
              const isActive = activeModule.id === mod.id;
              return (
                <motion.div
                  key={mod.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setActiveModule(mod)}
                  className={`
                    p-4 rounded-xl backdrop-blur-md cursor-pointer border transition-all duration-300 flex items-center justify-between
                    ${isActive
                      ? 'bg-slate-800/90 border-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.3)]'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-lg border ${isActive ? 'bg-cyan-950/80 border-cyan-400/60' : 'bg-slate-950 border-slate-800'}`}>
                      {getIcon(mod.icon)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">{mod.name}</h4>
                      <span className="text-[11px] font-mono text-slate-400">{mod.category}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-cyan-400 translate-x-1' : 'text-slate-600'}`} />
                </motion.div>
              );
            })}
          </div>

          {/* Center Tactical Blueprint Frame */}
          <div className="lg:col-span-4 relative flex flex-col items-center justify-center">
            <div className="relative w-full h-[400px] rounded-2xl glass-panel p-6 border border-slate-700/80 flex flex-col items-center justify-center text-center overflow-hidden">
              {/* Circular Radar Sweep Effect */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-72 h-72 rounded-full border border-cyan-500/20 animate-ping" />
                <div className="w-56 h-56 rounded-full border border-dashed border-cyan-400/30 animate-spin" style={{ animationDuration: '20s' }} />
              </div>

              {/* Core Active Module Spotlight Preview */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <div className="w-20 h-20 rounded-2xl bg-cyan-950/80 border-2 border-cyan-400 flex items-center justify-center mb-4 shadow-[0_0_35px_rgba(0,229,255,0.5)]">
                    {getIcon(activeModule.icon)}
                  </div>
                  <h3 className="text-xl font-extrabold text-white mb-1 font-mono">{activeModule.name}</h3>
                  <Badge label={activeModule.status} variant="cyan" className="mb-4" />

                  {/* Specs List */}
                  <div className="w-full bg-slate-950/90 rounded-lg p-3 border border-slate-800 text-left space-y-1.5 font-mono text-xs">
                    {activeModule.specs.map((s) => (
                      <div key={s.label} className="flex justify-between items-center text-slate-300">
                        <span className="text-slate-400">{s.label}:</span>
                        <span className="text-cyan-400 font-bold">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Module Buttons (5 modules) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {ROVER_MODULES.slice(5, 10).map((mod) => {
              const isActive = activeModule.id === mod.id;
              return (
                <motion.div
                  key={mod.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setActiveModule(mod)}
                  className={`
                    p-4 rounded-xl backdrop-blur-md cursor-pointer border transition-all duration-300 flex items-center justify-between
                    ${isActive
                      ? 'bg-slate-800/90 border-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.3)]'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-lg border ${isActive ? 'bg-cyan-950/80 border-cyan-400/60' : 'bg-slate-950 border-slate-800'}`}>
                      {getIcon(mod.icon)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">{mod.name}</h4>
                      <span className="text-[11px] font-mono text-slate-400">{mod.category}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-cyan-400 translate-x-1' : 'text-slate-600'}`} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
