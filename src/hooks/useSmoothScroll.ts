import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { SectionId } from '../types/portfolio';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export interface SmoothScrollControls {
  scrollToSection: (id: SectionId) => void;
  pauseScroll: () => void;
  resumeScroll: () => void;
  prefersReducedMotion: boolean;
}

export function useSmoothScroll(): SmoothScrollControls {
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef<boolean>(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;
    if (pausedRef.current) {
      lenis.stop();
    }

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleLenisScroll);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);

    let isDisposed = false;
    document.fonts?.ready.then(() => {
      if (!isDisposed) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      isDisposed = true;
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(rafCallback);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [prefersReducedMotion]);

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const target = document.getElementById(id);
      if (!target) return;

      if (prefersReducedMotion || !lenisRef.current) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }

      lenisRef.current.scrollTo(target, { offset: -64 });
    },
    [prefersReducedMotion],
  );

  const pauseScroll = useCallback(() => {
    pausedRef.current = true;
    lenisRef.current?.stop();
  }, []);

  const resumeScroll = useCallback(() => {
    pausedRef.current = false;
    lenisRef.current?.start();
  }, []);

  return {
    scrollToSection,
    pauseScroll,
    resumeScroll,
    prefersReducedMotion,
  };
}
