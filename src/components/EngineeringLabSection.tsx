import { lazy, useEffect, useRef, useState } from 'react';
import {
  CloudCheck,
  CloudSlash,
  Code,
  Desktop,
  DeviceMobile,
  Flask,
  Play,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import type { CodingPhaseId } from './figures/coding-bench/model';
import type { DesktopLoadId } from './figures/desktop-profiler/model';
import { LazyFigureSlot } from './iso/react/LazyFigureSlot';

const CodingBenchFigure = lazy(() =>
  import('./figures/coding-bench/figure').then((m) => ({ default: m.CodingBenchFigure })),
);
const MobileRigFigure = lazy(() =>
  import('./figures/mobile-rig/figure').then((m) => ({ default: m.MobileRigFigure })),
);
const DesktopProfilerFigure = lazy(() =>
  import('./figures/desktop-profiler/figure').then((m) => ({ default: m.DesktopProfilerFigure })),
);

const CODING_PHASES: readonly { id: CodingPhaseId; code: string; en: string; idLabel: string }[] = [
  { id: 'edit', code: '01', en: 'Author & Types', idLabel: 'Kode & Tipe' },
  { id: 'verify', code: '02', en: 'TSC & Vitest', idLabel: 'TSC & Vitest' },
  { id: 'bundle', code: '03', en: 'Tree-Shake', idLabel: 'Bundling' },
  { id: 'deploy', code: '04', en: 'Edge Live', idLabel: 'Rilis Edge' },
];

const DESKTOP_LOADS: readonly { id: DesktopLoadId; en: string; idLabel: string }[] = [
  { id: 'idle', en: 'Idle (4.9 ms)', idLabel: 'Idle (4,9 ms)' },
  { id: 'scroll', en: 'Scroll (9.3 ms)', idLabel: 'Scroll (9,3 ms)' },
  { id: 'stress', en: 'Peak Load (13.6 ms)', idLabel: 'Puncak (13,6 ms)' },
];

export function EngineeringLabSection() {
  const { pick } = useLanguage();
  const [codingPhase, setCodingPhase] = useState<CodingPhaseId>('verify');
  const [isCycling, setIsCycling] = useState(false);
  const [mobileOnline, setMobileOnline] = useState(true);
  const [desktopLoad, setDesktopLoad] = useState<DesktopLoadId>('scroll');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleRunBuildCycle = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setIsCycling(true);
    setCodingPhase('edit');

    timersRef.current.push(
      window.setTimeout(() => setCodingPhase('verify'), 950),
      window.setTimeout(() => setCodingPhase('bundle'), 1950),
      window.setTimeout(() => setCodingPhase('deploy'), 2950),
      window.setTimeout(() => setIsCycling(false), 3800),
    );
  };

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="surface-grain scroll-mt-20 relative bg-[#070B12] text-[#F3F6FA] arch-grid-dark border-t border-white/10 overflow-x-clip py-24 sm:py-32"
    >
      {/* Subtle atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-[#22D3EE]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#10B981]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#0E1522] px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-[#22D3EE]">
              <Flask size={14} weight="bold" aria-hidden="true" />
              <span>{pick('06 // INTERACTIVE ENGINEERING CRAFT LAB', '06 // LAB REKAYASA INTERAKTIF')}</span>
            </div>

            <h2
              id="lab-heading"
              className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F3F6FA] leading-[1.08]"
            >
              {pick('Inside the craft across ', 'Membedah proses dari ')}
              <span className="font-serif-editorial italic font-normal text-[#22D3EE]">
                {pick('code, mobile & desktop', 'kode, mobile & desktop')}
              </span>
              .
            </h2>
          </div>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#CBD5E1]">
            {pick(
              'Explore interactive isometric instruments illustrating how code compiles to the edge, how mobile layers survive offline networks, and how desktop interfaces hold 60fps.',
              'Jelajahi instrumen isometrik interaktif yang memperlihatkan alur proses coding hingga edge, ketangguhan lapisan mobile saat offline, serta disiplin performa 60fps di desktop.',
            )}
          </p>
        </div>

        {/* Full-Width Hero Lab Bench: Fig 04 Coding Workflow */}
        <div className="rounded-3xl border border-white/10 bg-[#0E1522]/75 p-5 sm:p-6 lg:p-7 space-y-5 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                <Code size={18} weight="duotone" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#F3F6FA]">
                  {pick('Coding & Compilation Workflow', 'Alur Proses Coding & Kompilasi')}
                </h3>
                <p className="font-mono text-[11px] text-[#94A3B8]">
                  {pick('TypeScript · Go · Vitest · Vite Edge Build', 'TypeScript · Go · Vitest · Build Edge Vite')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CODING_PHASES.map((item) => {
                const active = codingPhase === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCodingPhase(item.id)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                      active
                        ? 'border-[#22D3EE]/60 bg-[#22D3EE]/15 text-[#22D3EE] font-semibold'
                        : 'border-white/12 bg-[#070B12]/70 text-[#CBD5E1] hover:border-white/30'
                    }`}
                  >
                    {item.code} {pick(item.en, item.idLabel)}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleRunBuildCycle}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE] px-3 py-1.5 font-mono text-[11px] font-bold text-[#070B12] transition-opacity hover:opacity-90"
              >
                <Play size={11} weight="fill" aria-hidden="true" />
                <span>
                  {isCycling
                    ? pick('Running Cycle...', 'Menjalankan Siklus...')
                    : pick('Run Build Cycle', 'Simulasikan Build')}
                </span>
              </button>
            </div>
          </div>

          <LazyFigureSlot theme="dark" minHeightClass="min-h-[340px] sm:min-h-[420px]">
            <CodingBenchFigure
              activePhase={codingPhase}
              isCycling={isCycling}
              onSelectPhase={setCodingPhase}
            />
          </LazyFigureSlot>
        </div>

        {/* 2-Column Interactive Instruments: Fig 05 Mobile + Fig 06 Desktop */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Fig 05: Mobile Exploded Sync Rig */}
          <div className="rounded-3xl border border-white/10 bg-[#0E1522]/75 p-5 sm:p-6 space-y-4 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                  <DeviceMobile size={18} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#F3F6FA]">
                    {pick('Mobile Architecture Dissection', 'Bedah Arsitektur Mobile')}
                  </h3>
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    {pick('Flutter · React Native · Offline WAL', 'Flutter · React Native · WAL Offline')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMobileOnline((prev) => !prev)}
                aria-pressed={!mobileOnline}
                className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                  mobileOnline
                    ? 'border-[#10B981]/45 bg-[#10B981]/12 text-[#34D399]'
                    : 'border-[#FF6B4A]/50 bg-[#FF6B4A]/15 text-[#FDA4AF]'
                }`}
              >
                {mobileOnline ? (
                  <CloudCheck size={14} weight="bold" aria-hidden="true" />
                ) : (
                  <CloudSlash size={14} weight="bold" aria-hidden="true" />
                )}
                <span>
                  {mobileOnline
                    ? pick('Online Sync', 'Mode Online')
                    : pick('Offline WAL', 'Mode Offline')}
                </span>
              </button>
            </div>

            <LazyFigureSlot theme="dark" minHeightClass="min-h-[340px] sm:min-h-[410px]">
              <MobileRigFigure
                online={mobileOnline}
                onToggleOnline={() => setMobileOnline((prev) => !prev)}
              />
            </LazyFigureSlot>
          </div>

          {/* Fig 06: Desktop Workstation & Frame Profiler */}
          <div className="rounded-3xl border border-white/10 bg-[#0E1522]/75 p-5 sm:p-6 space-y-4 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                  <Desktop size={18} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#F3F6FA]">
                    {pick('Desktop Rendering & Frame Budget', 'Performa Desktop & Frame Budget')}
                  </h3>
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    {pick('60fps Compositor · Lazy Chunks · 0 CLS', 'Compositor 60fps · Lazy Chunk · 0 CLS')}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {DESKTOP_LOADS.map((item) => {
                  const active = desktopLoad === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDesktopLoad(item.id)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-lg border px-2 py-1 font-mono text-[10px] transition-colors ${
                        active
                          ? 'border-[#22D3EE]/60 bg-[#22D3EE]/15 text-[#22D3EE] font-semibold'
                          : 'border-white/12 bg-[#070B12]/70 text-[#CBD5E1] hover:border-white/30'
                      }`}
                    >
                      {pick(item.en, item.idLabel)}
                    </button>
                  );
                })}
              </div>
            </div>

            <LazyFigureSlot theme="dark" minHeightClass="min-h-[340px] sm:min-h-[410px]">
              <DesktopProfilerFigure
                activeLoad={desktopLoad}
                onSelectLoad={setDesktopLoad}
              />
            </LazyFigureSlot>
          </div>
        </div>
      </div>
    </section>
  );
}
