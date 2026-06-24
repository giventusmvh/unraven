const ITEMS = ['ENTERPRISE SOFTWARE', 'WEB & MOBILE', 'AI CONSULTATION'];
const REPEATED = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

function MarqueeContent() {
  return (
    <>
      {REPEATED.map((item, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'rgba(240,237,232,0.35)',
              letterSpacing: '0.2em',
              textTransform: 'uppercase' as const,
            }}
          >
            {item}
          </span>
          <span
            style={{
              display: 'inline-block',
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: 'rgba(93,202,165,0.6)',
              margin: '0 1.5rem',
              flexShrink: 0,
            }}
          />
        </span>
      ))}
    </>
  );
}

export default function Marquee() {
  return (
    <div
      style={{
        height: '44px',
        background: 'rgba(10,10,10,0.95)',
        borderTop: '0.5px solid rgba(93,202,165,0.12)',
        borderBottom: '0.5px solid #1A1A1A',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div
        style={{
          display: 'flex',
          whiteSpace: 'nowrap',
          willChange: 'transform',
          animation: 'marquee 28s linear infinite',
        }}
      >
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  );
}
