import { useRef } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article';
  variant?: 'dark' | 'light';
  accentColor?: string;
  style?: CSSProperties;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(34, 211, 238, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return `rgba(34, 211, 238, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function SpotlightCard({
  children,
  className = '',
  as = 'div',
  variant = 'dark',
  accentColor = '#22D3EE',
  style,
}: SpotlightCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    el.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
  };

  const baseClass = variant === 'dark' ? 'tactile-card-dark' : 'tactile-card-light';
  const mergedStyle: CSSProperties = {
    ...style,
    ['--spot-accent' as string]: hexToRgba(accentColor, variant === 'dark' ? 0.14 : 0.1),
    ['--spot-border' as string]: hexToRgba(accentColor, variant === 'dark' ? 0.58 : 0.42),
  };

  const Tag = as;

  return (
    <Tag
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={mergedStyle}
      className={`spotlight-card ${baseClass} ${className}`}
    >
      <div className="relative z-[1] h-full w-full">{children}</div>
    </Tag>
  );
}
