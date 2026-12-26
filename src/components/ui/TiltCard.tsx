import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  tone?: 'light' | 'dark';
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  tone = 'light',
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const percentX = x / rect.width;
    const percentY = y / rect.height;

    const rotateY = (percentX - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - percentY) * (maxTilt * 2);

    setTransform(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`
    );
    setGlare({
      x: Math.round(percentX * 100),
      y: Math.round(percentY * 100),
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTransform(
      'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  const surfaceClass =
    tone === 'dark'
      ? 'bg-[#0A0A0A]/90 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_10px_30px_-12px_rgba(0,0,0,0.35)]'
      : 'bg-white/60 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9),0_4px_24px_-8px_rgba(0,0,0,0.07)]';

  const glareBackground =
    tone === 'dark'
      ? `radial-gradient(320px circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.08), rgba(36, 179, 107, 0.04) 45%, transparent 75%)`
      : `radial-gradient(280px circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.75), rgba(0, 0, 0, 0.025) 55%, transparent 75%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: 'preserve-3d',
      }}
      className={`relative overflow-hidden ${surfaceClass} transition-[transform,border-color,background-color] duration-200 ease-out will-change-transform ${className}`}
    >
      {/* Frosted glass specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: glare.opacity,
          background: glareBackground,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
