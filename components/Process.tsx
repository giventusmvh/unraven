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

// --- SVG Illustrations ---

function DiscoverViz() {
  return (
    <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%' }}>
      {/* Grid */}
      {[0,1,2,3,4,5].map(i => (
        <line key={`gh${i}`} x1={0} y1={i*40} x2={280} y2={i*40} stroke="rgba(255,255,255,0.11)" strokeWidth="0.5"/>
      ))}
      {[0,1,2,3,4,5,6,7].map(i => (
        <line key={`gv${i}`} x1={i*40} y1={0} x2={i*40} y2={200} stroke="rgba(255,255,255,0.11)" strokeWidth="0.5"/>
      ))}
      {/* Outer circles */}
      <circle cx="140" cy="100" r="78" stroke="rgba(255,255,255,0.14)" strokeWidth="0.5" strokeDasharray="3 4"/>
      <circle cx="140" cy="100" r="52" stroke="rgba(255,255,255,0.20)" strokeWidth="0.5" strokeDasharray="3 3"/>
      {/* Inner teal circle */}
      <circle cx="140" cy="100" r="28" stroke="rgba(61,221,170,0.45)" strokeWidth="1"/>
      {/* Crosshairs */}
      <line x1="140" y1="5" x2="140" y2="195" stroke="rgba(255,255,255,0.14)" strokeWidth="0.5"/>
      <line x1="5" y1="100" x2="275" y2="100" stroke="rgba(255,255,255,0.14)" strokeWidth="0.5"/>
      {/* Scan zone fill */}
      <path d="M140 100 L140 22 A78 78 0 0 1 195 44 Z" fill="rgba(61,221,170,0.05)"/>
      {/* Scan arm */}
      <line x1="140" y1="100" x2="195" y2="44" stroke="rgba(61,221,170,0.75)" strokeWidth="1.5"/>
      {/* Center dot */}
      <circle cx="140" cy="100" r="10" stroke="rgba(61,221,170,0.25)" strokeWidth="1" fill="none"/>
      <circle cx="140" cy="100" r="5" fill="rgba(61,221,170,1)"/>
      {/* Target at tip */}
      <circle cx="195" cy="44" r="8" stroke="rgba(61,221,170,0.3)" strokeWidth="0.5" fill="none"/>
      <circle cx="195" cy="44" r="4" fill="rgba(61,221,170,0.85)"/>
      {/* Other targets */}
      <circle cx="95" cy="72" r="2.5" fill="rgba(255,255,255,0.2)"/>
      <circle cx="200" cy="142" r="2" fill="rgba(255,255,255,0.28)"/>
      <circle cx="110" cy="148" r="2" fill="rgba(255,255,255,0.12)"/>
      {/* Label tag */}
      <rect x="198" y="35" width="60" height="14" rx="2" fill="rgba(14,14,18,0.95)" stroke="rgba(61,221,170,0.4)" strokeWidth="0.5"/>
      <text x="228" y="45.5" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="rgba(61,221,170,0.9)">TARGET</text>
      {/* Dashed extension */}
      <line x1="199" y1="39" x2="275" y2="10" stroke="rgba(61,221,170,0.15)" strokeWidth="0.5" strokeDasharray="2 4"/>
    </svg>
  );
}

