import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { NAV_ITEMS } from '../data/portfolioData';
import type { SectionId } from '../types/portfolio';

interface ChapterProgressRailProps {
  onNavigate: (id: SectionId) => void;
}

export function ChapterProgressRail({ onNavigate }: ChapterProgressRailProps) {
  const { pick } = useLanguage();
  const [activeId, setActiveId] = useState<SectionId>('hero');

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const ratios = new Map<SectionId, number>();
    const ids = NAV_ITEMS.map((i) => i.id);

    const resolve = () => {
      let best: SectionId | null = null;
      let maxR = 0;
      for (const id of ids) {
        const r = ratios.get(id) ?? 0;
        if (r > maxR) {
          maxR = r;
          best = id;
        }
      }
      if (best) setActiveId(best);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          ratios.set(e.target.id as SectionId, e.isIntersecting ? e.intersectionRatio : 0);
        }
        resolve();
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0, 0.2, 0.5] },
    );

    const els: HTMLElement[] = [];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) {
        obs.observe(el);
        els.push(el);
      }
    }

    return () => {
      els.forEach((el) => obs.unobserve(el));
      obs.disconnect();
    };
  }, []);

  return (
    <aside
      aria-label="Chapter quick navigation rail"
      className="no-print fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-1.5 rounded-2xl border border-white/15 bg-[#0E1522]/88 px-2.5 py-2.5 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        const label = pick(item.label, item.labelId);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-label={`${item.code} ${label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group cursor-pointer flex items-center gap-2 py-0.5 text-right"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'opacity-100 text-[#22D3EE] font-semibold'
                  : 'hidden 2xl:inline opacity-0 translate-x-1 text-[#CBD5E1] group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              <span>{item.code}</span>
              <span className="hidden 2xl:inline"> {label}</span>
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'h-2.5 w-2.5 bg-[#22D3EE] shadow-[0_0_10px_rgba(34,211,238,0.9)]'
                  : 'h-1.5 w-1.5 bg-white/30 group-hover:bg-[#22D3EE]/80'
              }`}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </aside>
  );
}
