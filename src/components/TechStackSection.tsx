import { lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Browser,
  CheckCircle,
  Cpu,
  Database,
  DeviceMobile,
  GitBranch,
  Stack,
} from '@phosphor-icons/react';
import type { Icon } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { STACK_NODES } from '../data/portfolioData';
import type { StackLayer, StackNode } from '../types/portfolio';
import { LazyFigureSlot } from './iso/react/LazyFigureSlot';
import { SpotlightCard } from './SpotlightCard';

const StackSwitchboardFigure = lazy(() =>
  import('./figures/stack-switchboard/figure').then((m) => ({ default: m.StackSwitchboardFigure })),
);

gsap.registerPlugin(ScrollTrigger);

interface LayerMetadata {
  id: StackLayer;
  index: string;
  label: string;
  labelId: string;
  sublabel: string;
  sublabelId: string;
  accent: string;
  badgeClass: string;
  icon: Icon;
}

const LAYER_ORDER: readonly LayerMetadata[] = [
  {
    id: 'frontend',
    index: '01',
    label: 'Frontend & UI',
    labelId: 'Frontend & UI',
    sublabel: 'Web Interface & Motion',
    sublabelId: 'Antarmuka Web & Animasi',
    accent: '#22D3EE',
    badgeClass: 'text-[#22D3EE] border-[#22D3EE]/30 bg-[#22D3EE]/10',
    icon: Browser,
  },
  {
    id: 'mobile',
    index: '02',
    label: 'Mobile & Native',
    labelId: 'Mobile & Lintas-OS',
    sublabel: 'iOS, Android & Offline',
    sublabelId: 'iOS, Android & Mode Offline',
    accent: '#10B981',
    badgeClass: 'text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10',
    icon: DeviceMobile,
  },
  {
    id: 'backend',
    index: '03',
    label: 'Backend & Data',
    labelId: 'Backend & Data',
    sublabel: 'APIs, State & Edge',
    sublabelId: 'API, Database & Edge',
    accent: '#06B6D4',
    badgeClass: 'text-[#06B6D4] border-[#06B6D4]/30 bg-[#06B6D4]/10',
    icon: Database,
  },
  {
    id: 'devops',
    index: '04',
    label: 'Quality & Delivery',
    labelId: 'Kualitas & Rilis',
    sublabel: 'Build, CI/CD & Telemetry',
    sublabelId: 'Build, CI/CD & Telemetri',
    accent: '#FF6B4A',
    badgeClass: 'text-[#FF6B4A] border-[#FF6B4A]/30 bg-[#FF6B4A]/10',
    icon: GitBranch,
  },
] as const;

