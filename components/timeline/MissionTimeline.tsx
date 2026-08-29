"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Navigation, Flame, UserCheck, MapPin, CheckCircle2 } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';

export const MissionTimeline: React.FC = () => {
  const steps = [
    {
      time: '00:00:00',
      title: 'Mission Launch & Sub-GHz Synchronization',
      desc: 'MineGuard Rover #01 deployed from Surface Base Hub. Systems & telemetry online.',
      icon: <Play className="w-5 h-5 text-cyan-400" />,
      status: 'Completed',
    },
    {
      time: '00:05:12',
      title: 'Entered Underground Shaft Alpha',
      desc: 'LiDAR 3D point cloud mapping initialized. Autopilot navigating slope corridor.',
      icon: <Navigation className="w-5 h-5 text-emerald-400" />,
      status: 'Completed',
    },
    {
      time: '00:14:30',
      title: 'CH4 Gas Anomaly Classification',
      desc: 'MQ sensor pod detected 3.1 PPM Methane buildup at Deep Shaft 12.',
      icon: <Flame className="w-5 h-5 text-red-400" />,
      status: 'Completed',
    },
    {
      time: '00:22:15',
      title: 'Trapped Worker Located',
      desc: 'FLIR Thermal camera & UWB tag #042 located heat signature of Worker J. Miller.',
      icon: <UserCheck className="w-5 h-5 text-amber-400" />,
      status: 'Completed',
    },
    {
      time: '00:26:40',
      title: 'Optimal Rescue Evacuation Vector Calculated',
      desc: 'AI Edge pathfinder computed safe egress route bypassing hazard zone.',
      icon: <MapPin className="w-5 h-5 text-cyan-400" />,
      status: 'Completed',
    },
    {
      time: '00:30:00',
      title: 'Surface Command Dispatch Sequence Ready',
      desc: 'Strobe beacons activated. Emergency extraction team dispatched to Shaft 4B.',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
      status: 'Active Goal',
    },
  ];

  return (
    <section id="timeline-section" className="relative py-20 px-4 md:px-8 bg-slate-900/40">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge label="Chronological Mission Telemetry Log" variant="cyan" className="mb-3" />
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3">
            Autonomous Rescue Timeline
          </h2>
          <p className="text-slate-400 text-sm">
            Milestones logged in real-time by MineGuard onboard event recorder.
          </p>
        </div>

        {/* Timeline Stepper */}
        <div className="relative border-l-2 border-cyan-500/30 ml-4 md:ml-32 space-y-10">
          {steps.map((st, idx) => (
            <motion.div
              key={st.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-10"
            >
              {/* Timeline Point Pulse Marker */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-slate-950 border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.5)]">
                {st.icon}
              </div>

              {/* Timestamp tag on desktop */}
              <div className="hidden md:block absolute -left-32 top-2 text-xs font-mono text-cyan-400 font-bold">
                {st.time}
              </div>

              <GlassCard glowColor="cyan" className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-cyan-400 font-bold md:hidden">{st.time}</span>
                  <h3 className="text-base font-bold text-white">{st.title}</h3>
                  <Badge label={st.status} variant={st.status === 'Active Goal' ? 'green' : 'cyan'} />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{st.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
