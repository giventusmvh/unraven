'use client';
import { useEffect, useRef } from 'react';

export default function NoiseOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    if (!ctx) return;

    canvas.width = 256;
    canvas.height = 256;

    let frame = 0;
    let rafId: number;
    const imageData = ctx.createImageData(256, 256);
    const buf = imageData.data;

    function tick() {
      if (++frame % 3 === 0) {
        for (let i = 0; i < buf.length; i += 4) {
          const v = (Math.random() * 255) | 0;
          buf[i] = buf[i + 1] = buf[i + 2] = v;
          buf[i + 3] = 255;
        }
        ctx.putImageData(imageData, 0, 0);
      }
      rafId = requestAnimationFrame(tick);
    }
    tick();

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 3,
        pointerEvents: 'none',
        opacity: 0.07,
        mixBlendMode: 'screen',
      }}
    />
  );
}
