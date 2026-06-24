'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Work',     href: '#work' },
  { label: 'About',   href: '#about' },
] as const;

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';

function GlitchLink({ label, href }: { label: string; href: string }) {
  const [display, setDisplay] = useState(label);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function scramble() {
    let frame = 0;
    const total = 12;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      frame++;
      setDisplay(
        label
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' ';
            if (i < (frame / total) * label.length) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      if (frame >= total) {
        clearInterval(timerRef.current!);
        timerRef.current = null;
        setDisplay(label);
      }
    }, 30);
  }

  function reset() {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setDisplay(label);
  }

  return (
    <a
      href={href}
      onMouseEnter={scramble}
      onMouseLeave={reset}
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.8rem',
        letterSpacing: '0.04em',
        color: 'var(--text-primary)',
        textDecoration: 'none',
        display: 'inline-block',
        minWidth: `${label.length}ch`,
      }}
    >
      {display}
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: '14px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        width: 'calc(100% - 3rem)',
        maxWidth: '880px',
        height: '52px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.25rem',
        background: 'rgba(14,14,14,0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '0.5px solid rgba(255,255,255,0.08)',
        borderRadius: '10px',
        transition: 'box-shadow 0.3s ease',
        boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : '0 2px 12px rgba(0,0,0,0.2)',
      }}
    >
      {/* Logo + text */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
        <Image
          src="/logo-text-white.png"
          alt="Unraven & Co."
          width={160}
          height={36}
          style={{ height: '26px', width: 'auto' }}
          priority
        />
      </Link>

      {/* Centre nav links with glitch */}
      <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
        {NAV_LINKS.map(({ label, href }) => (
          <GlitchLink key={label} label={label} href={href} />
        ))}
      </div>

      {/* CTA */}
      <a
        href="#contact"
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '0.85rem',
          fontWeight: 600,
          color: '#0E0E0E',
          background: 'var(--text-primary)',
          borderRadius: '6px',
          padding: '0.5rem 1.25rem',
          textDecoration: 'none',
          letterSpacing: '-0.01em',
          transition: 'opacity 0.2s ease',
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
      >
        Get in Touch
      </a>
    </nav>
  );
}
