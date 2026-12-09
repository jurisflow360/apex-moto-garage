/**
 * Texto com brilho metálico/ígneo deslizante (inspirado no React Bits ShinyText).
 */
export function ShinyText({ text, className = '' }) {
  return <span className={`rb-shiny-text ${className}`.trim()}>{text}</span>;
}
