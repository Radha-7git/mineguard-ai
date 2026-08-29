"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Flame, AlertTriangle, UserCheck, Shield, Layers, Navigation, ZoomIn, ZoomOut } from 'lucide-react';
import { MINE_MARKERS, MINE_SECTORS, SAFE_RESCUE_PATH, MineMarker } from '../../data/mapData';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';

export const TacticalMineMap: React.FC = () => {
  const [selectedMarker, setSelectedMarker] = useState<MineMarker | null>(MINE_MARKERS[0]);
  const [showDangerZones, setShowDangerZones] = useState(true);
  const [showSafePath, setShowSafePath] = useState(true);

  return (
    <div className="relative w-full h-[520px] rounded-xl glass-panel p-4 border border-slate-700/80 flex flex-col justify-between overflow-hidden">
      {/* Map Control Header Bar */}
      <div className="flex items-center justify-between z-10 bg-slate-950/80 p-2.5 rounded-lg border border-slate-800 backdrop-blur-md mb-2">
        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            Sector 4B Subterranean Tactical SLAM Map
          </span>
          <Badge label="LIDAR ONLINE" variant="cyan" />
        </div>

        {/* Map View Toggles */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDangerZones(!showDangerZones)}
            className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all cursor-pointer ${
              showDangerZones
                ? 'bg-red-950/80 text-red-300 border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.3)]'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            Danger Zones
          </button>

          <button
            onClick={() => setShowSafePath(!showSafePath)}
            className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all cursor-pointer ${
              showSafePath
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50 shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            Safe Path
          </button>
        </div>
      </div>

      {/* SVG Canvas Map Area */}
      <div className="relative flex-1 w-full h-full bg-[#080D1A] rounded-lg border border-slate-800/90 overflow-hidden bg-blueprint-grid">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Mine Shaft Walls & Tunnel Corridors */}
          <path
            d="M 5 15 L 25 15 L 30 35 L 42 58 L 55 65 L 85 75 L 85 88 L 58 88 L 40 62 L 20 40 L 5 30 Z"
            fill="rgba(15, 23, 42, 0.7)"
            stroke="rgba(0, 229, 255, 0.25)"
            strokeWidth="0.8"
            strokeDasharray="2 1"
          />

          {/* Danger Heatmap Polygons */}
          {showDangerZones && (
            <>
              {/* Sector 4B High Methane Hazard Zone */}
              <polygon
                points="28,15 55,15 55,45 28,45"
                fill="rgba(239, 68, 68, 0.25)"
                stroke="rgba(239, 68, 68, 0.6)"
                strokeWidth="0.5"
                className="animate-pulse"
              />
              <polygon
                points="58,50 85,50 85,88 58,88"
                fill="rgba(255, 152, 0, 0.2)"
                stroke="rgba(255, 152, 0, 0.5)"
                strokeWidth="0.5"
              />
            </>
          )}

          {/* Glowing Rescue Safe Route Vector */}
          {showSafePath && (
            <polyline
              points={SAFE_RESCUE_PATH.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="#00E5FF"
              strokeWidth="1.2"
              strokeDasharray="3 1.5"
              className="filter drop-shadow-[0_0_8px_#00E5FF]"
            />
          )}

          {/* Dynamic Map Markers */}
          {MINE_MARKERS.map((m) => {
            const isSelected = selectedMarker?.id === m.id;
            return (
              <g
                key={m.id}
                transform={`translate(${m.x}, ${m.y})`}
                onClick={() => setSelectedMarker(m)}
                className="cursor-pointer transition-transform hover:scale-125"
              >
                {/* Marker Pulse Ring */}
                {m.type === 'rover' && (
                  <circle r="4" fill="none" stroke="#00E5FF" strokeWidth="0.6" className="animate-ping" />
                )}
                {m.type === 'victim' && (
                  <circle r="4" fill="none" stroke="#EF4444" strokeWidth="0.6" className="animate-ping" />
                )}
                {m.type === 'gas_leak' && (
                  <circle r="6" fill="rgba(239, 68, 68, 0.2)" stroke="#FF9800" strokeWidth="0.5" className="animate-spin" />
                )}

                {/* Marker Central Icon Container */}
                <circle
                  r="2.5"
                  fill={
                    m.type === 'rover'
                      ? '#00E5FF'
                      : m.type === 'victim'
                      ? '#EF4444'
                      : m.type === 'gas_leak'
                      ? '#FF9800'
                      : '#22C55E'
                  }
                  stroke="#0F172A"
                  strokeWidth="0.8"
                  className={isSelected ? 'filter drop-shadow-[0_0_10px_#00E5FF]' : ''}
                />
              </g>
            );
          })}
        </svg>

        {/* Selected Marker Floating HUD Tooltip */}
        <AnimatePresence>
          {selectedMarker && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-3 left-3 z-20 bg-slate-950/90 border border-cyan-500/50 p-3 rounded-lg backdrop-blur-md max-w-sm text-xs font-mono shadow-2xl"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-cyan-400">{selectedMarker.name}</span>
                <span className="text-[10px] text-slate-400">{selectedMarker.time}</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed mb-2">{selectedMarker.detail}</p>
              <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800 pt-1.5">
                <span>STATUS: <strong className="text-emerald-400">{selectedMarker.status}</strong></span>
                <span>POS: ({selectedMarker.x}%, {selectedMarker.y}%)</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Legend Overlay */}
        <div className="absolute top-3 right-3 z-10 bg-slate-950/85 p-2 rounded border border-slate-800 text-[10px] font-mono space-y-1 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#00E5FF]" />
            <span className="text-slate-200">MineGuard Rover</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_6px_#EF4444]" />
            <span className="text-slate-200">Trapped Worker Tag</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_6px_#FF9800]" />
            <span className="text-slate-200">CH4 Gas Leak Plume</span>
          </div>
        </div>
      </div>
    </div>
  );
};
