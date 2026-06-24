'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

type Phase = 'idle' | 'dragging' | 'momentum';

const SIZE = 240;
const FRICTION = 0.91;
const ROT_FRICTION = 0.93;
const MIN_VEL = 0.25;

export default function DraggableLogo() {
  const elRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const phaseRef = useRef<Phase>('idle');
  const [ready, setReady] = useState(false);

  const posRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const rotRef = useRef(0);
  const rotVelRef = useRef(0);
  const prevMouseRef = useRef({ x: 0, y: 0, t: 0 });
  const dragOffsetRef = useRef({ dx: 0, dy: 0 });
  const rafRef = useRef<number | null>(null);

  function setPhaseState(p: Phase) {
    phaseRef.current = p;
    setPhase(p);
  }

  function applyTransform(x: number, y: number, rot: number, scale = 1) {
    if (!elRef.current) return;
    elRef.current.style.transform =
      `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale})`;
  }

  function cancelRaf() {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }

  function startIdleLoop() {
    const base = { ...posRef.current };
    let t0: number | null = null;

    function tick(now: number) {
      if (phaseRef.current !== 'idle') return;
      if (t0 === null) t0 = now;
      const t = (now - t0) / 1000;

      const x = base.x + Math.sin(t * 0.45) * 10 + Math.sin(t * 0.17) * 4;
      const y = base.y + Math.sin(t * 0.32) * 14 + Math.cos(t * 0.21) * 5;
      rotRef.current = Math.sin(t * 0.23) * 9 + Math.cos(t * 0.31) * 4;
      posRef.current = { x, y };
      applyTransform(x, y, rotRef.current);
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
  }

  function startMomentumLoop() {
    function tick() {
      if (phaseRef.current !== 'momentum') return;

      velRef.current.x *= FRICTION;
      velRef.current.y *= FRICTION;
      rotVelRef.current *= ROT_FRICTION;

      posRef.current.x += velRef.current.x;
      posRef.current.y += velRef.current.y;
      rotRef.current += rotVelRef.current;

      // Soft bounce off viewport edges
      const maxX = window.innerWidth - SIZE;
      const maxY = window.innerHeight - SIZE;
      if (posRef.current.x < 0) { posRef.current.x = 0; velRef.current.x *= -0.45; }
      if (posRef.current.x > maxX) { posRef.current.x = maxX; velRef.current.x *= -0.45; }
      if (posRef.current.y < 0) { posRef.current.y = 0; velRef.current.y *= -0.45; }
      if (posRef.current.y > maxY) { posRef.current.y = maxY; velRef.current.y *= -0.45; }

      applyTransform(posRef.current.x, posRef.current.y, rotRef.current);

      const speed = Math.hypot(velRef.current.x, velRef.current.y);
      if (speed < MIN_VEL && Math.abs(rotVelRef.current) < 0.08) {
        setPhaseState('idle');
        startIdleLoop();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
  }

  useEffect(() => {
    const x = window.innerWidth * 0.68 - SIZE / 2;
    const y = window.innerHeight * 0.35 - SIZE / 2;
    posRef.current = { x, y };
    applyTransform(x, y, 0);
    setReady(true);
    startIdleLoop();
    return cancelRaf;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    cancelRaf();
    setPhaseState('dragging');
    dragOffsetRef.current = {
      dx: e.clientX - posRef.current.x,
      dy: e.clientY - posRef.current.y,
    };
    prevMouseRef.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    velRef.current = { x: 0, y: 0 };
    rotVelRef.current = 0;
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (phaseRef.current !== 'dragging') return;
    const now = performance.now();
    const dt = Math.max(now - prevMouseRef.current.t, 1);
    // px per frame at 60fps
    velRef.current = {
      x: ((e.clientX - prevMouseRef.current.x) / dt) * 16,
      y: ((e.clientY - prevMouseRef.current.y) / dt) * 16,
    };
    prevMouseRef.current = { x: e.clientX, y: e.clientY, t: now };

    const x = e.clientX - dragOffsetRef.current.dx;
    const y = e.clientY - dragOffsetRef.current.dy;
    posRef.current = { x, y };
    rotRef.current *= 0.82; // settle rotation while held
    applyTransform(x, y, rotRef.current, 1.07);
  }

  function onPointerUp() {
    // Cap throw speed
    const cap = 38;
    velRef.current.x = Math.max(-cap, Math.min(cap, velRef.current.x));
    velRef.current.y = Math.max(-cap, Math.min(cap, velRef.current.y));
    // Spin proportional to horizontal velocity
    rotVelRef.current = velRef.current.x * 0.45;
    setPhaseState('momentum');
    startMomentumLoop();
  }

  return (
    <div
      ref={elRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 20,
        width: SIZE,
        height: SIZE,
        cursor: phase === 'dragging' ? 'grabbing' : 'grab',
        userSelect: 'none',
        touchAction: 'none',
        display: ready ? 'block' : 'none',
        opacity: phase === 'dragging' ? 0.7 : 0.22,
        filter:
          phase === 'dragging'
            ? 'drop-shadow(0 0 32px rgba(93,202,165,0.7))'
            : phase === 'momentum'
            ? 'drop-shadow(0 0 18px rgba(93,202,165,0.4))'
            : 'none',
        transition: 'opacity 0.4s ease, filter 0.4s ease',
        willChange: 'transform',
      }}
    >
      <Image
        src="/logo-white.png"
        alt="Unraven"
        width={SIZE}
        height={SIZE}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        draggable={false}
        priority
      />
    </div>
  );
}
