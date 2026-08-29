"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Cpu, Radio, Activity, AlertTriangle } from 'lucide-react';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusLog, setStatusLog] = useState('Initializing MineGuard Core OS...');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const logs = [
      { p: 15, msg: 'Calibrating Subterranean LiDAR SLAM...' },
      { p: 35, msg: 'Initializing MQ Gas Sensor Pod (CH4, CO, H2S, O2)...' },
      { p: 55, msg: 'Establishing Encrypted UWB Mesh Link...' },
      { p: 75, msg: 'Loading YOLOv8 Edge AI Neural Weights...' },
      { p: 90, msg: 'Connecting Surface Mission Control telemetry...' },
      { p: 100, msg: 'System Ready. Rover Telemetry Online.' },
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < logs.length) {
        setProgress(logs[currentIdx].p);
        setStatusLog(logs[currentIdx].msg);
        currentIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setCompleted(true);
          if (onComplete) onComplete();
        }, 500);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!completed && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-[100] bg-[#0F172A] bg-radial-glow flex flex-col items-center justify-center p-6 text-slate-100"
        >
          {/* Futuristic Radar Shield Logo */}
          <div className="relative mb-8">
            <div className="w-24 h-24 rounded-full border border-cyan-500/30 flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-full border-2 border-t-cyan-400 border-r-transparent border-b-transparent border-l-transparent animate-spin" />
              <div className="w-16 h-16 rounded-full bg-cyan-950/60 border border-cyan-400/50 flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.4)]">
                <Shield className="w-8 h-8 text-cyan-400 animate-pulse" />
              </div>
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold tracking-wider text-cyan-400 text-glow-cyan mb-2 font-mono uppercase text-center">
            MineGuard AI – Command Center
          </h1>
          <p className="text-xs font-mono text-slate-400 tracking-widest uppercase mb-8">
            Intelligent Subterranean Rescue Rover v3.4
          </p>

          {/* Progress Bar Container */}
          <div className="w-full max-w-md bg-slate-900/90 border border-slate-700/80 p-4 rounded-xl shadow-2xl backdrop-blur-md">
            <div className="flex justify-between items-center text-xs font-mono text-slate-300 mb-2">
              <span className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                SYSTEM BOOT SEQUENCE
              </span>
              <span className="text-cyan-400 font-bold">{progress}%</span>
            </div>

            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-cyan-950">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 via-emerald-400 to-cyan-300 shadow-[0_0_15px_#00E5FF]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.3 }}
              />
            </div>

            <div className="mt-3 text-xs font-mono text-slate-400 truncate flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              {statusLog}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
