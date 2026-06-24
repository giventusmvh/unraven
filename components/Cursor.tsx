'use client';
import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringSizeRef = useRef(32);

  useEffect(() => {
    const dot = dotRef.current as HTMLDivElement;
    const ring = ringRef.current as HTMLDivElement;
    if (!dot || !ring) return;

    let mx = -200, my = -200;
    let rx = -200, ry = -200;
    let rafId: number;

    function onMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
    }

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function tick() {
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);
      const half = ringSizeRef.current / 2;
      dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
      ring.style.transform = `translate(${rx - half}px, ${ry - half}px)`;
      rafId = requestAnimationFrame(tick);
    }
    tick();

    function onOver(e: MouseEvent) {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, [data-cursor]')) {
        ringSizeRef.current = 44;
        ring.style.width = '44px';
        ring.style.height = '44px';
        ring.style.borderColor = 'rgba(93,202,165,0.65)';
        dot.style.opacity = '0';
      }
    }

    function onOut(e: MouseEvent) {
      const rel = e.relatedTarget as HTMLElement | null;
      if (!rel?.closest('a, button, [data-cursor]')) {
        ringSizeRef.current = 32;
        ring.style.width = '32px';
        ring.style.height = '32px';
        ring.style.borderColor = 'rgba(240,237,232,0.35)';
        dot.style.opacity = '1';
      }
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'var(--text-primary)',
          zIndex: 9999,
          pointerEvents: 'none',
          willChange: 'transform',
          transition: 'opacity 0.2s ease',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1px solid rgba(240,237,232,0.35)',
          zIndex: 9998,
          pointerEvents: 'none',
          willChange: 'transform',
          transition: 'width 0.3s cubic-bezier(0.16,1,0.3,1), height 0.3s cubic-bezier(0.16,1,0.3,1), border-color 0.3s ease',
        }}
      />
    </>
  );
}
