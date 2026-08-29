"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Globe,
  Palette,
  Sparkles,
  Cpu,
  Eye,
  Scan,
  Microchip,
  CircuitBoard,
  Activity,
  Flame,
  Radar,
} from 'lucide-react';
import { TECH_STACK, TechItem } from '../../data/techStackData';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';

export const TechStackSection: React.FC = () => {
  const getTechIcon = (iconName: string) => {
    switch (iconName) {
      case 'Atom': return <Atom className="w-6 h-6 text-cyan-400" />;
      case 'Globe': return <Globe className="w-6 h-6 text-slate-300" />;
      case 'Palette': return <Palette className="w-6 h-6 text-cyan-400" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-purple-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-orange-400" />;
      case 'Eye': return <Eye className="w-6 h-6 text-emerald-400" />;
      case 'Scan': return <Scan className="w-6 h-6 text-yellow-400" />;
      case 'Microchip': return <Microchip className="w-6 h-6 text-red-400" />;
      case 'CircuitBoard': return <CircuitBoard className="w-6 h-6 text-teal-400" />;
      case 'Activity': return <Activity className="w-6 h-6 text-amber-400" />;
      case 'Flame': return <Flame className="w-6 h-6 text-rose-400" />;
      case 'Radar': return <Radar className="w-6 h-6 text-blue-400" />;
      default: return <Cpu className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="tech-stack-section" className="relative py-20 px-4 md:px-8 bg-slate-900/70 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge label="Hardware & Software Architecture" variant="cyan" className="mb-3" />
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Built with Cutting-Edge Technology
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            From embedded IoT sensors and microcontrollers to high-speed Edge AI inference models and modern web frameworks.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {TECH_STACK.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <GlassCard glowColor="cyan" interactive className="p-5 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      {getTechIcon(tech.iconName)}
                    </div>
                    <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${tech.badgeColor}`}>
                      {tech.category.split(' ')[0]}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-100 mb-1">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
