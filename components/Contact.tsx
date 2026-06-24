'use client';
import { useState } from 'react';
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

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem',
        padding: '1.75rem',
        border: `0.5px solid ${hovered ? 'rgba(93,202,165,0.45)' : 'var(--hairline)'}`,
        borderRadius: '6px',
        background: hovered ? 'rgba(93,202,165,0.04)' : 'rgba(255,255,255,0.02)',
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
            ? 'linear-gradient(90deg, transparent, rgba(93,202,165,0.65), transparent)'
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
            color: hovered ? 'var(--accent)' : 'rgba(255,255,255,0.2)',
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
          color: 'var(--text-muted)',
          lineHeight: 1.6,
        }}
      >
        {desc}
      </div>
    </a>
  );
}

export default function Contact() {
  const headlineRef = useReveal<HTMLDivElement>();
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
        borderTop: '0.5px solid var(--hairline)',
        overflow: 'hidden',
        padding: '7rem 2.5rem',
        width: '100%',
      }}
    >
      {/* Background glow orbs */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-5%',
          right: '-8%',
          width: 'clamp(320px, 55vw, 700px)',
          height: 'clamp(320px, 55vw, 700px)',
          background: 'radial-gradient(circle, rgba(93,202,165,0.09) 0%, transparent 65%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-6%',
          width: 'clamp(260px, 40vw, 520px)',
          height: 'clamp(260px, 40vw, 520px)',
          background: 'radial-gradient(circle, rgba(93,202,165,0.055) 0%, transparent 65%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '860px',
          width: '100%',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        {/* Headline block */}
        <div ref={headlineRef} className="reveal-up">
          <div
            className="section-label"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
            }}
          >
            GET IN TOUCH
          </div>
          <h2
            className="grad-text"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '1.25rem',
            }}
          >
            Let&apos;s build something.
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              color: 'var(--text-muted)',
              lineHeight: 1.75,
              maxWidth: '440px',
              margin: '0 auto 3.5rem',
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
