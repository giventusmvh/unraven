'use client';
import { useRef, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

const CONTACT_OPTIONS = [
  {
    label: 'EMAIL US',
    value: 'hello@unraven.co',
    href: 'mailto:hello@unraven.co',
    desc: 'Direct line to our team. Best for project briefs and detailed enquiries.',
    icon: '↗',
    external: false,
  },
  {
    label: 'SCHEDULE A CALL',
    value: 'Book 30 minutes',
    href: '#',
    desc: "Pick a time that works for you. We'll come prepared.",
    icon: '◎',
    external: false,
  },
  {
    label: 'LINKEDIN',
    value: 'Unraven & Co.',
    href: 'https://linkedin.com/company/unraven',
    desc: 'Follow our work, case studies, and engineering insights.',
    icon: '⟡',
    external: true,
  },
] as const;

function ContactCard({
  label,
  value,
  href,
  desc,
  icon,
  external,
}: typeof CONTACT_OPTIONS[number]) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLAnchorElement>(null);
  const tiltRef = useRef({ tx: 0, ty: 0, rafId: 0 });

  function onTilt(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const t = tiltRef.current;
    t.tx = (e.clientX - r.left) / r.width - 0.5;
    t.ty = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(t.rafId);
    el.style.transform = `perspective(800px) rotateX(${-t.ty * 8}deg) rotateY(${t.tx * 8}deg)`;
  }

  function onTiltEnd() {
    const el = cardRef.current;
    if (!el) return;
    const t = tiltRef.current;
    cancelAnimationFrame(t.rafId);
    function reset() {
      t.tx *= 0.85;
      t.ty *= 0.85;
      el!.style.transform = `perspective(800px) rotateX(${-t.ty * 8}deg) rotateY(${t.tx * 8}deg)`;
      if (Math.abs(t.tx) > 0.001 || Math.abs(t.ty) > 0.001) {
        t.rafId = requestAnimationFrame(reset);
      } else {
        el!.style.transform = '';
      }
    }
    t.rafId = requestAnimationFrame(reset);
  }

  return (
    <a
      ref={cardRef}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); onTiltEnd(); }}
      onMouseMove={onTilt}
      className="tilt-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem',
        padding: '1.75rem',
        border: `0.5px solid ${hovered ? 'rgba(61,221,170,0.45)' : 'var(--hairline)'}`,
        borderRadius: '6px',
        background: hovered ? 'rgba(61,221,170,0.08)' : 'rgba(255,255,255,0.05)',
        textDecoration: 'none',
        transition: 'border-color 0.3s ease, background 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'left',
        cursor: 'pointer',
      }}
    >
      {/* Top accent line on hover */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: hovered
            ? 'linear-gradient(90deg, transparent, rgba(61,221,170,0.65), transparent)'
            : 'transparent',
          transition: 'background 0.3s ease',
        }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            color: 'var(--accent)',
            letterSpacing: '0.2em',
          }}
        >
          {label}
        </span>
        <span
          style={{
            color: hovered ? 'var(--accent)' : 'rgba(255,255,255,0.45)',
            transition: 'color 0.3s ease',
            fontSize: '1.1rem',
            lineHeight: 1,
          }}
        >
          {icon}
        </span>
      </div>
      <div
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.05rem',
          fontWeight: 600,
          color: 'var(--text-primary)',
          letterSpacing: '-0.01em',
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '0.82rem',
          color: 'var(--text-primary)',
          lineHeight: 1.6,
          opacity: 0.7,
        }}
      >
        {desc}
      </div>
    </a>
  );
}

export default function Contact() {
  const labelRef = useReveal<HTMLDivElement>();
  const h2Ref = useReveal<HTMLDivElement>();
  const paraRef = useReveal<HTMLDivElement>();
  const cardsRef = useReveal<HTMLDivElement>();
  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.25rem, 5vw, 2.5rem)',
        width: '100%',
      }}
    >
      <div
        style={{
          maxWidth: '860px',
          width: '100%',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        {/* Section label */}
        <div
          ref={labelRef}
          className="reveal-up section-label"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: 'var(--accent)',
            marginBottom: '1.5rem',
          }}
        >
          GET IN TOUCH
        </div>

        {/* Headline — line-wipe reveal */}
        <div
          ref={h2Ref}
          className="lines-container"
          style={{
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.75rem, 6vw, 5.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
          }}
        >
          <div className="line-wrap">
            <span className="line-inner grad-text">Let&apos;s build something.</span>
          </div>
        </div>

        {/* Subtext */}
        <div ref={paraRef} className="reveal-up delay-1" style={{ marginBottom: '3.5rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.1rem',
              color: 'var(--text-primary)',
              lineHeight: 1.75,
              maxWidth: '460px',
              margin: '0 auto',
              opacity: 0.85,
            }}
          >
            Whether it&apos;s a product idea, a technical challenge, or a partnership — we&apos;d love to hear from you.
          </p>
        </div>

        {/* Contact options */}
        <div ref={cardsRef} className="reveal-up delay-2">
          <div
            className="contact-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            {CONTACT_OPTIONS.map((opt) => (
              <ContactCard key={opt.label} {...opt} />
            ))}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
              letterSpacing: '0.05em',
            }}
          >
            We respond within 24 hours.
          </div>
        </div>
      </div>
    </section>
  );
}
