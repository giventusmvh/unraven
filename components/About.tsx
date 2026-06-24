'use client';
import { useReveal } from '@/hooks/useReveal';

const WHY_US = [
  {
    num: '01',
    label: 'Surgical precision',
    text: 'We treat every codebase as a living system — nothing ships until it earns its place.',
  },
  {
    num: '02',
    label: 'Full-lifecycle ownership',
    text: 'From architecture to deployment and beyond, we own outcomes — not just deliverables.',
  },
  {
    num: '03',
    label: 'AI-native by design',
    text: 'We integrate intelligence at the architecture layer, not as an afterthought.',
  },
] as const;

const TAGS = ['PRECISE', 'SCALABLE', 'AI-NATIVE'] as const;

export default function About() {
  const statementRef = useReveal<HTMLDivElement>();
  const bodyRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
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
      {/* Section label */}
      <div
        className="section-label"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          color: 'var(--accent)',
          marginBottom: '2.5rem',
        }}
      >
        ABOUT
      </div>

      {/* Bold statement — sui.io inspired full-width */}
      <div ref={statementRef} className="reveal-up" style={{ marginBottom: '2.5rem' }}>
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: '-0.04em',
            color: 'var(--text-primary)',
          }}
        >
          Complexity is a problem<br />
          to{' '}
          <span className="grad-text">solve</span>
          {' '}—<br />
          <span style={{ color: 'var(--text-muted)' }}>not manage.</span>
        </p>
      </div>

      {/* Teal pill badges */}
      <div
        style={{
          display: 'flex',
          gap: '0.625rem',
          flexWrap: 'wrap',
          marginBottom: '2.5rem',
        }}
      >
        {TAGS.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              letterSpacing: '0.15em',
              color: 'var(--accent)',
              border: '1px solid rgba(93,202,165,0.3)',
              borderRadius: '100px',
              padding: '0.3rem 0.875rem',
              background: 'rgba(93,202,165,0.05)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Body copy */}
      <div ref={bodyRef} className="reveal-up delay-2" style={{ marginBottom: '5rem' }}>
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1rem',
            lineHeight: 1.78,
            color: 'var(--text-muted)',
            maxWidth: '560px',
          }}
        >
          The raven — a symbol of intelligence and pattern recognition — guides our
          philosophy. We see through the noise, identify the signal, and engineer with
          deliberate precision. We partner with organizations that are serious about
          technology.
        </p>
      </div>

      {/* Divider */}
      <div
        style={{ borderTop: '0.5px solid var(--hairline)', marginBottom: '4rem' }}
      />

      {/* WHY US */}
      <div
        className="section-label"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          color: 'var(--text-muted)',
          marginBottom: '2.5rem',
        }}
      >
        WHY US
      </div>

      <div
        className="three-col"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.25rem',
        }}
      >
        {WHY_US.map(({ num, label, text }) => (
          <div
            key={num}
            style={{
              border: '0.5px solid var(--hairline)',
              borderRadius: '8px',
              padding: '1.75rem',
              background: 'rgba(255,255,255,0.02)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                background: 'rgba(93,202,165,0.08)',
                border: '1px solid rgba(93,202,165,0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                color: 'var(--accent)',
                marginBottom: '1.25rem',
              }}
            >
              {num}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '0.625rem',
              }}
            >
              {label}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.875rem',
                color: 'var(--text-muted)',
                lineHeight: 1.65,
              }}
            >
              {text}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
