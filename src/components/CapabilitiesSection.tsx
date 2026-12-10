import { lazy, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  CheckCircle,
  DeviceMobile,
  Gauge,
  Globe,
  ShieldCheck,
  SquaresFour,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { CAPABILITIES } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { CapabilityPillar } from '../types/portfolio';
import { LazyFigureSlot } from './iso/react/LazyFigureSlot';
import { SpotlightCard } from './SpotlightCard';

const ViewportCaliperFigure = lazy(() =>
  import('./figures/viewport-caliper/figure').then((m) => ({ default: m.ViewportCaliperFigure })),
);

gsap.registerPlugin(ScrollTrigger);

interface CapabilitiesSectionProps {
  onStartProject: () => void;
}

function getPillarIcon(id: CapabilityPillar['id']) {
  switch (id) {
    case 'web':
      return Globe;
    case 'mobile':
      return DeviceMobile;
    case 'systems':
      return SquaresFour;
  }
}

export function CapabilitiesSection({ onStartProject }: CapabilitiesSectionProps) {
  const { pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState<CapabilityPillar['id']>(CAPABILITIES[0].id);

  const activePillar = useMemo(
    () => CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0],
    [activeId]
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-cap-rule]', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('[data-cap-reveal]', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 80%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const isNext = event.key === 'ArrowDown' || event.key === 'ArrowRight';
    const isPrev = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
    if (!isNext && !isPrev) return;

    event.preventDefault();
    const delta = isNext ? 1 : -1;
    const nextIndex = (index + delta + CAPABILITIES.length) % CAPABILITIES.length;
    setActiveId(CAPABILITIES[nextIndex].id);
  };

  const ActiveIcon = getPillarIcon(activePillar.id);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="scroll-mt-20 relative z-20 -mt-6 rounded-t-[2rem] md:rounded-t-[3.25rem] overflow-x-clip bg-alabaster text-midnight py-24 sm:py-32 shadow-[0_-24px_60px_rgba(7,11,18,0.45)] arch-grid-light"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          data-cap-reveal
          className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white px-3 py-1 font-mono text-xs font-medium tracking-wider text-slate-800 shadow-xs">
              <Gauge size={14} weight="bold" className="text-cyan-700" aria-hidden="true" />
              <span>{pick('05 // ENGINEERING CAPABILITIES MATRIX', '05 // MATRIKS KAPABILITAS REKAYASA')}</span>
            </div>

            <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-midnight leading-[1.08]">
              {pick('End-to-end delivery from ', 'Eksekusi menyeluruh dari ')}
              <span className="font-serif-editorial italic font-normal text-cyan-800">
                {pick('schema to screen', 'skema hingga layar')}
              </span>
              .
            </h2>
          </div>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-700">
            {pick(
              'Select a core engineering discipline to inspect deliverables, quality gates, and production benchmarks across web, mobile, and UI architecture.',
              'Pilih disiplin rekayasa inti untuk melihat deliverable, standar kualitas, dan target performa di web, mobile, serta sistem UI.',
            )}
          </p>
        </div>

        {/* Drawn Editorial Rule */}
        <div data-cap-rule className="h-px w-full bg-slate-900/12" aria-hidden="true" />

        {/* Interactive Capabilities Matrix */}
        <div
          data-cap-reveal
          className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Left Rail: Capability Pillar Tabs */}
          <div
            role="tablist"
            aria-label="Engineering capability pillars"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {CAPABILITIES.map((pillar, index) => {
              const isSelected = pillar.id === activePillar.id;
              const Icon = getPillarIcon(pillar.id);

              return (
                <button
                  key={pillar.id}
                  id={`cap-tab-${pillar.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`cap-panel-${pillar.id}`}
                  onClick={() => setActiveId(pillar.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`group relative flex w-full cursor-pointer flex-col justify-between gap-3 rounded-2xl border p-5 text-left transition-all overflow-hidden ${
                    isSelected
                      ? 'border-midnight text-alabaster shadow-[0_22px_48px_-20px_rgba(7,11,18,0.5)]'
                      : 'border-slate-900/12 bg-white text-midnight hover:border-slate-900/35 hover:-translate-y-0.5 hover:shadow-sm'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="capability-active-card"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 bg-midnight"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          isSelected
                            ? 'border-white/15 bg-white/[0.08] text-cyan-300'
                            : 'border-slate-900/10 bg-alabaster text-midnight'
                        }`}
                      >
                        <Icon size={20} weight="duotone" aria-hidden="true" />
                      </span>
                      <div>
                        <span
                          className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                            isSelected ? 'text-cyan-300' : 'text-slate-600'
                          }`}
                        >
                          Track {pillar.index}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight">
                          {pick(pillar.title, pillar.titleId)}
                        </h3>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: pillar.accent }}
                    />
                  </div>

                  <p
                    className={`relative z-10 text-sm leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {pick(pillar.tagline, pillar.taglineId)}
                  </p>

                  <div
                    className={`relative z-10 flex items-center justify-between gap-2 border-t pt-3 font-mono text-[11px] ${
                      isSelected
                        ? 'border-white/10 text-slate-300'
                        : 'border-slate-900/[0.08] text-slate-600'
                    }`}
                  >
                    <span className="truncate">{pillar.targetMetric}</span>
                    <ArrowRight
                      size={14}
                      weight="bold"
                      aria-hidden="true"
                      className={`shrink-0 transition-transform ${
                        isSelected
                          ? 'translate-x-0.5 text-cyan-300'
                          : 'text-slate-500 group-hover:translate-x-0.5'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Panel: Interactive Anatomy Viewport Caliper + Selected Capability Matrix Detail */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <LazyFigureSlot theme="light" minHeightClass="min-h-[340px] sm:min-h-[380px]">
              <ViewportCaliperFigure activePillar={activeId} onSelectPillar={setActiveId} />
            </LazyFigureSlot>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePillar.id}
                id={`cap-panel-${activePillar.id}`}
                role="tabpanel"
                aria-labelledby={`cap-tab-${activePillar.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex w-full"
              >
                <SpotlightCard
                  variant="light"
                  accentColor={activePillar.accent}
                  className="flex w-full rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="space-y-6">
                      {/* Top Spec Header */}
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-900/10 pb-5">
                        <div className="flex items-start gap-3.5">
                          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-midnight text-cyan-300 shadow-sm">
                            <ActiveIcon size={24} weight="duotone" aria-hidden="true" />
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-alabaster">
                                PILLAR {activePillar.index}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-700">
                                <span
                                  aria-hidden="true"
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: activePillar.accent }}
                                />
                                {activePillar.targetMetric}
                              </span>
                            </div>
                            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-midnight">
                              {pick(activePillar.title, activePillar.titleId)}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <p className="text-base leading-relaxed text-slate-700">
                        {pick(activePillar.description, activePillar.descriptionId)}
                      </p>

                      {/* Deliverables & Engineering Standards */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                        <div className="sm:col-span-7 rounded-2xl border border-slate-900/10 bg-alabaster/75 p-5">
                          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
                            {pick('Concrete Deliverables', 'Deliverable Utama')}
                          </p>
                          <ul className="mt-3.5 space-y-3">
                            {pick(activePillar.deliverables, activePillar.deliverablesId).map((item, idx) => (
                              <motion.li
                                key={item}
                                initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.22,
                                  delay: prefersReducedMotion ? 0 : idx * 0.04,
                                }}
                                className="flex items-start gap-2.5 text-sm text-slate-800"
                              >
                                <CheckCircle
                                  size={18}
                                  weight="fill"
                                  className="mt-0.5 shrink-0 text-emerald-700"
                                  aria-hidden="true"
                                />
                                <span className="leading-snug">{item}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        <div className="sm:col-span-5 flex flex-col justify-between gap-4 rounded-2xl border border-slate-900/10 bg-midnight p-5 text-alabaster">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
                              <ShieldCheck size={15} weight="bold" aria-hidden="true" />
                              <span>{pick('Quality Standards', 'Standar Kualitas')}</span>
                            </div>
                            <div className="mt-3.5 flex flex-wrap gap-2">
                              {activePillar.standards.map((std) => (
                                <span
                                  key={std}
                                  className="rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 font-mono text-xs text-slate-100"
                                >
                                  {std}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="border-t border-white/10 pt-3.5">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                              {pick('Target Benchmark', 'Target Tolok Ukur')}
                            </p>
                            <p className="mt-1 font-mono text-xs font-medium text-emerald-300">
                              {activePillar.targetMetric}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom CTA Strip */}
                    <div className="flex flex-col gap-4 border-t border-slate-900/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm text-slate-700">
                        {pick(
                          `Need ${activePillar.title.toLowerCase()} for an upcoming product or refactor?`,
                          `Butuh ${activePillar.titleId.toLowerCase()} untuk produk baru atau pengembangan lanjutan?`,
                        )}
                      </p>

                      <button
                        type="button"
                        onClick={onStartProject}
                        className="btn-sheen group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-midnight px-5 py-3 text-sm font-semibold text-alabaster transition-all hover:-translate-y-0.5 hover:bg-cyan-950"
                      >
                        <span>{pick('Scope a Project Brief', 'Susun Project Brief')}</span>
                        <ArrowRight
                          size={16}
                          weight="bold"
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Cross-Platform Comparison Strip */}
        <div
          data-cap-reveal
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {CAPABILITIES.map((pillar) => {
            const isSelected = pillar.id === activePillar.id;
            return (
              <div
                key={`${pillar.id}-summary`}
                className={`rounded-2xl border px-4 py-3.5 transition-all ${
                  isSelected
                    ? 'border-cyan-700/40 bg-white shadow-sm'
                    : 'border-slate-900/10 bg-white/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-slate-600">
                    {pillar.index} // {pillar.id.toUpperCase()}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: pillar.accent }}
                  />
                </div>
                <p className="mt-1 text-sm font-semibold text-midnight">
                  {pick(pillar.title, pillar.titleId)}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-600">
                  {pillar.standards.slice(0, 2).join(' • ')}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
