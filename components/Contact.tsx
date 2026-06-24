'use client';
import { useReveal } from '@/hooks/useReveal';

export default function Contact() {
  const headlineRef = useReveal<HTMLDivElement>();
  const emailRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '7rem 2.5rem',
        borderTop: '0.5px solid var(--hairline)',
        maxWidth: '1100px',
        margin: '0 auto',
        width: '100%',
      }}
    >
      <div
        className="two-col"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '4rem',
        }}
      >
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
              fontSize: 'clamp(2rem, 4vw, 3.25rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Let&apos;s build
            <br />
            something.
          </h2>
        </div>

        <div
          ref={emailRef}
          className="reveal-up delay-2"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            alignItems: 'flex-end',
          }}
        >
          <a
            href="mailto:hello@unraven.co"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.95rem',
              color: 'var(--accent)',
              textDecoration: 'none',
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.7')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            hello@unraven.co
          </a>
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
