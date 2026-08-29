export interface RoverModule {
  id: string;
  name: string;
  category: 'Sensors' | 'AI & Vision' | 'Comms & Nav' | 'Safety';
  status: 'Operational' | 'Active Scan' | 'Standby' | 'Alert';
  icon: string;
  description: string;
  specs: { label: string; value: string }[];
  position: { x: number; y: number }; // Relative position on interactive blueprint (%)
}

export const ROVER_MODULES: RoverModule[] = [
  {
    id: 'gas-detection',
    name: 'Multi-Gas Sensor Array',
    category: 'Sensors',
    status: 'Operational',
    icon: 'Activity',
    description: 'High-precision MQ & electrochemical sensor pod evaluating CH4, CO, H2S, and O2 levels in real-time.',
    specs: [
      { label: 'Sampling Rate', value: '100 Hz' },
      { label: 'Sensitivity', value: '0.1 PPM' },
      { label: 'Response Time', value: '< 250ms' },
    ],
    position: { x: 20, y: 25 },
  },
  {
    id: 'thermal-camera',
    name: 'FLIR Thermal Imaging Pod',
    category: 'AI & Vision',
    status: 'Active Scan',
    icon: 'Flame',
    description: 'Long-wave infrared thermal sensor capable of penetrating dense smoke, dust, and darkness to locate human heat signatures.',
    specs: [
      { label: 'Resolution', value: '640x480 LWIR' },
      { label: 'Thermal Range', value: '-20°C to +550°C' },
      { label: 'FPS', value: '60 FPS' },
    ],
    position: { x: 75, y: 20 },
  },
  {
    id: 'night-vision',
    name: 'Dual Infrared Night Vision',
    category: 'AI & Vision',
    status: 'Operational',
    icon: 'Eye',
    description: '850nm IR illuminator and high-sensitivity CMOS sensor array for crystal-clear navigation in total pitch darkness.',
    specs: [
      { label: 'Wavelength', value: '850 nm' },
      { label: 'FOV', value: '160° Ultra-Wide' },
      { label: 'Illumination Range', value: '45 meters' },
    ],
    position: { x: 82, y: 45 },
  },
  {
    id: 'structural-monitoring',
    name: 'Structural Seismic & Acoustic Sensor',
    category: 'Sensors',
    status: 'Active Scan',
    icon: 'ShieldAlert',
    description: 'Monitors micro-seismic subterranean vibrations and acoustic reverberations to detect imminent rockfall and roof collapses.',
    specs: [
      { label: 'Frequency Range', value: '0.1 - 500 Hz' },
      { label: 'Structural Accuracy', value: '99.4%' },
      { label: 'Alert Latency', value: '< 10ms' },
    ],
    position: { x: 18, y: 68 },
  },
  {
    id: 'ai-hazard',
    name: 'Onboard Edge AI Accelerator',
    category: 'AI & Vision',
    status: 'Active Scan',
    icon: 'Cpu',
    description: 'Dual Edge TPU neural engine running customized YOLO v8 & OpenCV models for real-time hazard identification.',
    specs: [
      { label: 'Compute Engine', value: '32 TOPS Edge AI' },
      { label: 'Detection Model', value: 'YOLOv8-MineGuard' },
      { label: 'Latency', value: '12ms / frame' },
    ],
    position: { x: 50, y: 35 },
  },
  {
    id: 'worker-tracking',
    name: 'UWB & Thermal Worker Tracker',
    category: 'Comms & Nav',
    status: 'Operational',
    icon: 'UserCheck',
    description: 'Ultra-Wideband triangulation engine detecting RFID/UWB worker helmet tags and heartbeat micro-doppler radar.',
    specs: [
      { label: 'Positional Accuracy', value: '± 10 cm' },
      { label: 'Signal Range', value: '120 meters through rock' },
      { label: 'Concurrent Targets', value: 'Up to 64' },
    ],
    position: { x: 72, y: 72 },
  },
  {
    id: 'wireless-comm',
    name: 'Ad-hoc Mesh Relay Network',
    category: 'Comms & Nav',
    status: 'Operational',
    icon: 'Radio',
    description: 'Deploys autonomous wireless repeater nodes to maintain encrypted 5G/Sub-GHz communication links through deep shafts.',
    specs: [
      { label: 'Node Capacity', value: '12 Auto-Deploy Pods' },
      { label: 'Bandwidth', value: '1.2 Gbps Mesh' },
      { label: 'Range', value: '3.5 km Subterranean' },
    ],
    position: { x: 30, y: 82 },
  },
  {
    id: 'gps-mapping',
    name: 'LiDAR SLAM Surface & Cave Mapper',
    category: 'Comms & Nav',
    status: 'Active Scan',
    icon: 'MapPin',
    description: '360° 3D LiDAR scanner constructing real-time volumetric point clouds of tunnels without requiring GPS satellite lock.',
    specs: [
      { label: 'Points/Sec', value: '1.5 Million' },
      { label: '3D Point Cloud Res', value: '2 mm' },
      { label: 'Range Radius', value: '80 meters' },
    ],
    position: { x: 50, y: 78 },
  },
  {
    id: 'battery-monitoring',
    name: 'Smart LiFePO4 Solid-State Power',
    category: 'Safety',
    status: 'Operational',
    icon: 'Zap',
    description: 'Sub-zero resistant 48V battery pack with dual redundant BMS, regenerative braking, and explosion-proof containment.',
    specs: [
      { label: 'Capacity', value: '3.2 kWh Solid State' },
      { label: 'Operating Time', value: '14 Hours Active' },
      { label: 'Charge Speed', value: '80% in 25 mins' },
    ],
    position: { x: 35, y: 50 },
  },
  {
    id: 'emergency-alerts',
    name: 'Acoustic Siren & Strobe Array',
    category: 'Safety',
    status: 'Standby',
    icon: 'AlertTriangle',
    description: 'High-decibel acoustic directional beacon and multi-spectrum LED strobes to guide disoriented trapped miners to safety.',
    specs: [
      { label: 'Siren Output', value: '125 dB Directional' },
      { label: 'Strobe Intensity', value: '10,000 Lumens' },
      { label: 'Beacon Range', value: '300 meters' },
    ],
    position: { x: 65, y: 55 },
  },
];
