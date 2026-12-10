import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle,
  Desktop,
  DeviceMobile,
  FilePdf,
  Lightning,
  LockKey,
  Play,
  PlugsConnected,
  Pulse,
  TerminalWindow,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { HERO_VIEWPORTS, PROFILE } from '../data/portfolioData';
import type { HeroViewportMode } from '../types/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { CodeHighlightBlock } from './CodeHighlightBlock';
import { HeroFieldCanvas } from './HeroFieldCanvas';
import { KineticMetric } from './KineticMetric';
import { MagneticButton } from './MagneticButton';
import { SpotlightCard } from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onInspectWork: () => void;
  onContact: () => void;
  onOpenCv: () => void;
}

const MODE_ICONS: Record<HeroViewportMode, typeof Desktop> = {
  web: Desktop,
  mobile: DeviceMobile,
  api: PlugsConnected,
};

export function HeroSection({ onInspectWork, onContact, onOpenCv }: HeroSectionProps) {
  const { pick } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeMode, setActiveMode] = useState<HeroViewportMode>('web');
  const [simPulseCount, setSimPulseCount] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const workbenchRef = useRef<HTMLDivElement | null>(null);
  const depthLayerRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const simTimerRef = useRef<number | null>(null);

  const rotateXToRef = useRef<gsap.QuickToFunc | null>(null);
  const rotateYToRef = useRef<gsap.QuickToFunc | null>(null);
  const depthXToRef = useRef<gsap.QuickToFunc | null>(null);
  const depthYToRef = useRef<gsap.QuickToFunc | null>(null);
  const glowXToRef = useRef<gsap.QuickToFunc | null>(null);
  const glowYToRef = useRef<gsap.QuickToFunc | null>(null);

  const activeSpec =
    HERO_VIEWPORTS.find((spec) => spec.id === activeMode) ?? HERO_VIEWPORTS[0];

  useEffect(() => {
    return () => {
      if (simTimerRef.current !== null) {
        window.clearTimeout(simTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

        tl.fromTo(
          '[data-hero-badge]',
          { y: -8, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.04,
            clearProps: 'transform,opacity',
          },
          0,
        )
          .fromTo(
            '[data-hero-line]',
            { yPercent: 90, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.05,
              clearProps: 'transform,opacity',
            },
            0.06,
          )
          .fromTo(
            '[data-hero-underline]',
            { strokeDashoffset: 260 },
            { strokeDashoffset: 0, duration: 0.52, ease: 'power3.out' },
            0.22,
          )
          .fromTo(
            '[data-hero-reveal]',
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.44,
              stagger: 0.045,
              clearProps: 'transform,opacity',
            },
            0.16,
          );

        gsap.to('[data-hero-watermark]', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });

        if (glowRef.current) {
          glowXToRef.current = gsap.quickTo(glowRef.current, 'x', {
            duration: 1.15,
            ease: 'power2.out',
          });
          glowYToRef.current = gsap.quickTo(glowRef.current, 'y', {
            duration: 1.15,
            ease: 'power2.out',
          });
        }
      });

      mm.add(
        '(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)',
        () => {
          const workbenchEl = workbenchRef.current;
          const depthEl = depthLayerRef.current;
          if (!workbenchEl) return;

          gsap.set(workbenchEl, { transformPerspective: 1150, transformOrigin: 'center center' });
          rotateXToRef.current = gsap.quickTo(workbenchEl, 'rotateX', {
            duration: 0.48,
            ease: 'power3.out',
          });
          rotateYToRef.current = gsap.quickTo(workbenchEl, 'rotateY', {
            duration: 0.48,
            ease: 'power3.out',
          });

          if (depthEl) {
            depthXToRef.current = gsap.quickTo(depthEl, 'x', {
              duration: 0.55,
              ease: 'power3.out',
            });
            depthYToRef.current = gsap.quickTo(depthEl, 'y', {
              duration: 0.55,
              ease: 'power3.out',
            });
          }
        },
      );
    }, sectionRef);

    return () => {
      rotateXToRef.current = null;
      rotateYToRef.current = null;
      depthXToRef.current = null;
      depthYToRef.current = null;
      glowXToRef.current = null;
      glowYToRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleSectionPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!glowXToRef.current || !glowYToRef.current || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - rect.left) / rect.width - 0.5;
    const dy = (event.clientY - rect.top) / rect.height - 0.5;
    glowXToRef.current(dx * 90);
    glowYToRef.current(dy * 60);
  };

  const handleWorkbenchPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      !rotateXToRef.current ||
      !rotateYToRef.current ||
      !workbenchRef.current ||
      event.pointerType !== 'mouse'
    ) {
      return;
    }
    const rect = workbenchRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const normX = px - 0.5;
    const normY = py - 0.5;

    rotateXToRef.current(-normY * 6.5);
    rotateYToRef.current(normX * 7.5);
    depthXToRef.current?.(normX * 11);
    depthYToRef.current?.(normY * 8);

    if (glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(360px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(34, 211, 238, 0.14), transparent 65%)`;
    }
  };

  const handleWorkbenchPointerLeave = () => {
    rotateXToRef.current?.(0);
    rotateYToRef.current?.(0);
    depthXToRef.current?.(0);
    depthYToRef.current?.(0);
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  const handleRunPreviewPing = () => {
    setSimPulseCount((prev) => prev + 1);
    setIsSimulating(true);
    if (simTimerRef.current !== null) {
      window.clearTimeout(simTimerRef.current);
    }
    simTimerRef.current = window.setTimeout(() => {
      setIsSimulating(false);
      simTimerRef.current = null;
    }, 1100);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % HERO_VIEWPORTS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + HERO_VIEWPORTS.length) % HERO_VIEWPORTS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = HERO_VIEWPORTS.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveMode(HERO_VIEWPORTS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handleSectionPointerMove}
      className="surface-grain scroll-mt-20 relative min-h-[100svh] bg-[#070B12] text-[#F3F6FA] pt-24 pb-24 lg:pt-28 lg:pb-28 arch-grid-dark overflow-x-clip flex items-center"
    >
      <HeroFieldCanvas sectionRef={sectionRef} />

      {/* NestJS-inspired Vertical Cyan-Obsidian Light Curtain (Bookend Opening) */}
      <div
        aria-hidden="true"
        className="editorial-curtain-hero pointer-events-none absolute inset-0 z-[1]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
        <div
          ref={glowRef}
          className="absolute -top-24 right-[8%] w-[38rem] h-[38rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.22)_0%,rgba(16,185,129,0.09)_42%,rgba(7,11,18,0)_72%)] blur-2xl will-change-transform"
        />
        <div className="absolute bottom-8 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#10B981]/10 blur-[120px]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-12 top-20 z-[2] hidden sm:block md:inset-x-8"
      >
        <div className="absolute left-0 top-0 h-5 w-5 border-l border-t border-white/15" />
        <div className="absolute right-0 top-0 h-5 w-5 border-r border-t border-white/15" />
        <div className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/15" />
        <div className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-white/15" />
      </div>

      <div
        aria-hidden="true"
        data-hero-watermark
        className="pointer-events-none absolute inset-x-0 bottom-4 z-[1] hidden lg:flex justify-center select-none overflow-hidden"
      >
        <span className="text-stroke-blueprint font-display text-[13vw] font-extrabold leading-none tracking-[-0.06em] opacity-40">
          RIJA.DEV
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div
                data-hero-badge
                className="inline-flex items-center gap-2.5 rounded-full border border-[#10B981]/35 bg-[#0E1522]/90 px-3.5 py-1.5 text-xs font-medium text-[#D1FAE5] shadow-[0_8px_24px_rgba(16,185,129,0.12)] backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-[#10B981]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                </span>
                <span>{pick(PROFILE.availability, PROFILE.availabilityId)}</span>
              </div>

              <p
                data-hero-badge
                className="font-mono text-xs uppercase tracking-[0.18em] text-[#22D3EE]"
              >
                01 // {PROFILE.fullName.toUpperCase()} · {pick(PROFILE.role, PROFILE.roleId)}
              </p>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.55rem] font-extrabold tracking-tight leading-[1.06] text-[#F3F6FA]">
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  {pick('Engineering tactile', 'Merancang aplikasi')}
                </span>
              </span>
              <span className="block overflow-hidden pb-1.5">
                <span data-hero-line className="block">
                  <span className="relative inline-block font-serif-editorial italic font-normal text-[#22D3EE]">
                    Web &amp; Mobile
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 240 12"
                      fill="none"
                      className="pointer-events-none absolute -bottom-1 left-0 w-full h-3 overflow-visible"
                    >
                      <path
                        data-hero-underline
                        d="M2 8.5C58 3.2 146 2.5 238 7.2"
                        stroke="#22D3EE"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeDasharray="260"
                        strokeDashoffset="0"
                      />
                    </svg>
                  </span>{' '}
                  {pick('software', 'modern')}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  {pick('built for real-world scale.', 'siap skala produksi nyata.')}
                </span>
              </span>
            </h1>

            <p
              data-hero-reveal
              className="text-base sm:text-lg text-[#B6C2D2] leading-relaxed max-w-xl"
            >
              {pick(PROFILE.subheadline, PROFILE.subheadlineId)}
            </p>

            {/* Primary + Secondary + CV Actions */}
            <div data-hero-reveal className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton
                onClick={onInspectWork}
                className="btn-sheen group inline-flex items-center justify-center gap-2 rounded-[18px] bg-white px-5.5 py-3.5 text-sm font-bold text-[#070B12] shadow-[0_14px_36px_rgba(34,211,238,0.22)] hover:bg-[#ECFEFF] transition-colors cursor-pointer"
              >
                <span>{pick('Inspect Case Studies', 'Lihat Studi Kasus')}</span>
                <ArrowRight
                  size={16}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <button
                type="button"
                onClick={onOpenCv}
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-[#0E1522]/90 px-4.5 py-3.5 text-sm font-semibold text-[#F3F6FA] hover:border-[#22D3EE] hover:bg-[#131C2D] transition-all cursor-pointer"
              >
                <FilePdf size={16} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                <span>{pick('CV & Resume', 'Pratinjau CV')}</span>
              </button>

              <button
                type="button"
                onClick={onContact}
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0E1522]/70 px-4.5 py-3.5 text-sm font-semibold text-[#CBD5E1] hover:border-white/35 hover:text-[#F3F6FA] transition-all cursor-pointer"
              >
                <TerminalWindow size={16} weight="duotone" className="text-[#10B981]" aria-hidden="true" />
                <span>{pick('Project Brief', 'Diskusi Proyek')}</span>
              </button>
            </div>

            {/* 3-Metric Strip */}
            <dl
              data-hero-reveal
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10"
            >
              {PROFILE.stats.map((stat, idx) => (
                <SpotlightCard
                  key={stat.label}
                  variant="dark"
                  accentColor={idx === 1 ? '#10B981' : '#22D3EE'}
                  className="rounded-xl px-4 py-3.5"
                >
                  <div className="flex h-full flex-col justify-between">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9AA8BC]">
                      {pick(stat.label, stat.labelId)}
                    </dt>
                    <dd className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F6FA]">
                      <KineticMetric value={stat.value} />
                    </dd>
                  </div>
                </SpotlightCard>
              ))}
            </dl>
          </div>

          {/* Right Column — Interactive Dual-Viewport Workbench */}
          <div
            data-hero-reveal
            className="lg:col-span-6 w-full max-w-full overflow-x-clip py-2"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Hero workbench viewport modes"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0E1522]/95 p-1 shadow-inner"
              >
                {HERO_VIEWPORTS.map((spec, index) => {
                  const isSelected = spec.id === activeMode;
                  const Icon = MODE_ICONS[spec.id];
                  return (
                    <button
                      key={spec.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`hero-tab-${spec.id}`}
                      aria-selected={isSelected}
                      aria-controls={`hero-panel-${spec.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveMode(spec.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'text-[#070B12]'
                          : 'text-[#B6C2D2] hover:text-[#F3F6FA]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="hero-viewport-tab"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 34 }
                          }
                          className="absolute inset-0 rounded-lg bg-[#22D3EE] shadow-[0_4px_16px_rgba(34,211,238,0.35)]"
                          aria-hidden="true"
                        />
                      )}
                      <Icon size={14} weight="bold" className="relative z-10" aria-hidden="true" />
                      <span className="relative z-10">{spec.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleRunPreviewPing}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#0E1522]/90 px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#22D3EE] transition-colors hover:border-[#22D3EE]/55 hover:bg-[#131C2D]"
                aria-label="Run interactive preview pulse animation"
              >
                <Play size={11} weight="fill" aria-hidden="true" />
                <span>{isSimulating ? 'Preview Pulse...' : pick('Simulate Pulse', 'Uji Sinyal')}</span>
              </button>
            </div>

            <div
              ref={workbenchRef}
              onPointerMove={handleWorkbenchPointerMove}
              onPointerLeave={handleWorkbenchPointerLeave}
              className="tactile-card-dark relative rounded-2xl p-3.5 sm:p-4 w-full max-w-full overflow-hidden border-white/[0.12] transition-shadow duration-300 hover:shadow-[0_30px_70px_-24px_rgba(6,182,212,0.28)]"
            >
              <div
                ref={glareRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
              />
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent transition-opacity duration-300 ${
                  isSimulating ? 'opacity-100' : 'opacity-45'
                }`}
              />

              <div
                id={`hero-panel-${activeSpec.id}`}
                role="tabpanel"
                aria-labelledby={`hero-tab-${activeSpec.id}`}
                className="relative z-10"
              >
                <AnimatePresence mode="wait">
                  {activeMode === 'web' && (
                    <motion.div
                      key="web"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="relative sm:pb-10"
                    >
                      <div className="rounded-xl border border-white/10 bg-[#070B12] overflow-hidden">
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-white/10 bg-[#0B111C]">
                          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B4A]/85" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/85" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/85" />
                          </div>
                          <div className="min-w-0 flex-1 mx-2 rounded-md border border-white/10 bg-[#070B12] px-2.5 py-1 flex items-center gap-1.5">
                            <LockKey size={11} className="text-[#10B981] shrink-0" aria-hidden="true" />
                            <span className="font-mono text-[11px] text-[#B6C2D2] truncate">
                              {activeSpec.webEndpoint}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 font-mono text-[10px] px-2 py-0.5 rounded border transition-colors ${
                              isSimulating
                                ? 'bg-[#22D3EE]/25 text-[#22D3EE] border-[#22D3EE]/60'
                                : 'bg-[#10B981]/15 text-[#6EE7B7] border-[#10B981]/30'
                            }`}
                          >
                            {isSimulating ? 'SYNC 200 OK' : activeSpec.webLatency}
                          </span>
                        </div>

                        <div className="p-4 space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]">
                                Interactive Preview • {activeSpec.badge}
                              </p>
                              <h2 className="font-display text-base sm:text-lg font-bold text-[#F3F6FA]">
                                {activeSpec.webTitle}
                              </h2>
                            </div>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/25 px-2.5 py-1 font-mono text-[11px] text-[#6EE7B7]">
                              <Pulse size={12} weight="bold" aria-hidden="true" />
                              60fps UI
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-2.5">
                            {activeSpec.webMetrics.map((metric) => (
                              <div
                                key={metric.label}
                                className="rounded-lg border border-white/[0.08] bg-[#0E1522] p-2.5"
                              >
                                <p className="font-mono text-[10px] text-[#9AA8BC] truncate">
                                  {metric.label}
                                </p>
                                <p className="mt-1 font-display text-sm sm:text-base font-bold text-[#F3F6FA]">
                                  {metric.value}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="rounded-lg border border-white/[0.08] bg-[#0B111C] p-3">
                            <div className="flex items-center justify-between text-[10px] font-mono text-[#9AA8BC] mb-2">
                              <span>Go API Response Profile</span>
                              <span className="text-[#22D3EE]">
                                {simPulseCount > 0 ? `Trace #${simPulseCount} Verified` : 'Caddy TLS Ready'}
                              </span>
                            </div>
                            <svg
                              key={`spark-${simPulseCount}`}
                              viewBox="0 0 360 64"
                              className="w-full h-14 overflow-visible"
                              role="img"
                              aria-label="Consistent low-latency API response sparkline"
                            >
                              <defs>
                                <linearGradient id="heroChartGrad" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.38" />
                                  <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.0" />
                                </linearGradient>
                              </defs>
                              <line x1="0" y1="16" x2="360" y2="16" stroke="rgba(243,246,250,0.06)" strokeDasharray="4 4" />
                              <line x1="0" y1="40" x2="360" y2="40" stroke="rgba(243,246,250,0.06)" strokeDasharray="4 4" />
                              <motion.path
                                d="M0 44 C40 42, 65 26, 105 30 C145 34, 175 18, 215 22 C255 26, 290 14, 360 18 L360 64 L0 64 Z"
                                fill="url(#heroChartGrad)"
                                initial={prefersReducedMotion ? false : { opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
                              />
                              <motion.path
                                d="M0 44 C40 42, 65 26, 105 30 C145 34, 175 18, 215 22 C255 26, 290 14, 360 18"
                                fill="none"
                                stroke="#22D3EE"
                                strokeWidth="2.3"
                                strokeLinecap="round"
                                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
                              />
                              <circle cx="360" cy="18" r="7" fill="rgba(16,185,129,0.22)" />
                              <circle cx="360" cy="18" r="3.5" fill="#10B981" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      <motion.div
                        animate={isSimulating && !prefersReducedMotion ? { y: [0, -4, 0] } : { y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="mt-3 sm:mt-0 sm:absolute sm:bottom-0 sm:right-2 sm:w-56 rounded-2xl border border-[#22D3EE]/40 bg-[#0E1522]/96 backdrop-blur-xl p-3 shadow-[0_22px_48px_rgba(0,0,0,0.75)]"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[10px] text-[#9AA8BC]">9:41</span>
                          <span className="w-10 h-1.5 rounded-full bg-white/15" aria-hidden="true" />
                          <span className="font-mono text-[10px] text-[#10B981]">5G</span>
                        </div>
                        <div className="rounded-xl bg-[#070B12] border border-white/10 p-2.5 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-xs font-bold text-[#F3F6FA]">
                              {activeSpec.mobileTitle}
                            </span>
                            <DeviceMobile size={14} className="text-[#22D3EE] shrink-0" aria-hidden="true" />
                          </div>
                          <p className="text-[11px] text-[#B6C2D2] leading-snug">
                            {activeSpec.mobileSubtitle}
                          </p>
                          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981]/15 border border-[#10B981]/30 px-2 py-0.5 font-mono text-[10px] text-[#6EE7B7]">
                            <CheckCircle size={11} weight="fill" aria-hidden="true" />
                            <span>{activeSpec.mobileStatus}</span>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}

                  {activeMode === 'mobile' && (
                    <motion.div
                      key="mobile"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch"
                    >
                      <div className="sm:col-span-6 rounded-2xl border-2 border-white/15 bg-[#070B12] p-3.5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between text-[10px] font-mono text-[#9AA8BC] pb-2.5 border-b border-white/10">
                            <span>9:41</span>
                            <span className="w-12 h-2 rounded-full bg-[#0E1522] border border-white/10" aria-hidden="true" />
                            <span className="text-[#10B981]">FLUTTER</span>
                          </div>

                          <div className="mt-3 space-y-2.5">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 px-2.5 py-0.5 font-mono text-[10px] text-[#6EE7B7]">
                              <LockKey size={11} weight="bold" aria-hidden="true" />
                              {activeSpec.mobileStatus}
                            </span>

                            <h2 className="font-display text-lg font-bold text-[#F3F6FA]">
                              {activeSpec.mobileTitle}
                            </h2>
                            <p className="text-xs text-[#B6C2D2] leading-relaxed">
                              {activeSpec.mobileSubtitle}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 space-y-2">
                          <div className="rounded-xl border border-white/10 bg-[#0E1522] p-2.5">
                            <div className="flex items-center justify-between text-[11px] font-mono">
                              <span className="text-[#9AA8BC]">Firebase Sync</span>
                              <span className="text-[#22D3EE]">
                                {isSimulating ? 'Syncing...' : '6 / 6 Synced'}
                              </span>
                            </div>
                            <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                              <motion.div
                                key={`wal-${simPulseCount}`}
                                initial={prefersReducedMotion ? false : { scaleX: 0.15 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
                                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#06B6D4] to-[#10B981]"
                              />
                            </div>
                          </div>

                          <div className="rounded-lg bg-[#22D3EE]/15 border border-[#22D3EE]/35 px-3 py-2 text-center font-mono text-[11px] font-semibold text-[#22D3EE]">
                            Android • iOS • Multi-Platform
                          </div>
                        </div>
                      </div>

                      <div className="sm:col-span-6 rounded-xl border border-white/10 bg-[#070B12] p-4 flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]">
                            Cross-Platform Parity
                          </p>
                          <h3 className="font-display text-base font-bold text-[#F3F6FA]">
                            {activeSpec.webTitle}
                          </h3>
                          <p className="font-mono text-[11px] text-[#9AA8BC] truncate">
                            {activeSpec.webEndpoint}
                          </p>
                        </div>

                        <div className="space-y-2">
                          {activeSpec.webMetrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0E1522] px-3 py-2"
                            >
                              <span className="font-mono text-[11px] text-[#9AA8BC]">
                                {metric.label}
                              </span>
                              <span className="font-display text-sm font-bold text-[#F3F6FA]">
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="rounded-lg border border-white/[0.08] bg-[#0B111C] p-2.5 font-mono text-[11px] text-[#B6C2D2]">
                          <span className="text-[#10B981]">{activeSpec.apiMethod}</span>{' '}
                          <span className="break-all">{activeSpec.apiPath}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeMode === 'api' && (
                    <motion.div
                      key="api"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-3"
                    >
                      <CodeHighlightBlock
                        filename={activeSpec.contractFilename}
                        language="Go"
                        code={activeSpec.contractSnippet}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-xl border border-white/10 bg-[#070B12] p-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase text-[#22D3EE]">
                              Backend Service
                            </span>
                            <Desktop size={14} className="text-[#22D3EE]" aria-hidden="true" />
                          </div>
                          <p className="mt-1 font-display text-sm font-bold text-[#F3F6FA]">
                            {activeSpec.webTitle}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#9AA8BC]">
                            {activeSpec.webMetrics[0]?.label}: {activeSpec.webMetrics[0]?.value}
                          </p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-[#070B12] p-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase text-[#10B981]">
                              Client Sync
                            </span>
                            <DeviceMobile size={14} className="text-[#10B981]" aria-hidden="true" />
                          </div>
                          <p className="mt-1 font-display text-sm font-bold text-[#F3F6FA]">
                            {activeSpec.mobileTitle}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#9AA8BC]">
                            {activeSpec.mobileStatus}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div
                ref={depthLayerRef}
                className="relative z-10 mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#9AA8BC]"
              >
                <span className="inline-flex items-center gap-1.5 text-[#E2E8F0] min-w-0 truncate">
                  <Lightning size={13} weight="fill" className="text-[#22D3EE] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {activeSpec.apiMethod} {activeSpec.apiPath}
                  </span>
                </span>
                <span aria-live="polite" className="text-[#6EE7B7] shrink-0">
                  {isSimulating ? 'Preview Pulse OK' : 'Typed End-to-End'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
