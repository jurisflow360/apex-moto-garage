/**
 * Container com feixe luminoso orbital em tom de brasa (inspirado no React Bits StarBorder).
 */
export function StarBorder({ children, className = '' }) {
  return (
    <div className={`rb-star-border ${className}`.trim()}>
      <div className="rb-star-glow" aria-hidden="true" />
      <div className="rb-star-inner">{children}</div>
    </div>
  );
}
