export default function GlowLayer() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Center-hero anchor — stable, no animation, primary atmosphere */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vw',
          height: '70vw',
          background:
            'radial-gradient(circle, rgba(93,202,165,0.18) 0%, transparent 65%)',
          borderRadius: '50%',
        }}
      />
      {/* Top-right orb — floats, increased from 0.07 to 0.14 */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-12%',
          width: '65vw',
          height: '65vw',
          background:
            'radial-gradient(circle, rgba(93,202,165,0.14) 0%, transparent 68%)',
          borderRadius: '50%',
          animation: 'float 12s ease-in-out infinite',
        }}
      />
      {/* Bottom-left orb — increased from 0.04 to 0.09 */}
      <div
        style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-15%',
          width: '70vw',
          height: '70vw',
          background:
            'radial-gradient(circle, rgba(93,202,165,0.09) 0%, transparent 65%)',
          borderRadius: '50%',
        }}
      />
      {/* Mid-page orb — lower-left of viewport, ambient fill for Services */}
      <div
        style={{
          position: 'absolute',
          top: '55%',
          left: '15%',
          width: '50vw',
          height: '50vw',
          background:
            'radial-gradient(circle, rgba(93,202,165,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />
    </div>
  );
}
