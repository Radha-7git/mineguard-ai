"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertOctagon, Siren, ShieldAlert, CheckCircle2, Volume2, VolumeX, Navigation } from 'lucide-react';
import { GlowButton } from '../ui/GlowButton';
import { Badge } from '../ui/Badge';

interface EmergencyOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyOverlay: React.FC<EmergencyOverlayProps> = ({ isOpen, onClose }) => {
  const [rescueInitiated, setRescueInitiated] = useState(false);
  const [muted, setMuted] = useState(false);

  const handleInitiateRescue = () => {
    setRescueInitiated(true);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[90] bg-red-950/90 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-8 animate-alarm-flash text-white"
      >
        {/* Red Alarm Corner Strobes */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-600 via-amber-500 to-red-600 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-red-600 via-amber-500 to-red-600 animate-pulse" />

        {/* Top Emergency HUD Bar */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10 font-mono text-xs">
          <div className="flex items-center gap-3">
            <Siren className="w-6 h-6 text-red-500 animate-bounce" />
            <span className="text-lg font-extrabold text-red-400 text-glow-red uppercase tracking-wider">
              CRITICAL EMERGENCY OVERRIDE PROTOCOL
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMuted(!muted)}
              className="p-2 rounded bg-red-900/60 border border-red-500/50 hover:bg-red-800 transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4 text-slate-300" /> : <Volume2 className="w-4 h-4 text-red-400 animate-pulse" />}
            </button>
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs font-mono"
            >
              Exit Emergency Mode ✕
            </button>
          </div>
        </div>

        {/* Center Emergency Content */}
        <div className="max-w-2xl w-full text-center space-y-8 relative z-10">
          {!rescueInitiated ? (
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="space-y-6 flex flex-col items-center"
            >
              <div className="w-28 h-28 rounded-full bg-red-900/80 border-4 border-red-500 flex items-center justify-center shadow-[0_0_50px_rgba(239,68,68,0.8)] animate-pulse">
                <AlertOctagon className="w-14 h-14 text-white" />
              </div>

              <div>
                <h1 className="text-3xl md:text-5xl font-black text-white font-mono uppercase tracking-tight text-glow-red mb-3">
                  INITIATE RESCUE PROTOCOL
                </h1>
                <p className="text-red-200 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
                  High Methane gas leak & subterranean worker lock detected in Sector 4B. Activating autonomous siren beacon and dispatching surface extraction vector.
                </p>
              </div>

              {/* BIG INITIATE RESCUE BUTTON */}
              <button
                onClick={handleInitiateRescue}
                className="
                  px-10 py-5 rounded-2xl bg-gradient-to-r from-red-600 via-rose-500 to-red-600 text-white font-extrabold text-xl md:text-2xl uppercase tracking-widest font-mono
                  shadow-[0_0_50px_rgba(239,68,68,0.9)] hover:shadow-[0_0_80px_rgba(239,68,68,1)] border-2 border-red-300 transform hover:scale-105 transition-all duration-300 cursor-pointer animate-pulse
                "
              >
                🚨 INITIATE RESCUE NOW
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 bg-slate-950/90 border-2 border-red-500/80 p-8 rounded-2xl backdrop-blur-md shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(34,197,94,0.6)]">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 animate-bounce" />
              </div>

              <div>
                <Badge label="RESCUE DISPATCH SEQUENCE ACTIVE" variant="green" className="mb-2" />
                <h2 className="text-2xl md:text-3xl font-black text-white font-mono uppercase">
                  EVACUATION VECTOR DEPLOYED
                </h2>
                <p className="text-slate-300 text-xs md:text-sm mt-2">
                  Directional 125dB acoustic beacons & 10,000 lumen strobes initiated. Surface rescue team linked via 433MHz Sub-GHz.
                </p>
              </div>

              {/* Animated Evacuation Path Vector Graphic */}
              <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2 text-left font-mono text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-cyan-400 animate-spin" />
                    AUTONOMOUS ROUTE COMPUTED:
                  </span>
                  <span className="text-cyan-400 font-bold">SECTOR 4B → SHAFT ALPHA</span>
                </div>
                <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-cyan-950">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-300 shadow-[0_0_15px_#22C55E]"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 pt-1">
                  <span>ESTIMATED EXTRACTION TIME: 08:30 MINS</span>
                  <span>PATH INTEGRITY: 96.2%</span>
                </div>
              </div>

              <button
                onClick={() => setRescueInitiated(false)}
                className="px-6 py-2.5 bg-slate-900 border border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-mono uppercase cursor-pointer"
              >
                Reset Emergency State
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
