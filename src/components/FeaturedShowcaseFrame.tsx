import { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle,
  CloudCheck,
  DeviceMobile,
  GlobeHemisphereWest,
  Lightning,
  LockSimple,
  Pause,
  Play,
  TerminalWindow,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { FEATURED_SPOTLIGHTS, type FeaturedSpotlightItem } from '../data/featuredSpotlights';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const AUTO_ADVANCE_MS = 5500;

interface FeaturedShowcaseFrameProps {
  onOpenProject: (projectId: string) => void;
}

function SpotlightPreviewWindow({ item }: { item: FeaturedSpotlightItem }) {
  if (item.previewKind === 'saas') {
    return (
      <div className="rounded-2xl border border-white/15 bg-[#070B12]/95 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.85)] overflow-hidden">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0B111E] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/70" />
          </div>
          <div className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300 truncate">
            <LockSimple size={10} weight="bold" className="text-emerald-400 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.endpoint}</span>
          </div>
          <span className="font-mono text-[10px] text-cyan-300 shrink-0">TLS 1.3</span>
        </div>

        {/* SaaS Interior */}
        <div className="p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">
                TENANT ORCHESTRATOR
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                Multi-School Enrollment Mesh
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              ONLINE
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { role: 'Superadmin', path: '/platform', status: 'Isolated' },
              { role: 'Committee', path: '/admin', status: 'RBAC' },
              { role: 'Parent App', path: '/app', status: 'WA OTP' },
            ].map((node) => (
              <div
                key={node.role}
                className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5"
              >
                <p className="font-mono text-[9px] text-cyan-300">{node.path}</p>
                <p className="mt-1 text-xs font-semibold text-white">{node.role}</p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-400">{node.status}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <CloudCheck size={16} weight="duotone" className="text-cyan-300 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] text-slate-200 truncate">
                Caddy TLS → Go chi + pgx → PostgreSQL &amp; MinIO
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-cyan-300 shrink-0">
              22ms
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (item.previewKind === 'mobile') {
    return (
      <div className="rounded-2xl border border-white/15 bg-[#070B12]/95 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.85)] overflow-hidden p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          {/* Phone Device Frame */}
          <div className="sm:col-span-6 rounded-[22px] border border-white/15 bg-[#0D1322] p-3 shadow-inner">
            <div className="flex items-center justify-between px-1 pb-2 border-b border-white/[0.07]">
              <span className="font-mono text-[9px] text-slate-400">09:41</span>
              <span className="h-1.5 w-10 rounded-full bg-white/15" aria-hidden="true" />
              <span className="font-mono text-[9px] text-emerald-300">60fps</span>
            </div>
            <div className="mt-2.5 space-y-2">
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.08] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-white">Sprint Architecture</span>
                  <CheckCircle size={12} weight="fill" className="text-emerald-400" aria-hidden="true" />
                </div>
                <p className="mt-1 text-[10px] text-slate-300 leading-snug">
                  Optimistic local write committed in 0.4ms.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-200">Flutter Impeller Notes</span>
                  <span className="font-mono text-[9px] text-slate-400">Pinned</span>
                </div>
                <p className="mt-1 text-[10px] text-slate-400">
                  Zero frame drops · Firebase delta queue
                </p>
              </div>
            </div>
          </div>

          {/* Sync Telemetry Rail */}
          <div className="sm:col-span-6 space-y-2.5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300">
              <DeviceMobile size={14} weight="bold" aria-hidden="true" />
              <span>FLUTTER + FIREBASE SYNC</span>
            </div>
            {[
              { label: 'Local Commit', val: '0.4ms', bar: 'w-[94%]' },
              { label: 'Frame Stability', val: '60 fps', bar: 'w-[98%]' },
              { label: 'Cloud Reconcile', val: 'Async', bar: 'w-[82%]' },
            ].map((row) => (
              <div key={row.label} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-slate-400">{row.label}</span>
                  <span className="font-semibold text-emerald-300">{row.val}</span>
                </div>
                <div className="mt-1.5 h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
                  <div className={`h-full rounded-full bg-emerald-400 ${row.bar}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/15 bg-[#070B12]/95 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.85)] overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0B111E] px-3.5 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[10px] text-sky-300">
          <TerminalWindow size={13} weight="bold" aria-hidden="true" />
          <span>GET /api/v1/feed?topic=tech-finance</span>
        </div>
        <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
          200 OK
        </span>
      </div>
      <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
        <div className="sm:col-span-7 space-y-2">
          {[
            { tag: 'MARKETS', title: 'Edge compute spending accelerates across Q4 cloud workloads', time: '2m ago' },
            { tag: 'SYSTEMS', title: 'TypeScript 5.8 strict schema pipelines cut API payload regressions', time: '11m ago' },
          ].map((article) => (
            <div key={article.tag} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="text-sky-300">{article.tag}</span>
                <span className="text-slate-500">{article.time}</span>
              </div>
              <p className="mt-1 text-xs font-medium text-white leading-snug">{article.title}</p>
            </div>
          ))}
        </div>
        <div className="sm:col-span-5 rounded-xl border border-sky-400/20 bg-[#0A101C] p-3 font-mono text-[10px] leading-relaxed text-slate-300 flex flex-col justify-between">
          <div>
            <p className="text-sky-300">{'interface FeedItem {'}</p>
            <p className="pl-2 text-slate-300">slug: string;</p>
            <p className="pl-2 text-slate-300">sector: &apos;tech&apos; | &apos;fin&apos;;</p>
            <p className="pl-2 text-slate-300">verified: boolean;</p>
            <p className="text-sky-300">{'}'}</p>
          </div>
          <div className="mt-2 pt-2 border-t border-white/[0.07] flex items-center justify-between text-[9px] text-slate-400">
            <span>Null crashes</span>
            <span className="text-emerald-300 font-semibold">0</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturedShowcaseFrame({ onOpenProject }: FeaturedShowcaseFrameProps) {
  const { pick } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [manualPause, setManualPause] = useState(false);

  const effectivelyPaused = prefersReducedMotion || isPaused || manualPause;
  const activeItem = FEATURED_SPOTLIGHTS[activeIndex] ?? FEATURED_SPOTLIGHTS[0];

  useEffect(() => {
    if (effectivelyPaused) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURED_SPOTLIGHTS.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, effectivelyPaused]);

  const handleTabKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      const total = FEATURED_SPOTLIGHTS.length;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex((index + 1) % total);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex((index - 1 + total) % total);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setActiveIndex(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setActiveIndex(total - 1);
      }
    },
    [],
  );

  return (
    <div
      data-featured-showcase
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      className="mt-10 sm:mt-12 rounded-[28px] border border-white/[0.12] bg-[#0B101B] shadow-[0_32px_90px_-32px_rgba(0,0,0,0.88)] overflow-hidden"
    >
      {/* Upper Metallic Spotlight Stage */}
      <div
        role="tabpanel"
        id={`spotlight-panel-${activeItem.id}`}
        aria-labelledby={`spotlight-tab-${activeItem.id}`}
        className="editorial-metallic-stage editorial-grain-live px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-11"
      >
        <div className="relative z-10">
          {/* Stage Top Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/[0.12]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#070B12]/70 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-cyan-300">
                <Lightning size={12} weight="fill" aria-hidden="true" />
                <span>
                  {pick('SPOTLIGHT', 'SOROTAN')} // {activeItem.indexLabel}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#070B12]/55 px-3 py-1 font-mono text-[11px] text-slate-200">
                <GlobeHemisphereWest size={12} weight="bold" className="text-cyan-300" aria-hidden="true" />
                <span>{activeItem.badgeText}</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setManualPause((prev) => !prev)}
                  aria-pressed={manualPause}
                  aria-label={
                    manualPause
                      ? pick('Resume spotlight auto-cycle', 'Lanjutkan rotasi sorotan otomatis')
                      : pick('Pause spotlight auto-cycle', 'Jeda rotasi sorotan otomatis')
                  }
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#070B12]/65 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
                >
                  {manualPause ? <Play size={14} weight="fill" /> : <Pause size={14} weight="fill" />}
                </button>
              )}

              <button
                type="button"
                onClick={() => onOpenProject(activeItem.studyId)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[14px] bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#070B12] shadow-[0_10px_28px_rgba(34,211,238,0.22)] transition-all hover:bg-[#ECFEFF] hover:translate-y-[-1px]"
              >
                <span>{pick('Open Full Case Study', 'Buka Studi Kasus')}</span>
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Stage Split Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center"
            >
              {/* Left Editorial Pitch */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    {pick(activeItem.eyebrow, activeItem.eyebrowId)}
                  </p>
                  <h3 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.06]">
                    {pick(activeItem.headline, activeItem.headlineId)}
                  </h3>
                  <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
                    {pick(activeItem.description, activeItem.descriptionId)}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                  {activeItem.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/12 bg-[#070B12]/70 px-3.5 py-2.5 backdrop-blur-sm flex items-center justify-between sm:block"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {metric.label}
                      </p>
                      <p className="sm:mt-1 font-display text-xs sm:text-sm font-bold text-white">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Live Preview Window */}
              <div className="lg:col-span-7">
                <SpotlightPreviewWindow item={activeItem} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Lower 3-Column 1px Hairline Auto-Progress Tab Bar */}
      <div
        role="tablist"
        aria-label={pick('Flagship engineering spotlights', 'Sorotan rekayasa unggulan')}
        className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08] border-t border-white/[0.1] bg-[#0B101B]"
      >
        {FEATURED_SPOTLIGHTS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              id={`spotlight-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`spotlight-panel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`group relative flex cursor-pointer flex-col items-start text-left px-5 py-4 sm:px-6 sm:py-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 ${
                isActive
                  ? 'bg-[#101727] text-white'
                  : 'bg-[#0B101B] text-slate-400 hover:bg-[#0E1422] hover:text-slate-200'
              }`}
            >
              {/* Top 2px Progress Hairline Track */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-white/[0.06] overflow-hidden"
              >
                {isActive && (
                  <span
                    key={`progress-${activeIndex}-${manualPause ? 'p' : 'r'}`}
                    style={{ backgroundColor: item.accent }}
                    className={`block h-full origin-left ${
                      prefersReducedMotion
                        ? 'w-full'
                        : `editorial-progress-fill ${effectivelyPaused ? 'editorial-progress-paused' : ''}`
                    }`}
                  />
                )}
              </span>

              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-semibold tracking-[0.14em] ${
                    isActive ? 'text-cyan-300' : 'text-slate-500 group-hover:text-slate-300'
                  }`}
                >
                  {item.indexLabel} //
                </span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {isActive ? pick('ACTIVE', 'AKTIF') : pick('VIEW', 'LIHAT')}
                </span>
              </div>

              <span className="mt-1.5 font-display text-sm sm:text-[15px] font-semibold tracking-tight text-current">
                {pick(item.tabTitle, item.tabTitleId)}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-slate-400 line-clamp-2">
                {pick(item.tabCaption, item.tabCaptionId)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
