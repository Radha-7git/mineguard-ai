export interface TechItem {
  name: string;
  category: 'Software Framework' | 'AI & Vision' | 'Hardware & Embedded' | 'Sensory & Optics';
  iconName: string;
  description: string;
  badgeColor: string;
}

export const TECH_STACK: TechItem[] = [
  {
    name: 'React 18',
    category: 'Software Framework',
    iconName: 'Atom',
    description: 'Declarative component system powering interactive mission control UI.',
    badgeColor: 'border-cyan-500/50 text-cyan-400 bg-cyan-950/30',
  },
  {
    name: 'Next.js App Router',
    category: 'Software Framework',
    iconName: 'Globe',
    description: 'Performant full-stack architecture with server/client component optimization.',
    badgeColor: 'border-slate-500/50 text-slate-200 bg-slate-900/50',
  },
  {
    name: 'Tailwind CSS',
    category: 'Software Framework',
    iconName: 'Palette',
    description: 'Custom dark charcoal theme system with glowing accent tokens.',
    badgeColor: 'border-cyan-400/50 text-cyan-300 bg-cyan-950/40',
  },
  {
    name: 'Framer Motion',
    category: 'Software Framework',
    iconName: 'Sparkles',
    description: 'Hardware-accelerated fluid motion transitions, gesture controls, and layout morphing.',
    badgeColor: 'border-purple-500/50 text-purple-400 bg-purple-950/30',
  },
  {
    name: 'TensorFlow Edge',
    category: 'AI & Vision',
    iconName: 'Cpu',
    description: 'Edge AI inferencing for subterranean hazard anomaly classification.',
    badgeColor: 'border-orange-500/50 text-orange-400 bg-orange-950/30',
  },
  {
    name: 'OpenCV',
    category: 'AI & Vision',
    iconName: 'Eye',
    description: 'Computer vision framework for video processing, optical flow, and obstacle segmentation.',
    badgeColor: 'border-emerald-500/50 text-emerald-400 bg-emerald-950/30',
  },
  {
    name: 'YOLOv8 Real-Time AI',
    category: 'AI & Vision',
    iconName: 'Scan',
    description: 'Sub-millisecond object detection model tuned for low-light miner helmet tag detection.',
    badgeColor: 'border-yellow-500/50 text-yellow-400 bg-yellow-950/30',
  },
  {
    name: 'ESP32 Dual-Core Micro',
    category: 'Hardware & Embedded',
    iconName: 'Microchip',
    description: 'Low-power Wi-Fi/Bluetooth Sub-GHz mesh node controller with dual 240MHz cores.',
    badgeColor: 'border-red-500/50 text-red-400 bg-red-950/30',
  },
  {
    name: 'Arduino Mega Pro',
    category: 'Hardware & Embedded',
    iconName: 'CircuitBoard',
    description: 'Explosion-proof actuator driver and multi-channel analog sensor acquisition subsystem.',
    badgeColor: 'border-teal-500/50 text-teal-400 bg-teal-950/30',
  },
  {
    name: 'MQ Multi-Gas Sensors',
    category: 'Sensory & Optics',
    iconName: 'Activity',
    description: 'MQ-4, MQ-7, and MQ-135 electrochemical gas sensor pods for toxic gas detection.',
    badgeColor: 'border-amber-500/50 text-amber-400 bg-amber-950/30',
  },
  {
    name: 'FLIR Thermal Core',
    category: 'Sensory & Optics',
    iconName: 'Flame',
    description: 'Radiometric long-wave infrared camera core calibrated for life sign thermal imagery.',
    badgeColor: 'border-rose-500/50 text-rose-400 bg-rose-950/30',
  },
  {
    name: 'LiDAR 360° Scanner',
    category: 'Sensory & Optics',
    iconName: 'Radar',
    description: 'Solid-state 3D LiDAR for autonomous subterranean mapping without satellite signals.',
    badgeColor: 'border-blue-500/50 text-blue-400 bg-blue-950/30',
  },
];
