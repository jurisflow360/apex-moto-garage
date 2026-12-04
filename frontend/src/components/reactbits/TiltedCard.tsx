import { useRef, type MouseEvent, type ReactNode } from 'react';

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
}

/**
 * Cartão 3D interativo com inclinação suave pelo cursor (React Bits TiltedCard).
 * Em dispositivos touch, permanece plano via CSS media query para não atrapalhar o scroll.
 */
export function TiltedCard({ children, className = '', maxTiltDeg = 6 }: TiltedCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * maxTiltDeg).toFixed(2)}deg) rotateY(${(
      x * maxTiltDeg
    ).toFixed(2)}deg) translateY(-2px)`;
  }

  function handleLeave() {
    if (ref.current) {
      ref.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`rb-tilted-card ${className}`.trim()}
    >
      {children}
    </div>
  );
}
