import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface HeroFieldCanvasProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

interface GridPoint {
  x: number;
  y: number;
  phase: number;
}

export function HeroFieldCanvas({ sectionRef }: HeroFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let points: GridPoint[] = [];
    let rafId: number | null = null;
    let isVisible = true;
    let isDocumentHidden = document.hidden;

    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };

    const rebuildGrid = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 640 ? 64 : 58;
      points = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          points.push({
            x,
            y,
            phase: (x * 0.012 + y * 0.015) % (Math.PI * 2),
          });
        }
      }
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.14;
        pointer.y += (pointer.targetY - pointer.y) * 0.14;
      }

      const t = timeMs * 0.0012;
      const influenceRadius = width < 640 ? 150 : 220;
      const activeNodes: { x: number; y: number; intensity: number }[] = [];

      for (let i = 0; i < points.length; i += 1) {
        const pt = points[i];
        const wave = prefersReducedMotion ? 0.5 : (Math.sin(t + pt.phase) + 1) * 0.5;

        let proximity = 0;
        if (pointer.active && !prefersReducedMotion) {
          const dx = pt.x - pointer.x;
          const dy = pt.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < influenceRadius) {
            proximity = 1 - dist / influenceRadius;
            if (proximity > 0.32) {
              activeNodes.push({ x: pt.x, y: pt.y, intensity: proximity });
            }
          }
        }

        const baseAlpha = 0.07 + wave * 0.065;
        const alpha = Math.min(0.75, baseAlpha + proximity * 0.58);
        const arm = 2.2 + proximity * 3.2;

        ctx.strokeStyle =
          proximity > 0.25
            ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
            : `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
        ctx.lineWidth = proximity > 0.45 ? 1.25 : 0.85;

        // Draw precision drafting crosshair (+)
        ctx.beginPath();
        ctx.moveTo(pt.x - arm, pt.y);
        ctx.lineTo(pt.x + arm, pt.y);
        ctx.moveTo(pt.x, pt.y - arm);
        ctx.lineTo(pt.x, pt.y + arm);
        ctx.stroke();

        if (proximity > 0.62) {
          ctx.fillStyle = `rgba(16, 185, 129, ${(proximity * 0.65).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Connect illuminated nodes softly with precision CAD hairlines
      if (!prefersReducedMotion && activeNodes.length > 1) {
        ctx.lineWidth = 0.8;
        for (let i = 0; i < activeNodes.length; i += 1) {
          const a = activeNodes[i];
          for (let j = i + 1; j < activeNodes.length; j += 1) {
            const b = activeNodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 88) {
              const lineAlpha = Math.min(a.intensity, b.intensity) * (1 - dist / 88) * 0.42;
              ctx.strokeStyle = `rgba(34, 211, 238, ${lineAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }
    };

    const tick = (timeMs: number) => {
      if (!isVisible || isDocumentHidden || prefersReducedMotion) {
        rafId = null;
        return;
      }
      drawFrame(timeMs);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (rafId === null && isVisible && !isDocumentHidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handlePointerMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = section.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
        pointer.active = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      isDocumentHidden = document.hidden;
      if (isDocumentHidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 },
    );

    const resizeObserver = new ResizeObserver(() => {
      rebuildGrid();
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    });

    rebuildGrid();
    observer.observe(section);
    resizeObserver.observe(section);
    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion, sectionRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  );
}
