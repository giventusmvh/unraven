'use client';
import { useEffect, useRef } from 'react';

const ZONES = [
  {
    ids: ['process', 'about'],
    background: 'radial-gradient(ellipse 90% 65% at 50% 50%, rgba(61,221,170,0.14) 0%, transparent 70%)',
  },
  {
    ids: ['services'],
    background: 'radial-gradient(ellipse 90% 65% at 50% 65%, rgba(61,221,170,0.18) 0%, transparent 70%)',
  },
  {
    ids: ['work'],
    background: 'rgba(0,0,0,0.45)',
  },
  {
    ids: ['contact'],
    background: 'radial-gradient(ellipse 110% 75% at 50% 50%, rgba(61,221,170,0.20) 0%, transparent 68%)',
  },
] as const;

export default function ScrollBackground() {
  const ref0 = useRef<HTMLDivElement>(null);
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);
  const ref3 = useRef<HTMLDivElement>(null);
  const refs = [ref0, ref1, ref2, ref3];

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ZONES.forEach((zone, zi) => {
      const bg = refs[zi].current;
      if (!bg) return;
      const active = new Set<string>();
      zone.ids.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const obs = new IntersectionObserver(([entry]) => {
          entry.isIntersecting ? active.add(id) : active.delete(id);
          bg.style.opacity = active.size > 0 ? '1' : '0';
        }, { threshold: 0.05 });
        obs.observe(el);
        observers.push(obs);
      });
    });
    return () => observers.forEach(o => o.disconnect());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {ZONES.map((zone, i) => (
        <div
          key={i}
          ref={refs[i]}
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2,
            pointerEvents: 'none',
            opacity: 0,
            transition: 'opacity 1.2s ease',
            background: zone.background,
          }}
        />
      ))}
    </>
  );
}
