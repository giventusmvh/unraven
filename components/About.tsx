'use client';
import { useReveal } from '@/hooks/useReveal';

const WHY_US = [
  {
    label: 'Surgical precision',
    text: 'We treat every codebase as a living system — nothing ships until it earns its place.',
  },
  {
    label: 'Full-lifecycle ownership',
    text: 'From architecture to deployment and beyond, we own outcomes, not just deliverables.',
  },
  {
    label: 'AI-native by design',
    text: 'We integrate intelligence at the architecture layer, not as an afterthought.',
  },
] as const;

export default function About() {
  const leftRef = useReveal<HTMLDivElement>();
  const item0Ref = useReveal<HTMLLIElement>();
  const item1Ref = useReveal<HTMLLIElement>();
  const item2Ref = useReveal<HTMLLIElement>();
  const itemRefs = [item0Ref, item1Ref, item2Ref];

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
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '3rem',
          right: '2.5rem',
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(6rem, 14vw, 12rem)',
          fontWeight: 800,
          letterSpacing: '-0.06em',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(255,255,255,0.04)',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        01
      </div>

      <div
        className="two-col"
        style={{ display: 'flex', gap: '5rem', alignItems: 'flex-start' }}
      >
        <div ref={leftRef} className="reveal-up" style={{ flex: 1, minWidth: 0 }}>
          <div
            className="section-label"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--accent)',
              marginBottom: '1.5rem',
            }}
          >
            ABOUT
          </div>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              lineHeight: 1.78,
              color: 'var(--text-muted)',
              maxWidth: '420px',
            }}
          >
            Unraven &amp; Co. is a software house built on a single principle:
            complexity is a problem to be solved, not managed.
            <br />
            <br />
            The raven — a symbol of intelligence and pattern recognition — guides
            our philosophy. We see through the noise, identify the signal, and
            engineer with deliberate precision. We partner with organizations
            that are serious about technology.
          </p>
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            className="section-label"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
            }}
          >
            WHY US
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {WHY_US.map(({ label, text }, i) => (
              <li
                key={label}
                ref={itemRefs[i]}
                className={`reveal-up delay-${i + 1}`}
                style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
              >
                <span
                  style={{
                    color: 'var(--accent)',
                    fontFamily: 'var(--font-mono)',
                    marginTop: '0.1rem',
                    flexShrink: 0,
                    fontSize: '0.9rem',
                  }}
                >
                  —
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginBottom: '0.4rem',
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
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
