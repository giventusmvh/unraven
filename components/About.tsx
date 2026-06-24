'use client';
import { useReveal } from '@/hooks/useReveal';

const WHY_US = [
  { num: '01', label: 'Surgical precision' },
  { num: '02', label: 'Full-lifecycle ownership' },
  { num: '03', label: 'AI-native by design' },
] as const;

export default function About() {
  const leftRef = useReveal<HTMLDivElement>();
  const rightRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.25rem, 5vw, 2.5rem)',
        maxWidth: '1100px',
        margin: '0 auto',
        width: '100%',
      }}
    >
      <div className="about-grid">
        {/* Left: editorial heading */}
        <div ref={leftRef} className="reveal-up">
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              letterSpacing: '0.22em',
              color: 'var(--text-muted)',
              marginBottom: '2.5rem',
            }}
          >
            ABOUT
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.6rem, 5vw, 5rem)',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.06,
              color: 'var(--text-primary)',
            }}
          >
            Complexity is a problem to solve —{' '}
            <span style={{ color: 'rgba(240,237,232,0.32)' }}>not manage.</span>
          </h2>
        </div>

        {/* Right: body + numbered list */}
        <div
          ref={rightRef}
          className="reveal-up delay-2"
          style={{ paddingTop: 'clamp(3.5rem, 7vw, 6.5rem)' }}
        >
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              lineHeight: 1.82,
              color: 'var(--text-muted)',
              marginBottom: '3rem',
            }}
          >
            The raven — a symbol of intelligence and pattern recognition —
            guides our philosophy. We see through the noise, identify the
            signal, and engineer with deliberate precision. We partner with
            organizations that are serious about technology.
          </p>

          {/* Numbered items — Linear "1.0 Label →" style */}
          <div>
            {WHY_US.map(({ num, label }, i) => (
              <div
                key={num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  padding: '0.9rem 0',
                  borderTop: '0.5px solid var(--hairline)',
                  borderBottom: i === WHY_US.length - 1 ? '0.5px solid var(--hairline)' : 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.58rem',
                    letterSpacing: '0.14em',
                    color: 'var(--accent)',
                    minWidth: '2rem',
                  }}
                >
                  {num}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    flex: 1,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'rgba(240,237,232,0.3)',
                  }}
                >
                  →
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
