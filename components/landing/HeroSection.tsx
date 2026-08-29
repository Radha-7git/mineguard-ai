"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Eye, Activity, Play, Compass, Radio } from 'lucide-react';
import { GlowButton } from '../ui/GlowButton';
import { Badge } from '../ui/Badge';
import { BlueprintGrid } from '../canvas/BlueprintGrid';
import { WireframeRover } from '../canvas/WireframeRover';
import { ParticleField } from '../canvas/ParticleField';

interface HeroSectionProps {
  onOpenDashboard: () => void;
  onExploreFeatures: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenDashboard,
  onExploreFeatures,
}) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden bg-radial-glow">
      {/* Background Canvas Layers */}
      <BlueprintGrid />
      <ParticleField />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Top Status Badge */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge label="Autonomous Safety System v3.4" variant="cyan" />
            <Badge label="5G Mesh Connected" variant="green" />
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              Mine Shaft Alpha-9 Active
            </span>
          </div>

          {/* Large Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
            AI-Powered Mine Safety &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 text-glow-cyan">
              Rescue Rover
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed mb-8 max-w-2xl">
            Autonomous intelligent rover designed to detect toxic gases, monitor underground mine conditions, locate trapped workers, and provide real-time situational awareness during emergencies.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <GlowButton
              variant="cyan"
              size="lg"
              icon={<Play className="w-5 h-5 fill-current" />}
              onClick={onOpenDashboard}
            >
              View Dashboard
            </GlowButton>

            <GlowButton
              variant="outline"
              size="lg"
              icon={<Compass className="w-5 h-5" />}
              onClick={onExploreFeatures}
            >
              Explore Features
            </GlowButton>
          </div>

          {/* Key Telemetry Quick Stats Bar */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-slate-800/80 w-full max-w-xl">
            <div className="flex flex-col">
              <span className="text-xs font-mono text-slate-400 uppercase">CH4 Gas Threshold</span>
              <span className="text-lg font-mono font-bold text-cyan-400">0.1 PPM</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono text-slate-400 uppercase">AI AI Model FPS</span>
              <span className="text-lg font-mono font-bold text-emerald-400">60.0 FPS</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono text-slate-400 uppercase">Worker Localization</span>
              <span className="text-lg font-mono font-bold text-amber-400">±10 cm UWB</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Rotating 3D Wireframe Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <div className="relative w-full h-[420px] rounded-2xl glass-panel p-2 overflow-hidden border border-cyan-500/30 box-glow-cyan">
            {/* Corner Bracket Accents */}
            <div className="absolute top-3 left-3 text-xs font-mono text-cyan-400 flex items-center gap-1.5 z-10 bg-slate-950/80 px-2.5 py-1 rounded border border-cyan-500/40">
              <Activity className="w-3.5 h-3.5 animate-spin" />
              LIVE WIREFRAME HUD
            </div>

            <div className="absolute bottom-3 right-3 text-xs font-mono text-slate-400 z-10 bg-slate-950/80 px-2.5 py-1 rounded border border-slate-800">
              LIDAR SLAM v3.2
            </div>

            {/* Wireframe Rover Canvas */}
            <WireframeRover />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
