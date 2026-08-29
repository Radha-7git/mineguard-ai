"use client";

import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, CheckCircle2, Bell, XCircle } from 'lucide-react';
import { INITIAL_ALERTS, AlertItem } from '../../data/alertData';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';

export const AlertsFeed: React.FC = () => {
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);

  const toggleAcknowledge = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, acknowledged: !a.acknowledged } : a))
    );
  };

  const activeAlertsCount = alerts.filter((a) => !a.acknowledged).length;

  return (
    <div className="w-full h-full flex flex-col justify-between rounded-xl glass-panel p-4 border border-slate-700/80">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-red-400 animate-bounce" />
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            Live Emergency Alerts Feed
          </h3>
        </div>
        <Badge
          label={`${activeAlertsCount} ACTIVE`}
          variant={activeAlertsCount > 0 ? 'red' : 'green'}
        />
      </div>

      {/* Alerts Scrollable Feed */}
      <div className="flex-1 space-y-2.5 overflow-y-auto pr-1 max-h-[440px]">
        {alerts.map((alt) => (
          <div
            key={alt.id}
            className={`
              p-3 rounded-lg border transition-all text-xs font-mono
              ${alt.acknowledged
                ? 'bg-slate-950/40 border-slate-800 text-slate-500 opacity-60'
                : alt.type === 'danger'
                ? 'bg-red-950/40 border-red-500/50 text-slate-200 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                : 'bg-amber-950/40 border-amber-500/50 text-slate-200 shadow-[0_0_15px_rgba(255,152,0,0.2)]'
              }
            `}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <span className="font-bold flex items-center gap-1.5 text-slate-100">
                {alt.type === 'danger' ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                ) : (
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                )}
                {alt.title}
              </span>
              <span className="text-[10px] text-slate-400 shrink-0">{alt.timestamp}</span>
            </div>

            <p className="text-[11px] text-slate-300 leading-snug mb-2">{alt.description}</p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[10px]">
              <span className="text-slate-400">{alt.location}</span>
              <button
                onClick={() => toggleAcknowledge(alt.id)}
                className={`px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                  alt.acknowledged
                    ? 'bg-slate-900 text-slate-400 border-slate-800'
                    : 'bg-cyan-950 text-cyan-300 border-cyan-500/50 hover:bg-cyan-900'
                }`}
              >
                {alt.acknowledged ? 'ACKNOWLEDGED' : 'ACKNOWLEDGE'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
