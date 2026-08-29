export interface MineMarker {
  id: string;
  name: string;
  type: 'rover' | 'victim' | 'gas_leak' | 'structural_hazard' | 'base_station';
  x: number; // percentage on map canvas (0-100)
  y: number; // percentage on map canvas (0-100)
  status: 'Normal' | 'Critical' | 'Warning' | 'Dispatched';
  detail: string;
  time: string;
}

export interface MapSector {
  id: string;
  name: string;
  polygon: { x: number; y: number }[];
  riskLevel: 'Safe' | 'Moderate' | 'Hazardous' | 'Extreme';
  gasConcentration: string;
  tunnelIntegrity: number; // %
}

export const MINE_MARKERS: MineMarker[] = [
  {
    id: 'rover-1',
    name: 'MineGuard Rover #01',
    type: 'rover',
    x: 42,
    y: 58,
    status: 'Normal',
    detail: 'Navigating Sector 4B Shaft. Telemetry streaming live.',
    time: '14:22:15',
  },
  {
    id: 'victim-1',
    name: 'Worker #04 (J. Miller)',
    type: 'victim',
    x: 68,
    y: 74,
    status: 'Critical',
    detail: 'Thermal vital signal detected. Heartbeat: 94 BPM. Helmet tag #042.',
    time: '14:20:02',
  },
  {
    id: 'victim-2',
    name: 'Worker #09 (R. Vance)',
    type: 'victim',
    x: 74,
    y: 80,
    status: 'Critical',
    detail: 'Motion tag responsive. High ambient CO ambient area.',
    time: '14:21:40',
  },
  {
    id: 'gas-leak-1',
    name: 'Methane Plume Leak Alpha',
    type: 'gas_leak',
    x: 35,
    y: 40,
    status: 'Critical',
    detail: 'CH4 reading 3.1 PPM (> 2.5 Safety Threshold). Accumulation detected.',
    time: '14:14:22',
  },
  {
    id: 'hazard-1',
    name: 'Tunnel Ceiling Fracture',
    type: 'structural_hazard',
    x: 52,
    y: 30,
    status: 'Warning',
    detail: 'Seismic acoustic sensors flag 12Hz micro-vibrations.',
    time: '14:08:10',
  },
  {
    id: 'base-station',
    name: 'Surface Command Hub',
    type: 'base_station',
    x: 10,
    y: 15,
    status: 'Normal',
    detail: 'Primary Sub-GHz Transceiver array active.',
    time: '14:00:00',
  },
];

export const MINE_SECTORS: MapSector[] = [
  {
    id: 'sec-1',
    name: 'Surface Entry Shaft A',
    polygon: [{ x: 5, y: 10 }, { x: 25, y: 10 }, { x: 25, y: 30 }, { x: 5, y: 30 }],
    riskLevel: 'Safe',
    gasConcentration: 'CH4: 0.1% | CO: 4 PPM',
    tunnelIntegrity: 98,
  },
  {
    id: 'sec-2',
    name: 'Sub-Level 2 Shaft B',
    polygon: [{ x: 28, y: 15 }, { x: 55, y: 15 }, { x: 55, y: 45 }, { x: 28, y: 45 }],
    riskLevel: 'Hazardous',
    gasConcentration: 'CH4: 3.1% | CO: 45 PPM',
    tunnelIntegrity: 74,
  },
  {
    id: 'sec-3',
    name: 'Deep Tunnel Sector 4B',
    polygon: [{ x: 58, y: 50 }, { x: 85, y: 50 }, { x: 85, y: 88 }, { x: 58, y: 88 }],
    riskLevel: 'Extreme',
    gasConcentration: 'CH4: 4.8% | CO: 78 PPM',
    tunnelIntegrity: 62,
  },
];

export const SAFE_RESCUE_PATH = [
  { x: 10, y: 15 },
  { x: 20, y: 22 },
  { x: 30, y: 35 },
  { x: 42, y: 58 },
  { x: 55, y: 65 },
  { x: 68, y: 74 },
  { x: 74, y: 80 },
];
