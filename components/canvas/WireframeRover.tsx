"use client";

import React, { useEffect, useRef } from 'react';

interface WireframeRoverProps {
  interactiveModuleId?: string | null;
  onSelectModule?: (id: string) => void;
}

export const WireframeRover: React.FC<WireframeRoverProps> = ({
  interactiveModuleId,
  onSelectModule,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    let angle = 0;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // 3D wireframe box nodes relative to rover center
    const roverNodes = [
      // Chassis main body
      { x: -100, y: -40, z: -60 }, { x: 100, y: -40, z: -60 },
      { x: 100, y: 30, z: -60 },  { x: -100, y: 30, z: -60 },
      { x: -100, y: -40, z: 60 },  { x: 100, y: -40, z: 60 },
      { x: 100, y: 30, z: 60 },   { x: -100, y: 30, z: 60 },
      // Top sensor mast pod
      { x: -30, y: -90, z: -30 },  { x: 30, y: -90, z: -30 },
      { x: 30, y: -40, z: -30 },   { x: -30, y: -40, z: -30 },
      { x: -30, y: -90, z: 30 },   { x: 30, y: -90, z: 30 },
      { x: 30, y: -40, z: 30 },    { x: -30, y: -40, z: 30 },
    ];

    const edges = [
      // Bottom chassis box
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      // Top sensor pod
      [8, 9], [9, 10], [10, 11], [11, 8],
      [12, 13], [13, 14], [14, 15], [15, 12],
      [8, 12], [9, 13], [10, 14], [11, 15],
    ];

    // Wheels
    const wheelCenters = [
      { x: -80, y: 40, z: -75 },
      { x: 80, y: 40, z: -75 },
      { x: -80, y: 40, z: 75 },
      { x: 80, y: 40, z: 75 },
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2 + 10;
      angle += 0.008;

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      // Rotate nodes around Y-axis with 3D projection
      const projected = roverNodes.map((n) => {
        const x1 = n.x * cos - n.z * sin;
        const z1 = n.x * sin + n.z * cos;
        const y1 = n.y;

        // Perspective scale
        const fov = 350;
        const scale = fov / (fov + z1 + 200);
        return {
          x: centerX + x1 * scale,
          y: centerY + y1 * scale,
          scale,
        };
      });

      // Draw wireframe edges
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.6)';
      ctx.lineWidth = 1.5;
      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(projected[i].x, projected[i].y);
        ctx.lineTo(projected[j].x, projected[j].y);
        ctx.stroke();
      });

      // Draw Wheels
      wheelCenters.forEach((wc) => {
        const x1 = wc.x * cos - wc.z * sin;
        const z1 = wc.x * sin + wc.z * cos;
        const scale = 350 / (350 + z1 + 200);
        const wx = centerX + x1 * scale;
        const wy = centerY + wc.y * scale;

        ctx.strokeStyle = 'rgba(255, 152, 0, 0.8)';
        ctx.beginPath();
        ctx.arc(wx, wy, 18 * scale, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(0, 229, 255, 0.4)';
        ctx.fillRect(wx - 2 * scale, wy - 2 * scale, 4 * scale, 4 * scale);
      });

      // Draw Animated Rotating LiDAR Beam from Mast
      const mastTop = projected[8];
      const laserAngle = angle * 4;
      const laserDist = 120;
      const lx = mastTop.x + Math.cos(laserAngle) * laserDist;
      const ly = mastTop.y + Math.sin(laserAngle) * 40;

      const grad = ctx.createLinearGradient(mastTop.x, mastTop.y, lx, ly);
      grad.addColorStop(0, 'rgba(0, 229, 255, 0.8)');
      grad.addColorStop(1, 'rgba(0, 229, 255, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mastTop.x, mastTop.y);
      ctx.lineTo(lx, ly);
      ctx.stroke();

      // Pulse target lock around Mast Sensor
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.8)';
      ctx.beginPath();
      ctx.arc(mastTop.x, mastTop.y, (12 + Math.sin(angle * 5) * 4) * mastTop.scale, 0, Math.PI * 2);
      ctx.stroke();

      // Draw Grid Radar Floor under rover
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY + 50, 180, 70, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(centerX, centerY + 50, 120, 45, 0, 0, Math.PI * 2);
      ctx.stroke();

      // HUD annotations
      ctx.fillStyle = 'rgba(0, 229, 255, 0.9)';
      ctx.font = '10px monospace';
      ctx.fillText(`YOLOv8 TARGET LOCK: CHASSIS #01`, centerX - 90, centerY - 110);
      ctx.fillText(`SLAM 3D POINT CLOUD: ACTIVE`, centerX - 90, centerY + 110);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[380px] flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />
    </div>
  );
};
