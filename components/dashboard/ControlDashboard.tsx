"use client";

import React, { useState } from 'react';
import { SidebarNav, DashboardTab } from './SidebarNav';
import { TelemetryCards } from './TelemetryCards';
import { TacticalMineMap } from './TacticalMineMap';
import { AlertsFeed } from './AlertsFeed';
import { TelemetryCharts } from './TelemetryCharts';
import { LiveCameraSection } from '../camera/LiveCameraSection';
import { GlowButton } from '../ui/GlowButton';
import { AlertOctagon, RefreshCw, Shield, Bell, Download } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface ControlDashboardProps {
  onExitDashboard: () => void;
  onOpenEmergency: () => void;
}

export const ControlDashboard: React.FC<ControlDashboardProps> = ({
  onExitDashboard,
  onOpenEmergency,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Left Sidebar */}
      <SidebarNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        alertCount={3}
        onExitDashboard={onExitDashboard}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto p-4 md:p-6 bg-radial-glow space-y-6">
        {/* Dashboard Top Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl md:text-2xl font-black font-mono text-white tracking-tight uppercase">
                Subterranean Command Center
              </h1>
              <Badge label="LIVE TELEMETRY" variant="cyan" />
            </div>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Mine Shaft Alpha-9 • Autonomous Rover Unit #01 • SLAM Node Online
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Emergency Mode Trigger */}
            <GlowButton
              variant="red"
              size="sm"
              icon={<AlertOctagon className="w-4 h-4" />}
              onClick={onOpenEmergency}
            >
              Emergency Mode
            </GlowButton>

            <button
              onClick={() => alert('Exporting live telemetry CSV report...')}
              className="p-2 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/50 transition-colors text-xs font-mono flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">Export Telemetry</span>
            </button>
          </div>
        </div>

        {/* Dynamic View rendering based on activeTab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Top Telemetry Summary Cards */}
            <TelemetryCards />

            {/* Main Center Area: Tactical Map (2/3) + Alerts Right Panel (1/3) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <TacticalMineMap />
              </div>
              <div className="lg:col-span-4">
                <AlertsFeed />
              </div>
            </div>

            {/* Live Camera Feed Integration Preview */}
            <LiveCameraSection />

            {/* Bottom Real-Time Telemetry Line Charts */}
            <TelemetryCharts />
          </div>
        )}

        {activeTab === 'camera' && <LiveCameraSection />}
        {activeTab === 'thermal' && <LiveCameraSection />}
        {activeTab === 'map' && <TacticalMineMap />}
        {activeTab === 'alerts' && <AlertsFeed />}
        {activeTab === 'analytics' && <TelemetryCharts />}

        {activeTab === 'settings' && (
          <div className="p-8 rounded-xl glass-panel border border-slate-800 max-w-2xl mx-auto text-slate-300 space-y-6 font-mono text-xs">
            <h2 className="text-lg font-bold text-white uppercase border-b border-slate-800 pb-3">
              Mission Control System Settings
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-950 rounded border border-slate-800">
                <div>
                  <span className="text-white font-bold block">Sub-GHz Transceiver Frequency</span>
                  <span className="text-slate-400">Default: 433.92 MHz Subterranean Protocol</span>
                </div>
                <Badge label="ACTIVE" variant="cyan" />
              </div>

              <div className="flex justify-between items-center p-3 bg-slate-950 rounded border border-slate-800">
                <div>
                  <span className="text-white font-bold block">YOLOv8 Edge AI Inference Rate</span>
                  <span className="text-slate-400">Current compute: 60.0 FPS @ 12ms latency</span>
                </div>
                <Badge label="OPTIMIZED" variant="green" />
              </div>

              <div className="flex justify-between items-center p-3 bg-slate-950 rounded border border-slate-800">
                <div>
                  <span className="text-white font-bold block">Methane Threshold Alarm Trigger</span>
                  <span className="text-slate-400">Set point: 2.5 PPM CH4</span>
                </div>
                <Badge label="ARMED" variant="red" />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
