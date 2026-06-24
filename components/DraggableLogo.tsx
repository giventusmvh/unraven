import Image from 'next/image';

const SIZE = 500;

export default function DraggableLogo() {
  return (
    <>
      <style>{`
        @keyframes logoFloat {
          0%   { transform: translateY(0px); }
          40%  { transform: translateY(-24px); }
          70%  { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .logo-watermark {
          animation: logoFloat 8s ease-in-out infinite;
        }
      `}</style>
      <div
        aria-hidden="true"
        className="logo-watermark"
        style={{
          position: 'fixed',
          left: `calc(50% - ${SIZE / 2}px)`,
          top: `calc(50% - ${SIZE / 2}px)`,
          zIndex: 2,
          width: SIZE,
          height: SIZE,
          pointerEvents: 'none',
          userSelect: 'none',
          opacity: 0.07,
        }}
      >
        <Image
          src="/logo-white.png"
          alt=""
          width={SIZE}
          height={SIZE}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          draggable={false}
          priority
        />
      </div>
    </>
  );
}
