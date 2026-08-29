"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Thermometer,
  ShieldAlert,
  UserCheck,
  Video,
  Radio,
  MapPin,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';

export const FeaturesSection: React.FC = () => {
  const featureList = [
    {
      title: 'Real-time Gas Monitoring',
      category: 'Atmospheric Safety',
      icon: <Activity className="w-6 h-6 text-cyan-400" />,
      items: ['Methane (CH4)', 'Carbon Monoxide (CO)', 'Oxygen (O2)', 'Hydrogen Sulfide (H2S)'],
      color: 'cyan',
    },
    {
      title: 'Environmental Monitoring',
      category: 'Climate Telemetry',
      icon: <Thermometer className="w-6 h-6 text-orange-400" />,
      items: ['Temperature (°C)', 'Relative Humidity (%)', 'Barometric Pressure (hPa)'],
      color: 'orange',
    },
    {
      title: 'AI Hazard Detection',
      category: 'Predictive Edge Intelligence',
      icon: <ShieldAlert className="w-6 h-6 text-red-400" />,
      items: ['Rockfall & ceiling fracture prediction', 'Gas anomaly pattern classification', 'Early fire & smoke heat detection'],
      color: 'red',
    },
    {
      title: 'Victim Detection',
      category: 'Search & Rescue',
      icon: <UserCheck className="w-6 h-6 text-emerald-400" />,
      items: ['Radiometric FLIR thermal imaging', 'Micro-doppler radar motion detection', 'YOLOv8 human helmet recognition'],
      color: 'green',
    },
    {
      title: 'Live Multi-Feed Stream',
      category: 'Situational Awareness',
      icon: <Video className="w-6 h-6 text-cyan-400" />,
      items: ['Full HD RGB visual feed', 'FLIR color thermal spectrum', '850nm IR tactical night vision'],
      color: 'cyan',
    },
    {
      title: 'Emergency Communication',
      category: 'Ad-hoc Mesh Relay',
      icon: <Radio className="w-6 h-6 text-purple-400" />,
      items: ['Autonomous Wi-Fi node deployment', 'Encrypted Sub-GHz radio link', 'Two-way audio miner intercom'],
      color: 'cyan',
    },
    {
      title: 'Autonomous Route Mapping',
      category: 'SLAM & Pathfinding',
      icon: <MapPin className="w-6 h-6 text-blue-400" />,
      items: ['Real-time 3D point cloud generation', 'Obstacle bypass & hazard rerouting', 'Gas leak safe zone calculation'],
      color: 'cyan',
    },
    {
      title: 'Autonomous Navigation',
      category: 'Subterranean Autopilot',
      icon: <Compass className="w-6 h-6 text-amber-400" />,
      items: ['GPS-denied SLAM positioning', 'All-terrain tank tread chassis drive', 'Fail-safe surface return protocol'],
      color: 'orange',
    },
  ];

  return (
    <section id="features-section" className="relative py-24 px-4 md:px-8 bg-slate-950/90">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge label="Comprehensive Subterranean Capabilities" variant="cyan" className="mb-3" />
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Engineered for Extreme Rescue Missions
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Every feature is designed with zero-tolerance reliability, empowering command center operators with instant real-time telemetry and decision support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureList.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <GlassCard
                glowColor={feat.color as any}
                interactive
                className="p-6 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-700/80">
                      {feat.icon}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      {feat.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 mb-3">
                    {feat.title}
                  </h3>

                  <ul className="space-y-2">
                    {feat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-cyan-400">
                  <span>TELEMETRY ONLINE</span>
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
