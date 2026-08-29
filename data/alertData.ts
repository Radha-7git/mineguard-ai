export interface AlertItem {
  id: string;
  title: string;
  type: 'danger' | 'warning' | 'info' | 'success';
  location: string;
  timestamp: string;
  description: string;
  acknowledged: boolean;
}

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'alt-101',
    title: 'High Methane Concentration Detected',
    type: 'danger',
    location: 'Sector 4B - Shaft 12',
    timestamp: '14:21:04',
    description: 'CH4 reading exceeded safety threshold (3.1 PPM). Automatic spark protection engaged.',
    acknowledged: false,
  },
  {
    id: 'alt-102',
    title: 'Tunnel Instability Warning',
    type: 'warning',
    location: 'Deep Mine Connector B',
    timestamp: '14:18:45',
    description: 'Seismic sensors detect micro-fractures. Structural deformation likelihood 68%.',
    acknowledged: false,
  },
  {
    id: 'alt-103',
    title: 'Low Oxygen Ambient Level',
    type: 'danger',
    location: 'Sector 4B Chamber 3',
    timestamp: '14:15:10',
    description: 'Oxygen level dropped to 19.4% (Threshold: 19.5%). Ventilation booster recommended.',
    acknowledged: false,
  },
  {
    id: 'alt-104',
    title: 'Battery Reserve Warning (22%)',
    type: 'warning',
    location: 'MineGuard Rover #01',
    timestamp: '14:10:00',
    description: 'Estimated operational runtime remaining: 1h 45m under active LiDAR scan mode.',
    acknowledged: true,
  },
  {
    id: 'alt-105',
    title: 'Trapped Worker Thermal Lock',
    type: 'danger',
    location: 'Sector 4B Lower Trench',
    timestamp: '14:22:00',
    description: 'UWB helmet beacon tag #042 heat signature locked by FLIR camera.',
    acknowledged: false,
  },
];
