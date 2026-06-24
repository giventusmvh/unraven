'use client';
import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

function FeaturedCard({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="reveal-scale delay-1"
      style={{ gridColumn: 1, gridRow: 1 }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          height: '100%',
          padding: '2.5rem',
          borderRadius: '8px',
          border: `1px solid ${hovered ? 'rgba(93,202,165,0.55)' : 'rgba(93,202,165,0.3)'}`,
          background: hovered ? 'rgba(93,202,165,0.07)' : 'rgba(93,202,165,0.03)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          transition: 'border-color 0.3s ease, background 0.3s ease',
          cursor: 'default',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          position: 'relative',
          overflow: 'hidden',
          minHeight: '260px',
        }}
      >
        {/* Permanent top gradient line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(93,202,165,0.5), transparent)',
          }}
        />

        {/* Ghost watermark */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '1rem',
            right: '1.5rem',
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(5rem, 10vw, 8rem)',
            fontWeight: 800,
            letterSpacing: '-0.06em',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(93,202,165,0.08)',
            lineHeight: 1,
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          {num}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            color: 'var(--accent)',
          }}
        >
          {num}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.25,
            maxWidth: '320px',
          }}
        >
          {title}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            lineHeight: 1.72,
            marginTop: 'auto',
            maxWidth: '380px',
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
}

function SideCard({
  num,
  title,
  desc,
  gridColumn,
  gridRow,
  delay,
}: {
  num: string;
  title: string;
  desc: string;
  gridColumn: number | string;
  gridRow: number | string;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal-scale delay-${delay}`}
      style={{ gridColumn, gridRow }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          height: '100%',
          padding: '2rem',
          borderRadius: '8px',
          border: '0.5px solid',
          borderColor: hovered ? 'rgba(93,202,165,0.35)' : 'var(--hairline)',
          background: hovered ? 'rgba(93,202,165,0.04)' : 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          transition: 'border-color 0.3s ease, background 0.3s ease',
          cursor: 'default',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: hovered
              ? 'linear-gradient(90deg, transparent, rgba(93,202,165,0.6), transparent)'
              : 'transparent',
            transition: 'background 0.3s ease',
          }}
        />

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            color: 'var(--accent)',
          }}
        >
          {num}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.05rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.875rem',
            color: 'var(--text-muted)',
            lineHeight: 1.72,
            marginTop: 'auto',
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
}

function WideCard({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="reveal-scale delay-3"
      style={{ gridColumn: '1 / -1', gridRow: 2 }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          padding: '2rem 2.5rem',
          borderRadius: '8px',
          border: '0.5px solid',
          borderColor: hovered ? 'rgba(93,202,165,0.35)' : 'var(--hairline)',
          background: hovered ? 'rgba(93,202,165,0.04)' : 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          transition: 'border-color 0.3s ease, background 0.3s ease',
          cursor: 'default',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: hovered
              ? 'linear-gradient(90deg, transparent, rgba(93,202,165,0.6), transparent)'
              : 'transparent',
            transition: 'background 0.3s ease',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 0, flex: '0 0 auto' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              color: 'var(--accent)',
            }}
          >
            {num}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.05rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              lineHeight: 1.3,
              maxWidth: '280px',
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            lineHeight: 1.72,
            flex: 1,
            minWidth: 0,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const labelRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="services"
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
        WHAT WE DO
      </div>

      <div
        className="services-bento"
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gridTemplateRows: 'auto auto',
          gap: '1.25rem',
        }}
      >
        <FeaturedCard
          num="01"
          title="Enterprise Software Development"
          desc="Robust, scalable systems architected for growth. From greenfield builds to legacy modernization, we handle the full engineering lifecycle."
        />
        <SideCard
          num="03"
          title="Technology & AI Consultation"
          desc="Strategic guidance on technology adoption and AI integration. We help organizations make decisions that compound over time."
          gridColumn={2}
          gridRow={1}
          delay={2}
        />
        <WideCard
          num="02"
          title="Web & Mobile Application Engineering"
          desc="Precision-crafted digital products across web and native mobile platforms. Built for performance, designed for humans."
        />
      </div>
    </section>
  );
}
