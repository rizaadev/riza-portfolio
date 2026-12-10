import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Desktop,
  DeviceMobile,
  GitBranch,
  GithubLogo,
  LockSimple,
  Pulse,
  WifiHigh,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { CASE_STUDIES } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { CaseStudy, ProjectCategory, ViewportMode } from '../types/portfolio';
import { FeaturedShowcaseFrame } from './FeaturedShowcaseFrame';
import { KineticMetric } from './KineticMetric';
import { SpotlightCard } from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsShowcaseSectionProps {
  onOpenProject: (projectId: string) => void;
}

const CATEGORY_TABS: readonly { id: ProjectCategory; label: string; labelId: string }[] = [
  { id: 'all', label: 'All', labelId: 'Semua' },
  { id: 'web', label: 'Full-Stack Web', labelId: 'Web Full-Stack' },
  { id: 'mobile', label: 'Mobile Apps', labelId: 'Aplikasi Mobile' },
  { id: 'systems', label: 'Systems & UI', labelId: 'Sistem & UI' },
] as const;

function buildInitialViewportModes(): Record<string, ViewportMode> {
  const initial: Record<string, ViewportMode> = {};
  for (const study of CASE_STUDIES) {
    initial[study.id] = study.category === 'mobile' ? 'mobile' : 'web';
  }
  return initial;
}

