import { useEffect, useState } from 'react';

interface BlurTextProps {
  text: string;
  className?: string;
  delayMs?: number;
}

/**
 * Revelação palavra por palavra inspirada no React Bits BlurText,
 * respeitando prefers-reduced-motion e sem causar layout shift.
 */
export function BlurText({ text, className = '', delayMs = 65 }: BlurTextProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const words = text.split(' ');

  return (
    <span className={`rb-blur-text ${visible ? 'is-visible' : ''} ${className}`.trim()}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="rb-blur-word"
          style={{ transitionDelay: `${index * delayMs}ms` }}
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}
