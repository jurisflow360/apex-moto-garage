import { useRef } from 'react';

export function SpotlightCard({ children, className = '' }) {
  const cardRef = useRef(null);

  function handleMouseMove(event) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`rb-spotlight-card ${className}`.trim()}
    >
      {children}
    </div>
  );
}
