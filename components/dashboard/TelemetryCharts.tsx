"use client";

import React, { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Activity, Thermometer, Droplets, Flame } from 'lucide-react';
import { INITIAL_SENSOR_DATA, TelemetryPoint, generateNextTelemetry } from '../../data/sensorData';
import { GlassCard } from '../ui/GlassCard';

export const TelemetryCharts: React.FC = () => {
  const [data, setData] = useState<TelemetryPoint[]>(INITIAL_SENSOR_DATA);

  // Live streaming ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const last = prev[prev.length - 1];
        const next = generateNextTelemetry(last);
        const updated = [...prev.slice(1), next];
        return updated;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {/* Methane Chart */}
      <GlassCard glowColor="cyan" className="p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold text-slate-100">Methane (CH4)</span>
          </div>
          <span className="text-xs font-mono text-cyan-400 font-bold">
            {data[data.length - 1]?.methane} PPM
          </span>
        </div>

        <div className="w-full h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" hide />
              <YAxis domain={[0, 5]} hide />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1120', borderColor: '#00E5FF', fontSize: '11px' }}
                itemStyle={{ color: '#00E5FF' }}
              />
              <Line type="monotone" dataKey="methane" stroke="#00E5FF" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Carbon Monoxide (CO) Chart */}
      <GlassCard glowColor="orange" className="p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono font-bold text-slate-100">Carbon Monoxide (CO)</span>
          </div>
          <span className="text-xs font-mono text-amber-400 font-bold">
            {data[data.length - 1]?.co} PPM
          </span>
        </div>

        <div className="w-full h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" hide />
              <YAxis domain={[0, 100]} hide />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1120', borderColor: '#FF9800', fontSize: '11px' }}
                itemStyle={{ color: '#FF9800' }}
              />
              <Line type="monotone" dataKey="co" stroke="#FF9800" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Temperature Chart */}
      <GlassCard glowColor="red" className="p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-red-400" />
            <span className="text-xs font-mono font-bold text-slate-100">Temperature (°C)</span>
          </div>
          <span className="text-xs font-mono text-red-400 font-bold">
            {data[data.length - 1]?.temperature}°C
          </span>
        </div>

        <div className="w-full h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" hide />
              <YAxis domain={[15, 45]} hide />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1120', borderColor: '#EF4444', fontSize: '11px' }}
                itemStyle={{ color: '#EF4444' }}
              />
              <Line type="monotone" dataKey="temperature" stroke="#EF4444" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Humidity Chart */}
      <GlassCard glowColor="green" className="p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono font-bold text-slate-100">Humidity (%)</span>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-bold">
            {data[data.length - 1]?.humidity}%
          </span>
        </div>

        <div className="w-full h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" hide />
              <YAxis domain={[30, 100]} hide />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1120', borderColor: '#22C55E', fontSize: '11px' }}
                itemStyle={{ color: '#22C55E' }}
              />
              <Line type="monotone" dataKey="humidity" stroke="#22C55E" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
};
