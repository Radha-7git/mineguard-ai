"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Skull, AlertTriangle, EyeOff, Waves, Clock, WifiOff } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

export const ProblemSection: React.FC = () => {
  const problems = [
    {
      icon: <Skull className="w-8 h-8 text-red-400" />,
      title: 'Toxic Gas Leakage',
      desc: 'Silent killer gases like Methane (CH4), Carbon Monoxide (CO), and H2S build up rapidly without sensory warning, leading to explosions or asphyxiation.',
      severity: 'Critical Hazard',
      badgeColor: 'text-red-400 border-red-500/30 bg-red-950/40',
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-amber-400" />,
      title: 'Tunnel Collapse',
      desc: 'Subterranean seismic micro-shifts cause sudden ceiling fractures and rockfalls, sealing off emergency egress pathways for rescue teams.',
      severity: 'High Structural Risk',
      badgeColor: 'text-amber-400 border-amber-500/30 bg-amber-950/40',
    },
    {
      icon: <EyeOff className="w-8 h-8 text-cyan-400" />,
      title: 'Zero Visibility',
      desc: 'Dense coal dust, toxic fumes, and pitch darkness disable standard camera systems, making manual navigation extremely hazardous.',
      severity: 'Optical Impediment',
      badgeColor: 'text-cyan-400 border-cyan-500/30 bg-cyan-950/40',
    },
    {
      icon: <Waves className="w-8 h-8 text-blue-400" />,
      title: 'Subterranean Flooding',
      desc: 'Breaching underground water pockets causes rapid tunnel inundation, disabling electronic equipment and trapping miners.',
      severity: 'Environmental Hazard',
      badgeColor: 'text-blue-400 border-blue-500/30 bg-blue-950/40',
    },
    {
      icon: <Clock className="w-8 h-8 text-rose-400" />,
      title: 'Delayed Rescue Operations',
      desc: 'Traditional human rescue teams require hours to evaluate atmospheric safety before entering shafts, forfeiting critical golden hours.',
      severity: 'Life-Critical Delay',
      badgeColor: 'text-rose-400 border-rose-500/30 bg-rose-950/40',
    },
    {
      icon: <WifiOff className="w-8 h-8 text-purple-400" />,
      title: 'Communication Failure',
      desc: 'Thick granite and iron ore strata block conventional radio signals, stranding first responders without surface telemetry links.',
      severity: 'Signal Blackout',
      badgeColor: 'text-purple-400 border-purple-500/30 bg-purple-950/40',
    },
  ];

  return (
    <section id="problems-section" className="relative py-20 px-4 md:px-8 bg-slate-950/80 border-t border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-red-400 mb-2 block">
            Subterranean Hazards & Challenges
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Why Traditional Mine Rescue Operations Fail
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Underground disasters combine toxic atmosphere, physical obstruction, and total blackout. Human first responders face extreme mortality risks without intelligent robotic pre-entry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((prob, idx) => (
            <motion.div
              key={prob.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard glowColor="red" interactive className="p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-700/80">
                      {prob.icon}
                    </div>
                    <span className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded border ${prob.badgeColor}`}>
                      {prob.severity}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 mb-2">
                    {prob.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {prob.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>RISK IMPACT</span>
                  <span className="text-red-400 font-bold">HIGH SEVERITY</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