function ArchitectViz() {
  const nodes = [
    { x: 140, y: 100, label: 'CORE', primary: true },
    { x: 55,  y: 48,  label: 'AUTH',  primary: false },
    { x: 225, y: 48,  label: 'API',   primary: false },
    { x: 55,  y: 155, label: 'DB',    primary: false },
    { x: 225, y: 155, label: 'CACHE', primary: false },
    { x: 140, y: 14,  label: 'CDN',   primary: false },
  ];
  const edges: [number,number][] = [[0,1],[0,2],[0,3],[0,4],[0,5],[1,3],[2,4]];
  return (
    <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%' }}>
      {[0,1,2,3,4].map(i => (
        <line key={i} x1={0} y1={i*50} x2={280} y2={i*50} stroke="rgba(255,255,255,0.09)" strokeWidth="0.5"/>
      ))}
      {edges.map(([a,b],i) => (
        <line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke={nodes[a].primary || nodes[b].primary ? 'rgba(61,221,170,0.3)' : 'rgba(255,255,255,0.20)'}
          strokeWidth="1"
          strokeDasharray={nodes[a].primary || nodes[b].primary ? undefined : '3 3'}
        />
      ))}
      {nodes.map((n,i) => (
        <g key={i}>
          <rect
            x={n.x-24} y={n.y-13} width={48} height={26} rx="3"
            fill={n.primary ? 'rgba(61,221,170,0.08)' : 'rgba(255,255,255,0.08)'}
            stroke={n.primary ? 'rgba(61,221,170,0.7)' : 'rgba(255,255,255,0.28)'}
            strokeWidth={n.primary ? 1.5 : 0.5}
          />
          <text
            x={n.x} y={n.y+5}
            textAnchor="middle" fontFamily="monospace"
            fontSize={n.primary ? 8 : 7}
            fill={n.primary ? 'rgba(61,221,170,0.9)' : 'rgba(255,255,255,0.35)'}
          >{n.label}</text>
        </g>
      ))}
      {/* Arrow on CORE→API edge */}
      <polygon points="225,36 221,44 229,44" fill="rgba(61,221,170,0.4)"/>
    </svg>
  );
}

function BuildViz() {
  const layers = [
    { label: 'DEPLOY', pct: 0.0,  status: 'pending' },
    { label: 'TEST',   pct: 0.62, status: 'active'  },
    { label: 'BUILD',  pct: 1.0,  status: 'done'    },
    { label: 'LINT',   pct: 1.0,  status: 'done'    },
    { label: 'DEPS',   pct: 1.0,  status: 'done'    },
  ];
  const BAR_LEFT = 58;
  const BAR_W = 190;
  return (
    <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%' }}>
      {[0,1,2,3,4].map(i => (
        <line key={i} x1={0} y1={i*50} x2={280} y2={i*50} stroke="rgba(255,255,255,0.09)" strokeWidth="0.5"/>
      ))}
      {/* Vertical time axis */}
      <line x1={BAR_LEFT} y1={8} x2={BAR_LEFT} y2={195} stroke="rgba(255,255,255,0.20)" strokeWidth="0.5"/>
      {layers.map((l,i) => {
        const y = 18 + i * 36;
        const fillW = BAR_W * l.pct;
        const isActive = l.status === 'active';
        const isDone   = l.status === 'done';
        return (
          <g key={i}>
            <text x={BAR_LEFT-6} y={y+13} textAnchor="end" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,0.3)">{l.label}</text>
            {/* Track */}
            <rect x={BAR_LEFT} y={y} width={BAR_W} height={22} rx="2"
              fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.14)" strokeWidth="0.5"/>
            {/* Fill */}
            {fillW > 0 && (
              <rect x={BAR_LEFT} y={y} width={fillW} height={22} rx="2"
                fill={isDone ? 'rgba(61,221,170,0.12)' : 'rgba(61,221,170,0.08)'}
                stroke={isDone ? 'rgba(61,221,170,0.45)' : 'rgba(61,221,170,0.65)'}
                strokeWidth="0.5"/>
            )}
            {isDone && (
              <text x={BAR_LEFT+fillW-8} y={y+15} fontFamily="monospace" fontSize="9" fill="rgba(61,221,170,0.7)">✓</text>
            )}
            {isActive && (
              <circle cx={BAR_LEFT+fillW+5} cy={y+11} r="3" fill="rgba(61,221,170,0.9)"/>
            )}
          </g>
        );
      })}
      {/* Label */}
      <rect x="188" y="5" width="70" height="14" rx="2" fill="rgba(14,14,18,0.95)" stroke="rgba(61,221,170,0.35)" strokeWidth="0.5"/>
      <text x="223" y="15.5" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="rgba(61,221,170,0.85)">IN PROGRESS</text>
    </svg>
  );
}

