import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface KineticMetricProps {
  value: string;
  className?: string;
}

function parseMetric(raw: string): { prefix: string; num: number; decimals: number; suffix: string } | null {
  const match = raw.match(/^([^0-9.-]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  return {
    prefix,
    num: Number(numStr),
    decimals,
    suffix,
  };
}

export function KineticMetric({ value, className = '' }: KineticMetricProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const elRef = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    const parsed = parseMetric(value);
    const el = elRef.current;
    if (!parsed || !el || prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const proxy = { current: 0 };
    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        current: parsed.num,
        duration: 1.15,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => {
          const formatted =
            parsed.decimals > 0
              ? proxy.current.toFixed(parsed.decimals)
              : String(Math.round(proxy.current));
          setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
        },
        onComplete: () => {
          setDisplay(value);
        },
      });
    }, elRef);

    return () => ctx.revert();
  }, [value, prefersReducedMotion]);

  return (
    <span ref={elRef} aria-label={value} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
