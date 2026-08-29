"use client";

import React, { useEffect, useState } from 'react';
import { BatteryWarning, Radio, Flame, Thermometer, Droplets, Clock } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

interface TelemetryCardsProps {
  currentGasStatus?: 'Normal' | 'Warning' | 'Critical';
  temp?: number;
  humidity?: number;
}

export const TelemetryCards: React.FC<TelemetryCardsProps> = ({
  currentGasStatus = 'Critical',
  temp = 28.2,
  humidity = 66,
}) => {
  const [seconds, setSeconds] = useState(1345); // Mission elapsed seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const cards = [
    {
      title: 'Battery Level',
      value: '22%',
      subtitle: '1h 45m remaining',
      icon: <BatteryWarning className="w-5 h-5 text-amber-400" />,
      color: 'orange',
      badge: 'LOW WARN',
      badgeClass: 'text-amber-400 bg-amber-950/60 border-amber-500/40',
    },
    {
      title: 'Connection',
      value: 'Mesh 5G',
      subtitle: '98.4% Signal Quality',
      icon: <Radio className="w-5 h-5 text-emerald-400" />,
      color: 'green',
      badge: 'ONLINE',
      badgeClass: 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40',
    },
    {
      title: 'Gas Hazard Status',
      value: 'CH4 ALERT',
      subtitle: '3.1 PPM (>2.5 Threshold)',
      icon: <Flame className="w-5 h-5 text-red-400" />,
      color: 'red',
      badge: 'HAZARDOUS',
      badgeClass: 'text-red-400 bg-red-950/60 border-red-500/40 animate-pulse',
    },
    {
      title: 'Temperature',
      value: `${temp.toFixed(1)}°C`,
      subtitle: 'Subterranean Ambient',
      icon: <Thermometer className="w-5 h-5 text-cyan-400" />,
      color: 'cyan',
      badge: 'STABLE',
      badgeClass: 'text-cyan-400 bg-cyan-950/60 border-cyan-500/40',
    },
    {
      title: 'Humidity',
      value: `${humidity}%`,
      subtitle: 'Moisture Level',
      icon: <Droplets className="w-5 h-5 text-blue-400" />,
      color: 'cyan',
      badge: 'NORMAL',
      badgeClass: 'text-blue-400 bg-blue-950/60 border-blue-500/40',
    },
    {
      title: 'Mission Elapsed',
      value: formatTime(seconds),
      subtitle: 'Sector 4B Deployment',
      icon: <Clock className="w-5 h-5 text-cyan-400" />,
      color: 'cyan',
      badge: 'ACTIVE',
      badgeClass: 'text-cyan-400 bg-cyan-950/60 border-cyan-500/40',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-6">
      {cards.map((c) => (
        <GlassCard key={c.title} glowColor={c.color as any} className="p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div className="p-1.5 rounded bg-slate-950 border border-slate-800">{c.icon}</div>
            <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${c.badgeClass}`}>
              {c.badge}
            </span>
          </div>

          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">{c.title}</span>
            <div className="text-xl font-extrabold font-mono text-white tracking-tight">{c.value}</div>
            <span className="text-[10px] font-mono text-slate-400 truncate block mt-0.5">{c.subtitle}</span>
          </div>
        </GlassCard>
      ))}
    </div>
  );
};