export function TechStackSection() {
  const { pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const pipelineTrackRef = useRef<HTMLDivElement | null>(null);
  const pipelinePulseRef = useRef<HTMLDivElement | null>(null);
  const playheadOrbRef = useRef<HTMLDivElement | null>(null);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);

  const [selectedNodeId, setSelectedNodeId] = useState<string>(STACK_NODES[0].id);

  const selectedIndex = Math.max(
    0,
    STACK_NODES.findIndex((node) => node.id === selectedNodeId),
  );
  const selectedNode: StackNode = STACK_NODES[selectedIndex] ?? STACK_NODES[0];
  const selectedLayerMeta =
    LAYER_ORDER.find((layer) => layer.id === selectedNode.layer) ?? LAYER_ORDER[0];

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const trackEl = pipelineTrackRef.current;
    const pulseEl = pipelinePulseRef.current;
    if (!sectionEl || !trackEl || !pulseEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        pulseEl.style.transform = 'scaleX(0)';
        if (playheadOrbRef.current) {
          playheadOrbRef.current.style.left = '0%';
        }

        ScrollTrigger.create({
          trigger: trackEl,
          start: 'top 84%',
          end: 'bottom 24%',
          scrub: 0.4,
          onUpdate: (self) => {
            const p = self.progress;
            if (pipelinePulseRef.current) {
              pipelinePulseRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
            }
            if (playheadOrbRef.current) {
              playheadOrbRef.current.style.left = `${(p * 100).toFixed(2)}%`;
            }
            if (progressTextRef.current) {
              const pct = Math.round(p * 100);
              progressTextRef.current.textContent = `SIGNAL ${String(pct).padStart(2, '0')}%`;
            }
          },
        });

        gsap.from('[data-stack-col]', {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: { each: 0.08, from: 'start', grid: 'auto' },
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-stack-grid]',
            start: 'top 92%',
            once: true,
          },
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (pipelinePulseRef.current) {
          pipelinePulseRef.current.style.transform = 'scaleX(1)';
        }
        if (playheadOrbRef.current) {
          playheadOrbRef.current.style.left = '100%';
        }
        if (progressTextRef.current) {
          progressTextRef.current.textContent = 'SIGNAL 100%';
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleStepNode = (direction: -1 | 1) => {
    const nextIndex = (selectedIndex + direction + STACK_NODES.length) % STACK_NODES.length;
    setSelectedNodeId(STACK_NODES[nextIndex].id);
  };

  const handleSelectLayer = (layerId: StackLayer) => {
    const firstInLayer = STACK_NODES.find((node) => node.layer === layerId);
    if (firstInLayer) {
      setSelectedNodeId(firstInLayer.id);
    }
  };

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-labelledby="stack-heading"
      className="surface-grain scroll-mt-20 relative bg-[#070B12] text-[#F3F6FA] arch-grid-dark border-t border-[#F3F6FA]/10 overflow-x-clip py-24 md:py-32"
    >
      {/* Ambient edge glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#06B6D4]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 h-80 w-80 rounded-full bg-[#FF6B4A]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#22D3EE]/25 bg-[#0E1522] px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#22D3EE]">
              <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
              {pick('07 // Engineering Stack & Delivery Pipeline', '07 // Stack Teknologi & Pipeline Rilis')}
            </div>
            <h2
              id="stack-heading"
              className="mt-5 font-display text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl lg:text-5xl leading-[1.08]"
            >
              {pick('Four-layer architecture from ', 'Arsitektur empat lapis dari ')}
              <span className="font-serif-editorial italic font-normal text-[#22D3EE]">
                {pick('interface to production', 'antarmuka hingga produksi')}
              </span>
              .
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {pick(
                'Every tool in this pipeline earns its place through strict type safety, clean mobile ergonomics, and measurable production speed.',
                'Setiap teknologi dalam pipeline ini dipilih karena keamanan tipe, kenyamanan mobile, serta performa produksi yang terukur.',
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end rounded-xl border border-[#F3F6FA]/12 bg-[#0E1522] px-4 py-3 shadow-lg">
            <Cpu size={20} weight="duotone" className="text-[#22D3EE] shrink-0" aria-hidden="true" />
            <div className="font-mono text-xs leading-snug">
              <div className="text-[#94A3B8]">{pick('ACTIVE INSPECTOR', 'INSPEKTOR AKTIF')}</div>
              <div className="text-[#F3F6FA] font-medium">
                {selectedNode.shortCode} · {selectedNode.name}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-Driven 4-Layer Pipeline Strip with Glowing Playhead */}
        <div
          ref={pipelineTrackRef}
          className="mt-12 rounded-2xl border border-[#F3F6FA]/10 bg-[#0E1522]/90 p-4 sm:p-6 shadow-[0_24px_56px_-28px_rgba(0,0,0,0.85)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#94A3B8]">
              <Stack size={16} className="text-[#22D3EE]" aria-hidden="true" />
              <span>{pick('End-to-End Delivery Signal', 'Sinyal Pengiriman End-to-End')}</span>
            </div>
            <span
              ref={progressTextRef}
              className="rounded-md border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#22D3EE] tabular-nums"
            >
              SIGNAL 00%
            </span>
          </div>

          {/* Pipeline Progress Pulse Bar + Glowing Playhead */}
          <div
            aria-hidden="true"
            className="relative h-2 w-full rounded-full bg-[#F3F6FA]/10 mb-5"
          >
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div
                ref={pipelinePulseRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#22D3EE] via-[#10B981] to-[#FF6B4A] will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <div
              ref={playheadOrbRef}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-[#070B12] bg-[#22D3EE] shadow-[0_0_14px_rgba(34,211,238,0.95)]"
              style={{ left: '0%' }}
            />
          </div>

          {/* Interactive Anatomy Four-Layer Delivery Switchboard */}
          <div className="mb-5">
            <LazyFigureSlot theme="dark" minHeightClass="min-h-[300px] sm:min-h-[360px]">
              <StackSwitchboardFigure
                activeLayer={selectedNode.layer}
                activeNodeName={selectedNode.name}
                onSelectLayer={handleSelectLayer}
              />
            </LazyFigureSlot>
          </div>

          {/* Layer Jump Chips */}
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {LAYER_ORDER.map((layer) => {
              const IconComp = layer.icon;
              const isLayerActive = selectedNode.layer === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => handleSelectLayer(layer.id)}
                  aria-pressed={isLayerActive}
                  className={`group cursor-pointer flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                    isLayerActive
                      ? 'border-[#22D3EE]/55 bg-[#070B12] text-[#F3F6FA] shadow-[0_0_24px_rgba(34,211,238,0.12)]'
                      : 'border-[#F3F6FA]/10 bg-[#070B12]/50 text-[#CBD5E1] hover:border-[#F3F6FA]/25 hover:bg-[#070B12]'
                  }`}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F3F6FA]/10 bg-[#0E1522]"
                    style={{ color: layer.accent }}
                  >
                    <IconComp size={17} weight="duotone" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] text-[#94A3B8]">
                      LAYER {layer.index}
                    </span>
                    <span className="block truncate text-sm font-semibold text-[#F3F6FA]">
                      {pick(layer.label, layer.labelId)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Layer Interactive Node Columns */}
        <div
          data-stack-grid
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {LAYER_ORDER.map((layer) => {
            const IconComp = layer.icon;
            const layerNodes = STACK_NODES.filter((node) => node.layer === layer.id);
            const hasSelectedChild = layerNodes.some((node) => node.id === selectedNode.id);

            return (
              <div key={layer.id} data-stack-col>
                <SpotlightCard
                  variant="dark"
                  accentColor={layer.accent}
                  className={`h-full rounded-2xl p-5 transition-colors ${
                    hasSelectedChild ? 'border-[#22D3EE]/35' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#F3F6FA]/10">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
                        Layer {layer.index}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#F3F6FA]">
                        {pick(layer.label, layer.labelId)}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#94A3B8]">
                        {pick(layer.sublabel, layer.sublabelId)}
                      </p>
                    </div>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${layer.badgeClass}`}
                    >
                      <IconComp size={18} weight="duotone" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-2.5" role="group" aria-label={`${layer.label} technologies`}>
                    {layerNodes.map((node) => {
                      const isSelected = node.id === selectedNode.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`cursor-pointer group flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                            isSelected
                              ? 'bg-[#070B12] border-[#22D3EE]/70 shadow-[0_0_0_1px_rgba(34,211,238,0.28)]'
                              : 'bg-[#070B12]/55 border-[#F3F6FA]/10 hover:border-[#F3F6FA]/25 hover:bg-[#070B12]/90'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="inline-flex h-8 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold border transition-colors"
                              style={{
                                color: isSelected ? '#070B12' : node.accent,
                                backgroundColor: isSelected ? node.accent : 'rgba(243,246,250,0.03)',
                                borderColor: isSelected ? node.accent : 'rgba(243,246,250,0.12)',
                              }}
                            >
                              {node.shortCode}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-[#F3F6FA]">
                                {node.name}
                              </div>
                              <div className="truncate text-xs text-[#94A3B8]">{node.role}</div>
                            </div>
                          </div>

                          <ArrowRight
                            size={15}
                            className={`shrink-0 transition-transform ${
                              isSelected
                                ? 'text-[#22D3EE] translate-x-0.5'
                                : 'text-[#94A3B8] group-hover:translate-x-0.5 group-hover:text-[#F3F6FA]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Node Architecture Inspector Panel */}
        <SpotlightCard
          variant="dark"
          accentColor={selectedNode.accent}
          className="mt-8 rounded-2xl overflow-hidden"
        >
          <div
            className="h-1 w-full transition-colors duration-300"
            style={{ backgroundColor: selectedNode.accent }}
            aria-hidden="true"
          />

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#F3F6FA]/10">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold"
                  style={{
                    color: selectedNode.accent,
                    borderColor: `${selectedNode.accent}55`,
                    backgroundColor: `${selectedNode.accent}14`,
                  }}
                >
                  NODE // {selectedNode.shortCode}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#94A3B8]">
                  Layer {selectedLayerMeta.index}: {pick(selectedLayerMeta.label, selectedLayerMeta.labelId)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#94A3B8] mr-1 tabular-nums">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(STACK_NODES.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => handleStepNode(-1)}
                  aria-label="Previous stack node"
                  className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F3F6FA]/15 bg-[#070B12] text-[#F3F6FA] hover:border-[#22D3EE]/50 hover:text-[#22D3EE] transition-colors"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepNode(1)}
                  aria-label="Next stack node"
                  className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F3F6FA]/15 bg-[#070B12] text-[#F3F6FA] hover:border-[#22D3EE]/50 hover:text-[#22D3EE] transition-colors"
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-7">
                  <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
                    {selectedNode.role}
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F3F6FA] sm:text-3xl">
                    {selectedNode.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
                    {pick(selectedNode.description, selectedNode.descriptionId)}
                  </p>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-xl border border-[#F3F6FA]/10 bg-[#070B12] p-4">
                    <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#94A3B8]">
                      {pick('Architecture Patterns', 'Pola Arsitektur')}
                    </div>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {selectedNode.patterns.map((pattern) => (
                        <li
                          key={pattern}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#F3F6FA]/12 bg-[#0E1522] px-2.5 py-1.5 font-mono text-xs text-[#F3F6FA]"
                        >
                          <CheckCircle
                            size={14}
                            weight="fill"
                            style={{ color: selectedNode.accent }}
                            aria-hidden="true"
                          />
                          {pattern}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#F3F6FA]/10 bg-[#070B12] p-4">
                    <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#94A3B8]">
                      {pick('Deployed In Production', 'Digunakan di Produksi')}
                    </div>
                    <p className="mt-2 font-mono text-sm font-medium text-[#22D3EE]">
                      {selectedNode.usedIn}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