function ShipViz() {
  const pts: [number,number][] = [[22,162],[55,148],[85,132],[115,114],[148,96],[178,74],[210,55],[248,32]];
  const line = pts.map(([x,y],i) => `${i===0?'M':'L'}${x} ${y}`).join(' ');
  const area = `${line} L248 178 L22 178 Z`;
  return (
    <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%' }}>
      {/* Grid */}
      {[40,80,120,160].map((y,i) => (
        <line key={i} x1={12} y1={y} x2={268} y2={y} stroke="rgba(255,255,255,0.12)" strokeWidth="0.5"/>
      ))}
      {/* Axes */}
      <line x1={22} y1={178} x2={260} y2={178} stroke="rgba(255,255,255,0.28)" strokeWidth="0.5"/>
      <line x1={22} y1={12}  x2={22}  y2={178} stroke="rgba(255,255,255,0.28)" strokeWidth="0.5"/>
      {/* Area */}
      <path d={area} fill="rgba(61,221,170,0.05)"/>
      {/* Line */}
      <path d={line} stroke="rgba(61,221,170,0.75)" strokeWidth="1.5"/>
      {/* Points */}
      {pts.map(([x,y],i) => (
        <circle key={i} cx={x} cy={y}
          r={i===pts.length-1 ? 4.5 : 2.5}
          fill={i===pts.length-1 ? 'rgba(61,221,170,1)' : 'rgba(61,221,170,0.6)'}
        />
      ))}
      {/* Live badge */}
      <rect x={210} y={22} width={56} height={14} rx="2" fill="rgba(14,14,18,0.95)" stroke="rgba(61,221,170,0.4)" strokeWidth="0.5"/>
      <text x={238} y={32.5} textAnchor="middle" fontFamily="monospace" fontSize="7" fill="rgba(61,221,170,0.9)">+247%</text>
      <circle cx={205} cy={29} r={3} fill="rgba(61,221,170,1)"/>
      <circle cx={205} cy={29} r={6} stroke="rgba(61,221,170,0.3)" strokeWidth="0.5" fill="none"/>
      {/* Axis labels */}
      <text x={16} y={44} textAnchor="end" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,0.25)">100</text>
      <text x={16} y={124} textAnchor="end" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,0.25)">50</text>
      <text x={140} y={195} textAnchor="middle" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,0.25)">UPTIME  ·  PERFORMANCE</text>
    </svg>
  );
}

const VIZS = [DiscoverViz, ArchitectViz, BuildViz, ShipViz] as const;

