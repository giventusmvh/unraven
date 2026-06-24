'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const STATS = [
  { value: 8, suffix: '+', label: 'Years building' },
  { value: 40, suffix: '+', label: 'Projects delivered' },
  { value: 3, suffix: '', label: 'Service pillars' },
  { value: 24, suffix: 'h', label: 'Response time' },
] as const;

const DIGITS = '0123456789';

function useCountUp(target: number, duration = 1.4, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target, duration]);

  return count;
}

function randomDigits(length: number): string {
  return Array.from({ length }, () => DIGITS[Math.floor(Math.random() * DIGITS.length)]).join('');
}

function StatItem({
  value,
  suffix,
  label,
  active,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
  delay: number;
}) {
  const count = useCountUp(value, 1.4, active);
  const [scrambled, setScrambled] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!active) return;
    const digitCount = String(value).length;
    let frame = 0;
    const total = 12;
    timerRef.current = setInterval(() => {
      frame++;
      setScrambled(randomDigits(digitCount));
      if (frame >= total) {
        clearInterval(timerRef.current!);
        timerRef.current = null;
        setScrambled(null);
      }
    }, 30);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [active, value]);

  const display = scrambled !== null ? scrambled + suffix : count + suffix;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={active ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] }}
      style={{ flex: 1, minWidth: 0, padding: '0 2rem', textAlign: 'center' }}
    >
      <div
        className="grad-text"
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(3.5rem, 7vw, 6.5rem)',
          fontWeight: 700,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          marginBottom: '0.5rem',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {display}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          letterSpacing: '0.18em',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(3rem, 8vw, 6rem) 1.5rem',
        maxWidth: '1100px',
        margin: '0 auto',
        width: '100%',
      }}
    >
      <div className="stats-flex">
        {STATS.map(({ value, suffix, label }, i) => (
          <div
            key={label}
            className="stat-col"
          >
            <StatItem
              value={value}
              suffix={suffix}
              label={label}
              active={active}
              delay={i * 0.1}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
