'use client';
import { useEffect, useRef, useState } from 'react';
import { useLenisContext } from '@/components/SmoothScroll';
import Lenis from 'lenis';

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    tag: 'REQUIREMENTS',
    body: 'We dissect the problem before writing a single line of code. Constraints are mapped, assumptions are questioned, and the actual goal is crystallized — not assumed.',
  },
  {
    num: '02',
    title: 'Architect',
    tag: 'SYSTEM DESIGN',
    body: 'Every system is designed to evolve. We make architectural decisions that buy optionality rather than lock you in. Data flow, boundaries, and failure modes are defined before the first sprint.',
  },
  {
    num: '03',
    title: 'Build',
    tag: 'ENGINEERING',
    body: 'Deliberate engineering from the foundation up. Every component earns its place. We ship incrementally, test thoroughly, and treat technical debt as a liability — not a deferral.',
  },
  {
    num: '04',
    title: 'Ship & Own',
    tag: 'DEPLOYMENT',
    body: 'Deployment is not the finish line. We monitor, optimize, and stay accountable after launch. Our standard is production performance — not just staging success.',
  },
] as const;

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const lenis = useLenisContext();

  useEffect(() => {
    if (!lenis) return;
    const l: Lenis = lenis;
    const handler = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScroll = el.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll));
      const step = Math.min(Math.floor(progress * STEPS.length), STEPS.length - 1);
      setActiveStep(step);
    };
    l.on('scroll', handler);
    return () => l.off('scroll', handler);
  }, [lenis]);

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{
        height: `calc(100vh * ${STEPS.length})`,
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          borderTop: '0.5px solid var(--hairline)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            width: '100%',
            padding: '0 2.5rem',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6rem',
            alignItems: 'center',
          }}
        >
          {/* Left: step list */}
          <div>
            <div
              className="section-label"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                color: 'var(--text-muted)',
                marginBottom: '3rem',
              }}
            >
              HOW WE WORK
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {STEPS.map((step, i) => (
                <div
                  key={step.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    opacity: i === activeStep ? 1 : 0.22,
                    transition: 'opacity 0.5s ease',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.6rem',
                      color: i === activeStep ? 'var(--accent)' : 'var(--text-muted)',
                      transition: 'color 0.5s ease',
                      minWidth: '24px',
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: i === activeStep ? '1.6rem' : '1rem',
                      fontWeight: i === activeStep ? 700 : 400,
                      color: i === activeStep ? 'var(--text-primary)' : 'var(--text-muted)',
                      letterSpacing: '-0.02em',
                      transition: 'font-size 0.5s cubic-bezier(0.16, 1, 0.3, 1), color 0.5s ease',
                    }}
                  >
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: stacked step content panels */}
          <div style={{ position: 'relative', minHeight: '280px' }}>
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  opacity: i === activeStep ? 1 : 0,
                  transform:
                    i === activeStep
                      ? 'translateY(0)'
                      : i < activeStep
                      ? 'translateY(-16px)'
                      : 'translateY(16px)',
                  transition:
                    'opacity 0.6s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  pointerEvents: i === activeStep ? 'auto' : 'none',
                }}
              >
                <div
                  className="section-label"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    color: 'var(--accent)',
                    marginBottom: '1.5rem',
                  }}
                >
                  {step.tag}
                </div>
                <h3
                  className="grad-text"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                    lineHeight: 1.08,
                    marginBottom: '1.25rem',
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.75,
                    maxWidth: '380px',
                  }}
                >
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
