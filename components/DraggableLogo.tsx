import Image from 'next/image';

const SIZE = 500;

export default function DraggableLogo() {
  return (
    <div
      aria-hidden="true"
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
        animation: 'logoFloat 9s ease-in-out infinite',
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
  );
}