function DeviceMockupStage({
  study,
  mode,
  featured = false,
}: {
  study: CaseStudy;
  mode: ViewportMode;
  featured?: boolean;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [highlightedModIdx, setHighlightedModIdx] = useState<number>(0);
  const { mockup } = study;

  return (
    <div
      className={`relative rounded-2xl border border-white/[0.09] bg-[#070B12]/90 p-3.5 sm:p-4 overflow-hidden ${
        featured ? 'min-h-[340px] sm:min-h-[370px]' : 'min-h-[295px]'
      }`}
      style={{
        backgroundImage: `radial-gradient(circle at 85% 15%, ${study.surfaceTint}, transparent 58%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(243,246,250,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,246,250,0.03) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <AnimatePresence mode="wait" initial={false}>
        {mode === 'web' ? (
          <motion.div
            key={`${study.id}-web`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full flex-col rounded-xl border border-white/[0.12] bg-[#0B121F] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0E1626] px-3 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B4A]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/70" />
              </div>

              <div className="flex min-w-0 flex-1 items-center justify-center">
                <div className="flex max-w-full items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#070B12]/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300 truncate">
                  <LockSimple size={11} className="shrink-0 text-emerald-400" weight="bold" />
                  <span className="truncate">{mockup.domain}</span>
                </div>
              </div>

              <span
                className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium"
                style={{
                  borderColor: `${mockup.accentColor}45`,
                  backgroundColor: `${mockup.accentColor}14`,
                  color: mockup.accentColor,
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: mockup.accentColor }} />
                {mockup.statusLabel}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    Desktop Web Runtime
                  </p>
                  <p className="font-display text-sm sm:text-base font-semibold text-alabaster">
                    {mockup.appName}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-slate-300 sm:hidden">
                  <Pulse size={11} style={{ color: mockup.accentColor }} weight="bold" />
                  {mockup.statusLabel}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {mockup.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-lg border border-white/[0.07] bg-[#070B12]/75 px-2.5 py-2 transition-colors hover:border-white/[0.16]"
                  >
                    <p className="font-mono text-[10px] text-slate-400 truncate">{kpi.label}</p>
                    <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-alabaster">
                      {kpi.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] truncate" style={{ color: mockup.accentColor }}>
                      {kpi.delta}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                {mockup.modules.map((mod, idx) => {
                  const isModActive = idx === highlightedModIdx;
                  return (
                    <button
                      key={mod.title}
                      type="button"
                      onMouseEnter={() => setHighlightedModIdx(idx)}
                      onFocus={() => setHighlightedModIdx(idx)}
                      onClick={() => setHighlightedModIdx(idx)}
                      aria-pressed={isModActive}
                      className="cursor-pointer w-full flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left transition-all"
                      style={{
                        borderColor: isModActive ? `${mockup.accentColor}55` : 'rgba(255,255,255,0.06)',
                        backgroundColor: isModActive ? `${mockup.accentColor}0D` : 'rgba(255,255,255,0.025)',
                      }}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-slate-100">{mod.title}</p>
                        <p className="truncate font-mono text-[10px] text-slate-400">{mod.subtitle}</p>
                      </div>
                      <span
                        className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-medium"
                        style={{
                          backgroundColor: `${mockup.accentColor}1A`,
                          color: mockup.accentColor,
                        }}
                      >
                        {mod.state}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-white/[0.07] pt-2.5 font-mono text-[10px] text-slate-300">
                <div className="flex flex-wrap items-center gap-1.5">
                  {mockup.architectureFlow.map((node, index) => (
                    <span key={node} className="inline-flex items-center gap-1.5">
                      <span className="rounded border border-white/[0.09] bg-[#070B12] px-1.5 py-0.5 text-slate-200">
                        {node}
                      </span>
                      {index < mockup.architectureFlow.length - 1 && (
                        <ArrowRight size={10} style={{ color: mockup.accentColor }} aria-hidden="true" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`${study.id}-mobile`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full items-center justify-center gap-4"
          >
            <div className="w-full max-w-[272px] rounded-[26px] border-2 border-white/[0.16] bg-[#090F1A] p-2.5 shadow-2xl">
              <div className="flex items-center justify-between px-2 pb-2 pt-0.5 font-mono text-[10px] text-slate-300">
                <span>9:41</span>
                <span aria-hidden="true" className="h-3.5 w-16 rounded-full border border-white/[0.08] bg-[#04070C]" />
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <WifiHigh size={11} weight="bold" />
                  <span>5G</span>
                </span>
              </div>

              <div className="rounded-[18px] border border-white/[0.08] bg-[#0E1625] p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-400">
                      {mockup.appName}
                    </p>
                    <p className="truncate font-display text-sm font-bold text-alabaster">
                      {mockup.mobileScreenTitle}
                    </p>
                  </div>
                  <span
                    className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] font-medium"
                    style={{
                      backgroundColor: `${mockup.accentColor}1E`,
                      color: mockup.accentColor,
                    }}
                  >
                    {mockup.kpis[0]?.value}
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {mockup.kpis.slice(0, 2).map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-lg border border-white/[0.07] bg-[#070B12]/80 px-2 py-1.5"
                    >
                      <p className="font-mono text-[9px] text-slate-400 truncate">{kpi.label}</p>
                      <p className="font-display text-xs font-bold text-alabaster">{kpi.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-2.5 space-y-1.5">
                  {mockup.modules.slice(0, 2).map((mod) => (
                    <div
                      key={mod.title}
                      className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2 py-1.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium text-slate-100">{mod.title}</p>
                        <p className="truncate font-mono text-[9px] text-slate-400">{mod.subtitle}</p>
                      </div>
                      <span
                        className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px]"
                        style={{
                          backgroundColor: `${mockup.accentColor}1A`,
                          color: mockup.accentColor,
                        }}
                      >
                        {mod.state}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-3 flex items-center justify-between rounded-xl px-3 py-2 text-[11px] font-semibold text-[#070B12]"
                  style={{ backgroundColor: mockup.accentColor }}
                >
                  <span className="truncate">{mockup.mobileActionLabel}</span>
                  <ArrowRight size={13} weight="bold" className="shrink-0" />
                </div>
              </div>
            </div>

            {featured && (
              <div className="hidden xl:flex flex-col gap-2.5 w-48 shrink-0">
                <div className="rounded-xl border border-white/[0.08] bg-[#0B121F] p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    <Cpu size={13} style={{ color: mockup.accentColor }} />
                    <span>Architecture Flow</span>
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    {mockup.architectureFlow.map((step, i) => (
                      <div
                        key={step}
                        className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-[#070B12] px-2 py-1.5 font-mono text-[10px] text-slate-200"
                      >
                        <span style={{ color: mockup.accentColor }}>0{i + 1}</span>
                        <span className="truncate">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#0B121F] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Runtime Status
                  </p>
                  <p className="mt-1 text-xs font-medium text-alabaster">{mockup.statusLabel}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                    {study.platformTags.slice(0, 2).join(' • ')}
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ViewportSwitcher({
  studyId,
  studyTitle,
  mode,
  onChange,
  prefersReducedMotion,
}: {
  studyId: string;
  studyTitle: string;
  mode: ViewportMode;
  onChange: (nextMode: ViewportMode) => void;
  prefersReducedMotion: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={`Viewport preview mode for ${studyTitle}`}
      className="inline-flex items-center rounded-lg border border-white/[0.1] bg-[#070B12] p-0.5"
    >
      {(['web', 'mobile'] as const).map((option) => {
        const isSelected = mode === option;
        const Icon = option === 'web' ? Desktop : DeviceMobile;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option)}
            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              isSelected ? 'text-cyan-200' : 'text-slate-400 hover:text-alabaster'
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId={`viewport-pill-${studyId}`}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 450, damping: 34 }
                }
                className="absolute inset-0 rounded-md bg-cyan-400/18 border border-cyan-400/40"
                aria-hidden="true"
              />
            )}
            <Icon size={13} weight="bold" className="relative z-10" aria-hidden="true" />
            <span className="relative z-10">{option === 'web' ? 'Web' : 'Mobile'}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ProjectsShowcaseSection({ onOpenProject }: ProjectsShowcaseSectionProps) {
  const { pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [viewportModes, setViewportModes] = useState<Record<string, ViewportMode>>(
    buildInitialViewportModes,
  );

  const filteredStudies = useMemo(() => {
    if (activeCategory === 'all') return CASE_STUDIES;
    return CASE_STUDIES.filter((study) => study.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      all: CASE_STUDIES.length,
      web: 0,
      mobile: 0,
      systems: 0,
    };
    for (const study of CASE_STUDIES) {
      counts[study.category] += 1;
    }
    return counts;
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-projects-reveal]', {
          y: 26,
          opacity: 0,
          duration: 0.68,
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

  useEffect(() => {
    if (prefersReducedMotion) return;
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [activeCategory, prefersReducedMotion]);

  const handleViewportChange = (projectId: string, nextMode: ViewportMode) => {
    setViewportModes((prev) => ({
      ...prev,
      [projectId]: nextMode,
    }));
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + CATEGORY_TABS.length) % CATEGORY_TABS.length;
    setActiveCategory(CATEGORY_TABS[nextIndex].id);
  };

  const featuredStudy = filteredStudies[0];
  const secondaryStudies = filteredStudies.slice(1);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="surface-grain scroll-mt-20 relative overflow-x-clip bg-midnight text-alabaster py-24 sm:py-32 border-t border-white/[0.06] arch-grid-dark"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/[0.09] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 h-80 w-80 rounded-full bg-emerald-500/[0.06] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Tabs */}
        <div
          data-projects-reveal
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-1 font-mono text-xs tracking-wider text-cyan-300">
              <GitBranch size={14} weight="bold" aria-hidden="true" />
              <span>
                {pick('04 // FLAGSHIP DEVICE LAB & CASE STUDIES', '04 // LABORATORIUM PERANGKAT & STUDI KASUS')}
              </span>
            </div>

            <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-alabaster leading-[1.08]">
              {pick('Real systems built across ', 'Sistem nyata lintas ')}
              <span className="font-serif-editorial italic font-normal text-cyan-300">
                {pick('web, mobile & backend', 'web, mobile & backend')}
              </span>
              .
            </h2>

            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {pick(
                'Inspect live Web/Mobile frames, engineering trade-offs, Before vs. After benchmarks, typed contracts, and real GitHub source repositories.',
                'Inspeksi pratinjau Web/Mobile, trade-off arsitektur, perbandingan Sebelum vs. Sesudah, kontrak kode, serta repositori GitHub asli.',
              )}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies by engineering category"
            className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-1 rounded-xl border border-white/[0.09] bg-slate-deep/90 p-1.5"
          >
            {CATEGORY_TABS.map((tab, index) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative inline-flex shrink-0 whitespace-nowrap cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'text-[#070B12] font-semibold'
                      : 'text-slate-300 hover:text-alabaster'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-category-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-lg bg-cyan-400 shadow-[0_4px_18px_rgba(34,211,238,0.3)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{pick(tab.label, tab.labelId)}</span>
                  <span
                    className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? 'bg-[#070B12]/15 text-[#070B12]'
                        : 'bg-white/[0.07] text-slate-400'
                    }`}
                  >
                    {categoryCounts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* NestJS-inspired Metallic Spotlight Stage + 3-Tab Auto-Progress Strip */}
        <FeaturedShowcaseFrame onOpenProject={onOpenProject} />

        {/* Featured Flagship Case Study Card */}
        {featuredStudy && (
          <motion.div
            key={`featured-${featuredStudy.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 sm:mt-12"
          >
            <SpotlightCard
              as="article"
              variant="dark"
              accentColor={featuredStudy.accent}
              className="rounded-3xl p-5 sm:p-7 lg:p-8 transition-colors hover:border-white/[0.16]"
            >
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 font-mono text-xs">
                        <span style={{ color: featuredStudy.accent }} className="font-semibold">
                          {featuredStudy.code}
                        </span>
                        <span className="text-slate-600" aria-hidden="true">
                          /
                        </span>
                        <span className="text-slate-400">{featuredStudy.year}</span>
                        <span className="rounded-md border border-white/[0.09] bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-200">
                          {pick(featuredStudy.categoryLabel, featuredStudy.categoryLabelId)}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-alabaster">
                      {featuredStudy.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-medium text-cyan-300/90">
                      {pick(featuredStudy.subtitle, featuredStudy.subtitleId)}
                    </p>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                      {pick(featuredStudy.summary, featuredStudy.summaryId)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#070B12]/80 px-4 py-3.5">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {pick('Architecture Focus', 'Fokus Arsitektur')}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-200">
                        {pick(featuredStudy.heroMetricLabel, featuredStudy.heroMetricLabelId)}
                      </p>
                    </div>
                    <p
                      className="font-display text-xl sm:text-2xl font-bold tracking-tight shrink-0"
                      style={{ color: featuredStudy.accent }}
                    >
                      <KineticMetric value={featuredStudy.heroMetric} />
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {featuredStudy.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <ViewportSwitcher
                      studyId={featuredStudy.id}
                      studyTitle={featuredStudy.title}
                      mode={viewportModes[featuredStudy.id] ?? 'web'}
                      onChange={(nextMode) => handleViewportChange(featuredStudy.id, nextMode)}
                      prefersReducedMotion={prefersReducedMotion}
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      {featuredStudy.liveUrl && (
                        <a
                          href={featuredStudy.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${featuredStudy.title} live demo`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-300 hover:text-emerald-200"
                        >
                          <span>{pick('Live Demo', 'Demo Live')}</span>
                          <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                        </a>
                      )}

                      <a
                        href={featuredStudy.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${featuredStudy.title} on GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                      >
                        <GithubLogo size={15} weight="bold" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onOpenProject(featuredStudy.id)}
                        className="btn-sheen group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-alabaster px-4 py-2.5 text-sm font-semibold text-midnight transition-all hover:-translate-y-0.5 hover:bg-cyan-300"
                      >
                        <span>{pick('Inspect Trade-offs', 'Inspeksi Detail')}</span>
                        <ArrowUpRight
                          size={16}
                          weight="bold"
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <DeviceMockupStage
                    study={featuredStudy}
                    mode={viewportModes[featuredStudy.id] ?? 'web'}
                    featured
                  />
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Secondary Case Study Grid */}
        {secondaryStudies.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {secondaryStudies.map((study, idx) => {
              const mode = viewportModes[study.id] ?? 'web';
              return (
                <motion.div
                  key={study.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                    delay: prefersReducedMotion ? 0 : idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <SpotlightCard
                    as="article"
                    variant="dark"
                    accentColor={study.accent}
                    className="h-full rounded-3xl p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="flex h-full flex-col justify-between gap-5">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-mono text-xs">
                            <span style={{ color: study.accent }} className="font-semibold">
                              {study.code}
                            </span>
                            <span className="text-slate-600" aria-hidden="true">
                              /
                            </span>
                            <span className="text-slate-400">{study.year}</span>
                            <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-200">
                              {pick(study.categoryLabel, study.categoryLabelId)}
                            </span>
                          </div>

                          <ViewportSwitcher
                            studyId={study.id}
                            studyTitle={study.title}
                            mode={mode}
                            onChange={(nextMode) => handleViewportChange(study.id, nextMode)}
                            prefersReducedMotion={prefersReducedMotion}
                          />
                        </div>

                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-alabaster">
                              {study.title}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-slate-300">
                              {pick(study.subtitle, study.subtitleId)}
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            <p
                              className="font-display text-lg sm:text-xl font-bold tracking-tight"
                              style={{ color: study.accent }}
                            >
                              {study.heroMetric}
                            </p>
                            <p className="font-mono text-[10px] text-slate-400 max-w-[130px] leading-tight">
                              {pick(study.heroMetricLabel, study.heroMetricLabelId)}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm leading-relaxed text-slate-300">
                          {pick(study.summary, study.summaryId)}
                        </p>
                      </div>

                      <DeviceMockupStage study={study} mode={mode} />

                      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-wrap gap-1.5">
                          {study.stack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {study.liveUrl && (
                            <a
                              href={study.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${study.title} live demo`}
                              className="inline-flex items-center gap-1 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-300 hover:text-emerald-200"
                            >
                              <span>Live</span>
                              <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                            </a>
                          )}

                          <a
                            href={study.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${study.title} source on GitHub`}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.03] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                          >
                            <GithubLogo size={14} weight="bold" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => onOpenProject(study.id)}
                            className="group inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/[0.14] bg-white/[0.05] px-3.5 py-2 text-xs sm:text-sm font-semibold text-alabaster transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/15 hover:text-cyan-200"
                          >
                            <span>{pick('Inspect', 'Inspeksi')}</span>
                            <ArrowUpRight
                              size={15}
                              weight="bold"
                              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
