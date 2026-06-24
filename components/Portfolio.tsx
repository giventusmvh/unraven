'use client';
import { useEffect, useRef, useState } from 'react';
import { useLenisContext } from '@/components/SmoothScroll';

const PROJECTS = [
  {
    num: '01',
    title: 'Platform Modernization',
    desc: 'Migrating a monolithic enterprise system to a distributed microservices architecture — zero downtime, 4× throughput.',
    tags: ['Enterprise', 'TypeScript', 'Kubernetes'],
    year: '2024',
    accent: 'rgba(93,202,165,0.08)',
  },
  {
    num: '02',
    title: 'AI-Powered Analytics Dashboard',
    desc: 'Real-time intelligence layer on top of a 50M-row data warehouse. Sub-second query response at scale.',
    tags: ['Machine Learning', 'Python', 'React'],
    year: '2025',
    accent: 'rgba(255,255,255,0.03)',
  },
  {
    num: '03',
    title: 'Mobile Commerce Suite',
    desc: 'End-to-end React Native application across iOS and Android. 98% crash-free session rate at launch.',
    tags: ['iOS', 'Android', 'React Native'],
    year: '2025',
    accent: 'rgba(255,255,255,0.025)',
  },
] as const;

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionTopRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);
  const lenis = useLenisContext();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const updateTop = () => {
      sectionTopRef.current = section.getBoundingClientRect().top + window.scrollY;
    };
    updateTop();
    window.addEventListener('resize', updateTop);
    return () => window.removeEventListener('resize', updateTop);
  }, []);

  useEffect(() => {
    if (!lenis) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    function onScroll({ scroll }: { scroll: number }) {
      if (window.innerWidth < 768) {
        track!.style.transform = '';
        return;
      }
      const scrollable = section!.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, (scroll - sectionTopRef.current) / scrollable));
      const maxTranslate = track!.scrollWidth - window.innerWidth;
      track!.style.transform = `translateX(${-progress * maxTranslate}px)`;
    }

    lenis.on('scroll', onScroll);
    return () => lenis.off('scroll', onScroll);
  }, [lenis]);

  if (isMobile) {
    return (
      <section id="work" style={{ position: 'relative', zIndex: 10, padding: '4rem 1.5rem' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.25em', marginBottom: '2rem' }}>
          OUR WORK
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {PROJECTS.map((p) => (
            <div
              key={p.num}
              style={{
                border: '0.5px solid var(--hairline)',
                borderRadius: '10px',
                background: p.accent,
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                padding: '2rem',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--accent)', letterSpacing: '0.2em', marginBottom: '1rem' }}>{p.num}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.4rem, 5vw, 2rem)', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--text-primary)', lineHeight: 1.1, marginBottom: '1rem' }}>{p.title}</div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{p.desc}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                {p.tags.map((tag) => (
                  <span key={tag} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--text-muted)', border: '0.5px solid var(--hairline)', borderRadius: '100px', padding: '0.3rem 0.75rem' }}>{tag}</span>
                ))}
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)' }}>{p.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{
        position: 'relative',
        zIndex: 10,
        height: '280vh',
      }}
    >
      <div className="portfolio-sticky">
        {/* Section label */}
        <div
          style={{
            padding: '3.5rem 2.5rem 2.5rem',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              letterSpacing: '0.25em',
            }}
          >
            OUR WORK
          </div>
        </div>

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="portfolio-track"
        >
          {PROJECTS.map((p) => (
            <div
              key={p.num}
              className="portfolio-card"
              style={{
                border: '0.5px solid var(--hairline)',
                borderRadius: '10px',
                background: p.accent,
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                padding: '3rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Ghost number */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  bottom: '-1rem',
                  right: '1.5rem',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(8rem, 14vw, 12rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.06em',
                  color: 'transparent',
                  WebkitTextStroke: '1px rgba(255,255,255,0.04)',
                  lineHeight: 1,
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}
              >
                {p.num}
              </div>

              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    color: 'var(--accent)',
                    letterSpacing: '0.2em',
                    marginBottom: '1.5rem',
                  }}
                >
                  {p.num}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: 'var(--text-primary)',
                    lineHeight: 1.1,
                    maxWidth: '420px',
                    marginBottom: '1.25rem',
                  }}
                >
                  {p.title}
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.7,
                    maxWidth: '420px',
                  }}
                >
                  {p.desc}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.6rem',
                      letterSpacing: '0.15em',
                      color: 'var(--text-muted)',
                      border: '0.5px solid var(--hairline)',
                      borderRadius: '100px',
                      padding: '0.3rem 0.75rem',
                    }}
                  >
                    {tag}
                  </span>
                ))}
                <span
                  style={{
                    marginLeft: 'auto',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.1em',
                  }}
                >
                  {p.year}
                </span>
              </div>
            </div>
          ))}

          {/* End card */}
          <div
            style={{
              flexShrink: 0,
              width: '280px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              opacity: 0.35,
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
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.1em',
              }}
            >
              More coming soon
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
