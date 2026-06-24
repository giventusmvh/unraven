'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const NAV_LINKS = ['Work', 'Services', 'About'] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2.5rem',
        backgroundColor: scrolled ? 'rgba(14,14,14,0.88)' : 'rgba(14,14,14,0.85)',
        backdropFilter: scrolled ? 'blur(14px)' : 'blur(12px)',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'blur(12px)',
        borderBottom: scrolled ? '0.5px solid #1A1A1A' : '0.5px solid transparent',
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
      }}
    >
      <a
        href="#"
        style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
      >
        <Image
          src="/logo-text-white.png"
          alt="Unraven & Co."
          width={180}
          height={40}
          style={{ height: '28px', width: 'auto' }}
          priority
        />
      </a>

      <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#E8E6E0')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            {link}
          </a>
        ))}
        <a
          href="#contact"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.875rem',
            color: 'var(--accent)',
            border: '0.5px solid var(--accent)',
            borderRadius: '4px',
            padding: '0.375rem 0.875rem',
            textDecoration: 'none',
            transition: 'background-color 0.2s ease, color 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--accent)';
            e.currentTarget.style.color = '#0E0E0E';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = 'var(--accent)';
          }}
        >
          Get in touch →
        </a>
      </div>
    </nav>
  );
}
