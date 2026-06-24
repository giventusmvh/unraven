'use client';
import { useReveal } from '@/hooks/useReveal';

export default function Portfolio() {
  const labelRef = useReveal<HTMLDivElement>();
  const boxRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="work"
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
        ref={labelRef}
        className="reveal-up section-label"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          color: 'var(--text-muted)',
          marginBottom: '3rem',
        }}
      >
        OUR WORK
      </div>

      <div
        ref={boxRef}
        className="reveal-scale delay-1"
        style={{
          border: '0.5px dashed #2A2A2A',
          borderRadius: '4px',
          height: '280px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
        }}
      >
        <div
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent)',
            animation: 'pulse-dot 2s ease-in-out infinite',
          }}
        />
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.1em',
          }}
        >
          Case studies coming soon
        </div>
      </div>
    </section>
  );
}
