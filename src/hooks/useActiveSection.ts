import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';
import type { SectionId } from '../types/portfolio';

export function useActiveSection(): [SectionId, (id: SectionId) => void] {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const visibleRatios = new Map<SectionId, number>();
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const resolveActiveSection = () => {
      let bestId: SectionId | null = null;
      let bestRatio = 0;

      for (const id of sectionIds) {
        const ratio = visibleRatios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
        return;
      }

      const thresholdY = window.innerHeight * 0.35;
      let fallbackId: SectionId = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          fallbackId = id;
        }
      }
      setActiveSection(fallbackId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        resolveActiveSection();
      },
      { rootMargin: '-22% 0px -48% 0px', threshold: [0, 0.15, 0.35, 0.6] },
    );

    const observedElements: HTMLElement[] = [];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observedElements.push(el);
      }
    }

    return () => {
      observedElements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  return [activeSection, setActiveSection];
}
