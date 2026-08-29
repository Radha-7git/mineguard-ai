"use client";

import React, { useState } from 'react';
import { Shield, Github, Mail, Users, Award, ExternalLink, Code2 } from 'lucide-react';
import { Badge } from '../ui/Badge';

export const Footer: React.FC = () => {
  const [showContactModal, setShowContactModal] = useState(false);

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800 text-slate-400 text-sm py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Col 1: Brand Info */}
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.4)]">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
            <span className="text-lg font-bold text-white tracking-wide font-mono">
              MineGuard <span className="text-cyan-400">AI</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Intelligent Subterranean Mine Safety & Rescue Rover system providing autonomous atmospheric monitoring and emergency victim tracking.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <Badge label="Hackathon Edition v3.4" variant="cyan" />
          </div>
        </div>

        {/* Col 2: Project Info */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-bold">Project Details</h4>
          <ul className="space-y-2 text-xs">
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">System Architecture</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">MQ Gas Sensor Array Specs</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">YOLOv8 Edge Model Benchmark</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">LiDAR 3D Point Cloud Protocol</li>
          </ul>
        </div>

        {/* Col 3: Team & Hackathon */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-bold flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-cyan-400" /> Team & Event
          </h4>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-1.5 text-slate-300">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Smart India Hackathon Innovation
            </li>
            <li>Lead Robotics Engineer</li>
            <li>AI Computer Vision Lead</li>
            <li>Embedded Systems Specialist</li>
          </ul>
        </div>

        {/* Col 4: Links & Contact */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-bold">Repository & Contact</h4>
          <div className="flex flex-col gap-2.5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded bg-slate-900 border border-slate-800 text-xs text-slate-200 hover:border-cyan-400 hover:text-cyan-400 transition-all w-fit"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>

            <button
              onClick={() => setShowContactModal(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded bg-slate-900 border border-slate-800 text-xs text-slate-200 hover:border-cyan-400 hover:text-cyan-400 transition-all w-fit cursor-pointer"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Contact Emergency Team</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500">
        <div>© 2026 MineGuard AI Safety Robotics. All Rights Reserved.</div>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <span>STATUS: OPERATIONAL</span>
          <span className="text-cyan-400 font-bold">LATENCY: 12ms</span>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyan-500/40 rounded-xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-lg font-mono font-bold text-cyan-400">Emergency Dispatch Contact</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-slate-300">
              Direct telemetry hotline to MineGuard Mission Command Center:
            </p>
            <div className="p-3 bg-slate-950 rounded border border-slate-800 font-mono text-xs text-cyan-300 space-y-1">
              <div>HOTLINE: +1 (800) MINE-GUARD</div>
              <div>ENCRYPTED FREQ: 433.92 MHz Sub-GHz</div>
              <div>EMAIL: dispatch@mineguard-ai.org</div>
            </div>
            <button
              onClick={() => setShowContactModal(false)}
              className="w-full py-2 bg-cyan-500 text-slate-950 font-bold rounded hover:bg-cyan-400 transition-colors text-xs uppercase"
            >
              Close Window
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
