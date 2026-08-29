export interface TelemetryPoint {
  time: string;
  methane: number; // PPM or % LEL
  co: number; // PPM
  temperature: number; // °C
  humidity: number; // %
  pressure: number; // hPa
  o2: number; // %
  h2s: number; // PPM
}

export const INITIAL_SENSOR_DATA: TelemetryPoint[] = [
  { time: '14:00:00', methane: 0.4, co: 12, temperature: 24.2, humidity: 62, pressure: 1013, o2: 20.9, h2s: 0.1 },
  { time: '14:02:00', methane: 0.5, co: 14, temperature: 24.5, humidity: 63, pressure: 1013, o2: 20.8, h2s: 0.1 },
  { time: '14:04:00', methane: 0.4, co: 15, temperature: 25.1, humidity: 64, pressure: 1012, o2: 20.8, h2s: 0.2 },
  { time: '14:06:00', methane: 0.7, co: 18, temperature: 25.8, humidity: 64, pressure: 1012, o2: 20.7, h2s: 0.2 },
  { time: '14:08:00', methane: 1.2, co: 22, temperature: 26.4, humidity: 65, pressure: 1011, o2: 20.5, h2s: 0.4 },
  { time: '14:10:00', methane: 1.8, co: 29, temperature: 27.1, humidity: 66, pressure: 1011, o2: 20.3, h2s: 0.7 },
  { time: '14:12:00', methane: 2.5, co: 38, temperature: 27.9, humidity: 67, pressure: 1010, o2: 19.9, h2s: 1.1 },
  { time: '14:14:00', methane: 3.1, co: 45, temperature: 28.5, humidity: 68, pressure: 1009, o2: 19.4, h2s: 1.5 },
  { time: '14:16:00', methane: 2.8, co: 41, temperature: 28.2, humidity: 67, pressure: 1010, o2: 19.6, h2s: 1.3 },
  { time: '14:18:00', methane: 2.2, co: 34, temperature: 27.8, humidity: 66, pressure: 1010, o2: 20.1, h2s: 0.9 },
  { time: '14:20:00', methane: 1.9, co: 30, temperature: 27.5, humidity: 65, pressure: 1011, o2: 20.4, h2s: 0.6 },
  { time: '14:22:00', methane: 2.4, co: 36, temperature: 28.1, humidity: 66, pressure: 1010, o2: 20.0, h2s: 0.8 },
];

export function generateNextTelemetry(last: TelemetryPoint): TelemetryPoint {
  const now = new Date();
  const timeStr = now.toTimeString().split(' ')[0];

  const methaneDelta = (Math.random() - 0.48) * 0.3;
  const coDelta = (Math.random() - 0.48) * 2;
  const tempDelta = (Math.random() - 0.5) * 0.2;
  const humDelta = (Math.random() - 0.5) * 0.5;

  return {
    time: timeStr,
    methane: Math.max(0.1, Math.min(5.0, Number((last.methane + methaneDelta).toFixed(2)))),
    co: Math.max(5, Math.min(100, Math.round(last.co + coDelta))),
    temperature: Math.max(18, Math.min(42, Number((last.temperature + tempDelta).toFixed(1)))),
    humidity: Math.max(40, Math.min(95, Math.round(last.humidity + humDelta))),
    pressure: Math.max(990, Math.min(1030, Math.round(last.pressure + (Math.random() - 0.5)))),
    o2: Math.max(16.0, Math.min(21.0, Number((last.o2 - methaneDelta * 0.2).toFixed(1)))),
    h2s: Math.max(0.0, Math.min(5.0, Number((last.h2s + (Math.random() - 0.5) * 0.1).toFixed(1)))),
  };
}
