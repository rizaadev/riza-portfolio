import * as React from 'react';

interface LazyFigureSlotProps {
  theme: 'light' | 'dark';
  minHeightClass?: string;
  children: React.ReactNode;
}

export function LazyFigureSlot({
  theme,
  minHeightClass = 'min-h-[340px] sm:min-h-[390px]',
  children,
}: LazyFigureSlotProps) {
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    if (mounted) return undefined;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setMounted(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: '320px 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [mounted]);

  const fallback = (
    <div
      className={`flex w-full items-center justify-center rounded-2xl border ${minHeightClass} ${
        theme === 'dark'
          ? 'border-white/10 bg-[#0B1220] text-[#94A3B8]'
          : 'border-[#070B12]/10 bg-white text-[#64748B]'
      }`}
      aria-busy="true"
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
        Loading Isometric Instrument...
      </span>
    </div>
  );

  return (
    <div ref={hostRef} className={minHeightClass}>
      {mounted ? <React.Suspense fallback={fallback}>{children}</React.Suspense> : fallback}
    </div>
  );
}
