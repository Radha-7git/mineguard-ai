"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Flame, Eye, Scan, UserCheck, ShieldAlert, Crosshair, Sparkles } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';

export const LiveCameraSection: React.FC = () => {
  const [mode, setMode] = useState<'rgb' | 'thermal' | 'night'>('rgb');
  const [showDetectedWorker, setShowDetectedWorker] = useState(true);
  const [showGasLeak, setShowGasLeak] = useState(true);
  const [showSafePath, setShowSafePath] = useState(true);
  const [showDangerZone, setShowDangerZone] = useState(true);

  return (
    <section id="camera-section" className="relative py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header & Mode Switcher Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 p-4 rounded-xl border border-slate-800 backdrop-blur-md">
          <div>
            <div className="flex items-center gap-2">
              <Scan className="w-5 h-5 text-cyan-400 animate-pulse" />
              <h2 className="text-xl font-bold font-mono text-white uppercase tracking-wider">
                Live Subterranean Vision Feed
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Multi-Spectral FLIR & YOLOv8 Vision Processor • 60.0 FPS
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setMode('rgb')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono transition-all cursor-pointer ${
                mode === 'rgb'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Video className="w-4 h-4" />
              RGB HD Feed
            </button>

            <button
              onClick={() => setMode('thermal')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono transition-all cursor-pointer ${
                mode === 'thermal'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(255,152,0,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Flame className="w-4 h-4" />
              FLIR Thermal
            </button>

            <button
              onClick={() => setMode('night')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono transition-all cursor-pointer ${
                mode === 'night'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(34,197,94,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-4 h-4" />
              Night Vision
            </button>
          </div>
        </div>

        {/* Camera Feed Main Frame */}
        <div
          className={`
            relative w-full h-[460px] md:h-[540px] rounded-2xl overflow-hidden border border-cyan-500/40 shadow-2xl transition-all duration-500 flex items-center justify-center
            ${mode === 'rgb' ? 'bg-[#0A101D]' : mode === 'thermal' ? 'bg-gradient-to-br from-indigo-950 via-purple-950 to-orange-950' : 'bg-[#02180E]'}
          `}
        >
          {/* Scanline FX Overlay */}
          <div className="absolute inset-0 scanline pointer-events-none z-10 opacity-30" />

          {/* Mode Background Visual Simulation */}
          <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
            {mode === 'rgb' && (
              <div className="w-full h-full bg-blueprint-grid opacity-20" />
            )}
            {mode === 'thermal' && (
              <div className="w-80 h-80 rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-yellow-300 blur-3xl opacity-50 animate-pulse" />
            )}
            {mode === 'night' && (
              <div className="w-full h-full bg-gradient-to-t from-emerald-950 to-transparent opacity-60" />
            )}
          </div>

          {/* Top Camera Status Overlay HUD */}
          <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center text-xs font-mono bg-slate-950/80 p-3 rounded-lg border border-slate-800 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-red-500 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                REC ●
              </span>
              <span className="text-slate-300">CAM_01_DEEP_SHAFT_4B</span>
              <Badge label={mode.toUpperCase()} variant="cyan" />
            </div>

            <div className="flex items-center gap-4 text-slate-400">
              <span>LATENCY: 11.4ms</span>
              <span>1920x1080 @ 60 FPS</span>
            </div>
          </div>

          {/* AI Overlay Layer: Detected Worker Bounding Box */}
          {showDetectedWorker && (
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: [0.98, 1.02, 0.98] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute top-[28%] right-[22%] z-20 w-44 h-56 border-2 border-emerald-400 bg-emerald-500/10 rounded-lg p-2 flex flex-col justify-between shadow-[0_0_20px_rgba(34,197,94,0.4)]"
            >
              <div className="bg-emerald-950/90 text-emerald-300 text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/50 flex items-center justify-between">
                <span>WORKER #04</span>
                <span className="font-bold">98.4%</span>
              </div>
              <div className="flex justify-between items-end text-[9px] font-mono text-emerald-400">
                <span>HEARTBEAT: 94 BPM</span>
                <Crosshair className="w-3.5 h-3.5 animate-spin" />
              </div>
            </motion.div>
          )}

          {/* AI Overlay Layer: Methane Gas Leak Plume */}
          {showGasLeak && (
            <motion.div
              initial={{ opacity: 0.6 }}
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute top-[35%] left-[20%] z-20 w-52 h-40 border-2 border-dashed border-red-500 bg-red-500/15 rounded-full p-3 flex flex-col items-center justify-center text-center shadow-[0_0_30px_rgba(239,68,68,0.5)]"
            >
              <div className="bg-red-950/90 text-red-300 text-[10px] font-mono px-2 py-1 rounded border border-red-500/60 font-bold mb-1">
                ⚠️ CH4 GAS ANOMALY
              </div>
              <span className="text-[10px] font-mono text-slate-200">READING: 3.1 PPM</span>
            </motion.div>
          )}

          {/* AI Overlay Layer: Safe Path Navigation Vector */}
          {showSafePath && (
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 w-80 h-32 border-b-4 border-cyan-400 border-dashed opacity-80 flex items-center justify-center">
              <span className="bg-cyan-950/90 text-cyan-300 text-[10px] font-mono px-3 py-1 rounded-full border border-cyan-400 shadow-[0_0_15px_#00E5FF]">
                ← OPTIMAL EVACUATION VECTOR →
              </span>
            </div>
          )}

          {/* Bottom Overlay Controls */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 bg-slate-950/85 p-3 rounded-lg border border-slate-800 backdrop-blur-md">
            <span className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              YOLOv8 EDGE AI OVERLAYS:
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setShowDetectedWorker(!showDetectedWorker)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all cursor-pointer ${
                  showDetectedWorker
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
                    : 'bg-slate-900 text-slate-500 border-slate-800'
                }`}
              >
                Worker Detection
              </button>

              <button
                onClick={() => setShowGasLeak(!showGasLeak)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all cursor-pointer ${
                  showGasLeak
                    ? 'bg-red-950 text-red-300 border-red-500/50'
                    : 'bg-slate-900 text-slate-500 border-slate-800'
                }`}
              >
                Gas Leak Plume
              </button>

              <button
                onClick={() => setShowSafePath(!showSafePath)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all cursor-pointer ${
                  showSafePath
                    ? 'bg-cyan-950 text-cyan-300 border-cyan-500/50'
                    : 'bg-slate-900 text-slate-500 border-slate-800'
                }`}
              >
                Safe Path
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