// --- Component ---

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const lenis = useLenisContext();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // 180vh per step gives plenty of scroll room before advancing
  const STEP_HEIGHT = 180;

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

  const VizComponent = VIZS[activeStep];

  if (isMobile) {
    return (
      <section
        id="process"
        style={{ position: 'relative', zIndex: 10, padding: '4rem 1.5rem' }}
      >
        <div
          className="section-label"
          style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}
        >
          HOW WE WORK
        </div>
        {STEPS.map((step, i) => (
          <div
            key={step.num}
            style={{
              borderTop: '0.5px solid var(--hairline)',
              paddingTop: '1.75rem',
              paddingBottom: '1.75rem',
            }}
          >
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline', marginBottom: '0.75rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--accent)', minWidth: '24px', flexShrink: 0 }}>{step.num}</span>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>{step.title}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5rem', letterSpacing: '0.15em', color: 'var(--accent)', border: '0.5px solid rgba(61,221,170,0.4)', padding: '0.15rem 0.5rem', borderRadius: '100px', marginLeft: 'auto', flexShrink: 0 }}>{step.tag}</span>
            </div>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.75, paddingLeft: '40px' }}>{step.body}</p>
          </div>
        ))}
        <div style={{ borderTop: '0.5px solid var(--hairline)' }} />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{
        height: `calc(${STEP_HEIGHT}vh * ${STEPS.length})`,
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div className="process-sticky">
        <div className="process-grid">
          {/* ── Left: nav + active content ── */}
          <div>
            <div
              className="section-label"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                color: 'var(--text-muted)',
                marginBottom: '2.5rem',
              }}
            >
              HOW WE WORK
            </div>

            {/* Step nav */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              {STEPS.map((step, i) => (
                <div
                  key={step.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    opacity: 1,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.6rem',
                      color: i === activeStep ? 'var(--accent)' : 'var(--text-muted)',
                      transition: 'color 0.5s ease',
                      minWidth: '22px',
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: i === activeStep ? '1.5rem' : '1rem',
                      fontWeight: i === activeStep ? 700 : 400,
                      color: i === activeStep ? 'var(--text-primary)' : 'var(--text-muted)',
                      letterSpacing: '-0.02em',
                      transition:
                        'font-size 0.5s cubic-bezier(0.16,1,0.3,1), color 0.5s ease',
                    }}
                  >
                    {step.title}
                  </span>
                </div>
              ))}
            </div>

            {/* Active step body — fades between steps */}
            <div style={{ position: 'relative', minHeight: '80px' }}>
              {STEPS.map((step, i) => (
                <p
                  key={step.num}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.95rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.75,
                    maxWidth: '380px',
                    opacity: i === activeStep ? 1 : 0,
                    transform: i === activeStep ? 'translateY(0)' : i < activeStep ? 'translateY(-10px)' : 'translateY(10px)',
                    transition: 'opacity 0.55s ease, transform 0.55s cubic-bezier(0.16,1,0.3,1)',
                    pointerEvents: i === activeStep ? 'auto' : 'none',
                  }}
                >
                  {step.body}
                </p>
              ))}
            </div>
          </div>

          {/* ── Right: technical illustration card ── */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
            {/* Dotted vertical accent — like the image */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: '2rem',
                top: '50%',
                transform: 'translateY(-50%)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <div
                  key={i}
                  style={{
                    width: '3px',
                    height: '3px',
                    borderRadius: '50%',
                    background: i === Math.floor(activeStep * 3) ? 'var(--accent)' : 'rgba(255,255,255,0.28)',
                    transition: 'background 0.4s ease',
                  }}
                />
              ))}
            </div>

            {/* Card */}
            <div
              style={{
                width: '100%',
                maxWidth: '400px',
                background: 'rgba(16,16,20,0.97)',
                border: '0.5px solid rgba(61,221,170,0.35)',
                borderRadius: '6px',
                overflow: 'hidden',
              }}
            >
              {/* Card top bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem 1rem',
                  borderBottom: '0.5px solid rgba(61,221,170,0.15)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--text-primary)',
                    border: '0.5px solid rgba(61,221,170,0.45)',
                    padding: '0.15rem 0.4rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  {STEPS[activeStep].num}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.18em',
                    color: 'var(--text-primary)',
                  }}
                >
                  {STEPS[activeStep].tag}
                </span>
              </div>

              {/* SVG area — re-mounts on step change, triggering fade-in animation */}
              <div
                key={activeStep}
                className="viz-change"
                style={{
                  padding: '1.5rem',
                  background: 'rgba(255,255,255,0.01)',
                }}
              >
                <VizComponent />
              </div>

              {/* Card bottom bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderTop: '0.5px solid rgba(61,221,170,0.15)',
                }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    background: 'rgba(61,221,170,0.1)',
                    border: '0.5px solid rgba(61,221,170,0.35)',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--accent)',
                    fontWeight: 700,
                  }}
                >
                  U
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--text-primary)',
                    letterSpacing: '0.05em',
                  }}
                >
                  Unraven &amp; Co.
                </span>
                {/* Step progress dots */}
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '5px' }}>
                  {STEPS.map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        background: i === activeStep ? 'var(--accent)' : 'rgba(255,255,255,0.28)',
                        transition: 'background 0.4s ease',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
