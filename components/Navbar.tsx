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

function GlitchLink({ label, href, onClick }: { label: string; href: string; onClick?: () => void }) {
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
      onClick={onClick}
      onMouseEnter={scramble}
      onMouseLeave={reset}
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.9rem',
        letterSpacing: '0.03em',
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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close menu on scroll
  useEffect(() => {
    if (!menuOpen) return;
    const handler = () => setMenuOpen(false);
    window.addEventListener('scroll', handler, { passive: true, once: true });
    return () => window.removeEventListener('scroll', handler);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <nav
        className="nav-pill"
        style={{
          position: 'fixed',
          top: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100,
          width: 'calc(100% - 3rem)',
          maxWidth: '1100px',
          height: '62px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem',
          background: 'rgba(14,14,14,0.88)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '0.5px solid rgba(61,221,170,0.35)',
          borderRadius: '10px',
          transition: 'box-shadow 0.3s ease',
          boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : '0 2px 12px rgba(0,0,0,0.2)',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <Image
            src="/white text logo.png"
            alt="Unraven & Co."
            width={180}
            height={40}
            style={{ height: '28px', width: 'auto' }}
            priority
          />
        </Link>

        {/* Desktop nav links */}
        <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
          {NAV_LINKS.map(({ label, href }) => (
            <GlitchLink key={label} label={label} href={href} />
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="nav-cta"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.9rem',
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

        {/* Mobile hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="mobile-menu-overlay" role="dialog" aria-modal="true">
          <div style={{ padding: '0.75rem' }}>
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  letterSpacing: '0.05em',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  padding: '0.9rem 1rem',
                  borderRadius: '6px',
                  transition: 'background 0.15s ease, color 0.15s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(61,221,170,0.08)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--accent)', marginRight: '0.75rem', letterSpacing: '0.1em' }}>
                  {String(NAV_LINKS.findIndex(l => l.label === label) + 1).padStart(2, '0')}
                </span>
                {label}
              </a>
            ))}
            <div style={{ margin: '0.5rem 0.5rem', borderTop: '0.5px solid var(--hairline)' }} />
            <a
              href="#contact"
              onClick={closeMenu}
              style={{
                display: 'block',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#0E0E0E',
                background: 'var(--text-primary)',
                borderRadius: '6px',
                padding: '0.75rem 1rem',
                textDecoration: 'none',
                textAlign: 'center',
                letterSpacing: '-0.01em',
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </>
  );
}
