'use client';
import { useEffect, useRef } from 'react';

const COLS = 22;
const ROWS = 16;

export default function GridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function draw() {
      if (!canvas || !ctx) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cellW = canvas.width / COLS;
      const cellH = canvas.height / ROWS;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = 'rgba(232,230,224,0.07)';
      for (let c = 0; c <= COLS; c++) {
        ctx.beginPath();
        ctx.moveTo(c * cellW, 0);
        ctx.lineTo(c * cellW, canvas.height);
        ctx.stroke();
      }
      for (let r = 0; r <= ROWS; r++) {
        ctx.beginPath();
        ctx.moveTo(0, r * cellH);
        ctx.lineTo(canvas.width, r * cellH);
        ctx.stroke();
      }
    }

    draw();
    window.addEventListener('resize', draw, { passive: true });
    return () => window.removeEventListener('resize', draw);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {/* Center-hero anchor — stable, primary atmosphere */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vw',
          height: '70vw',
          background: 'radial-gradient(circle, rgba(93,202,165,0.18) 0%, transparent 65%)',
          borderRadius: '50%',
        }}
      />
      {/* Top-right floating orb */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-12%',
          width: '65vw',
          height: '65vw',
          background: 'radial-gradient(circle, rgba(93,202,165,0.14) 0%, transparent 68%)',
          borderRadius: '50%',
          animation: 'float 12s ease-in-out infinite',
        }}
      />
      {/* Bottom-left orb */}
      <div
        style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-15%',
          width: '70vw',
          height: '70vw',
          background: 'radial-gradient(circle, rgba(93,202,165,0.09) 0%, transparent 65%)',
          borderRadius: '50%',
        }}
      />
      {/* Mid-page fill — ambient for mid-section content */}
      <div
        style={{
          position: 'absolute',
          top: '55%',
          left: '15%',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(circle, rgba(93,202,165,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />
    </div>
  );
}
