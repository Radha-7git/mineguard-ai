import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MineGuard AI – Intelligent Mine Safety & Rescue Rover',
  description: 'Autonomous intelligent rover designed to detect toxic gases, monitor underground mine conditions, locate trapped workers, and provide real-time situational awareness during emergencies.',
  keywords: ['Mine Safety', 'Rescue Rover', 'AI Robotics', 'Toxic Gas Detection', 'Underground Monitoring', 'YOLOv8', 'FLIR Thermal', 'Subterranean Navigation'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#0F172A] text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
