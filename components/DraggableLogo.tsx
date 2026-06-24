'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function DraggableLogo() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [ready, setReady] = useState(false);
  const offset = useRef({ dx: 0, dy: 0 });

  useEffect(() => {
    setPos({
      x: window.innerWidth * 0.68 - 100,
      y: window.innerHeight * 0.35 - 100,
    });
    setReady(true);
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    offset.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    setPos({ x: e.clientX - offset.current.dx, y: e.clientY - offset.current.dy });
  }

  function onPointerUp() {
    setDragging(false);
  }

  if (!ready) return null;

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        zIndex: 20,
        width: 200,
        height: 200,
        cursor: dragging ? 'grabbing' : 'grab',
        userSelect: 'none',
        touchAction: 'none',
        opacity: dragging ? 0.55 : 0.18,
        filter: dragging
          ? 'drop-shadow(0 0 28px rgba(93,202,165,0.55)) drop-shadow(0 0 8px rgba(93,202,165,0.8))'
          : 'drop-shadow(0 0 0px rgba(93,202,165,0))',
        transition: dragging
          ? 'opacity 0.15s ease, filter 0.15s ease'
          : 'opacity 0.4s ease, filter 0.4s ease',
      }}
    >
      <Image
        src="/logo-white.png"
        alt="Unraven"
        width={200}
        height={200}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        draggable={false}
        priority
      />
    </div>
  );
}
