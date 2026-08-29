"use client";

import React from 'react';
import {
  LayoutDashboard,
  Video,
  Flame,
  Map,
  AlertTriangle,
  BarChart3,
  Settings,
  Shield,
  Radio,
} from 'lucide-react';
import { Badge } from '../ui/Badge';

export type DashboardTab = 'overview' | 'camera' | 'thermal' | 'map' | 'alerts' | 'analytics' | 'settings';

interface SidebarNavProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  alertCount: number;
  onExitDashboard?: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeTab,
  onSelectTab,
  alertCount,
  onExitDashboard,
}) => {
  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'camera', label: 'Live Camera', icon: <Video className="w-5 h-5" /> },
    { id: 'thermal', label: 'Thermal Camera', icon: <Flame className="w-5 h-5" /> },
    { id: 'map', label: 'Mine Map', icon: <Map className="w-5 h-5" /> },
    {
      id: 'alerts',
      label: 'Alerts',
      icon: <AlertTriangle className="w-5 h-5" />,
      badge: alertCount > 0 ? alertCount : undefined,
    },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 bg-slate-950/90 border-r border-slate-800 flex flex-col justify-between p-4 h-full shrink-0">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-950/90 border border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.4)]">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-base font-bold font-mono text-white tracking-wide">MineGuard AI</h2>
              <span className="text-[10px] font-mono text-cyan-400">MISSION CONTROL</span>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id as DashboardTab)}
                className={`
                  w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 cursor-pointer
                  ${isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-cyan-400' : 'text-slate-500'}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-red-600 text-white font-bold animate-pulse">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer System Status */}
      <div className="pt-4 border-t border-slate-800 space-y-3">
        <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono space-y-1.5">
          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              Mesh Network
            </span>
            <span className="text-emerald-400 font-bold">1.2 Gbps</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full w-[88%]" />
          </div>
        </div>

        {onExitDashboard && (
          <button
            onClick={onExitDashboard}
            className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 rounded-lg text-xs font-mono transition-colors uppercase"
          >
            ← Back to Landing
          </button>
        )}
      </div>
    </aside>
  );
};
