interface MarqueeLoopProps {
  items: string[];
}

/**
 * Faixa contínua horizontal para marcas suportadas (React Bits LogoLoop).
 */
export function MarqueeLoop({ items }: MarqueeLoopProps) {
  return (
    <div className="rb-marquee" aria-label="Marcas atendidas pela oficina e autopeças">
      <div className="rb-marquee-track">
        {[...items, ...items].map((brand, idx) => (
          <span key={`${brand}-${idx}`} className="rb-marquee-item">
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}
