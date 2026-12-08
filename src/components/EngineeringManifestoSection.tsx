import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  CheckCircle,
  Cpu,
  Database,
  DeviceMobile,
  Globe,
  Play,
  ShieldCheck,
  Stack,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { MANIFESTO_PILLARS, PROFILE, TECH_TICKER } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SpotlightCard } from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

interface EngineeringManifestoSectionProps {
  onExploreStack: () => void;
}

type TopologyNodeId = 'client' | 'edge' | 'core';

interface TopologyNodeSpec {
  id: TopologyNodeId;
  code: string;
  title: string;
  titleId: string;
  subtitle: string;
  subtitleId: string;
  protocol: string;
  latencyBudget: string;
  resiliencePattern: string;
  resiliencePatternId: string;
  technologies: string[];
}

const TOPOLOGY_NODES: readonly TopologyNodeSpec[] = [
  {
    id: 'client',
    code: 'TIER 01',
    title: 'Client Web & Mobile App',
    titleId: 'Aplikasi Klien Web & Mobile',
    subtitle: 'React 19 SSR/SPA + React Native & Flutter',
    subtitleId: 'React 19 SPA/SSR + React Native & Flutter',
    protocol: 'Optimistic UI + Local SQLite WAL',
    latencyBudget: '16ms frame / <180ms cold start',
    resiliencePattern:
      'Actions commit to local encrypted SQLite or IndexedDB immediately, keeping UI responsive during signal drops.',
    resiliencePatternId:
      'Aksi pengguna tersimpan ke SQLite atau IndexedDB lokal seketika agar antarmuka tetap responsif saat jaringan melemah.',
    technologies: ['React 19', 'Next.js', 'React Native', 'Flutter'],
  },
  {
    id: 'edge',
    code: 'TIER 02',
    title: 'Edge Gateway & Contracts',
    titleId: 'Edge Gateway & Kontrak API',
    subtitle: 'Type-Safe Schemas, Auth & SWR Cache',
    subtitleId: 'Skema Type-Safe, Autentikasi & Cache Edge',
    protocol: 'REST / GraphQL / WebSocket Multiplex',
    latencyBudget: '<25ms P95 edge PoP',
    resiliencePattern:
      'Shared TypeScript & Zod schemas validate payloads at the perimeter while stale-while-revalidate shields origin load.',
    resiliencePatternId:
      'Skema TypeScript & Zod terpadu memvalidasi payload di lapisan tepi sambil melindungi server inti lewat caching cerdas.',
    technologies: ['TypeScript', 'Edge Workers', 'Zod Contracts', 'RBAC'],
  },
  {
    id: 'core',
    code: 'TIER 03',
    title: 'Core Services & Sync Engine',
    titleId: 'Layanan Inti & Mesin Sinkronisasi',
    subtitle: 'PostgreSQL, Redis & Idempotent Reconciliation',
    subtitleId: 'PostgreSQL, Redis & Rekonsiliasi Idempoten',
    protocol: 'Atomic Locks + Delta Queue',
    latencyBudget: '99.96% conflict-free sync',
    resiliencePattern:
      'Idempotency keys and ordered delta reconciliation guarantee zero duplicate mutations when mobile queues flush.',
    resiliencePatternId:
      'Idempotency key dan rekonsiliasi delta berurutan menjamin nol mutasi ganda saat antrean offline perangkat mobile dikirim ulang.',
    technologies: ['Go / Node.js', 'PostgreSQL', 'Redis', 'Observability'],
  },
] as const;

const TOPOLOGY_ICONS: Record<TopologyNodeId, typeof Globe> = {
  client: DeviceMobile,
  edge: Globe,
  core: Database,
};

export function EngineeringManifestoSection({
  onExploreStack,
}: EngineeringManifestoSectionProps) {
  const { pick } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedNodeId, setSelectedNodeId] = useState<TopologyNodeId>('edge');
  const [scrollHighlightedId, setScrollHighlightedId] = useState<TopologyNodeId>('client');
  const [isTracing, setIsTracing] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const traceTimersRef = useRef<number[]>([]);

  const selectedNode =
    TOPOLOGY_NODES.find((node) => node.id === selectedNodeId) ?? TOPOLOGY_NODES[1];

  useEffect(() => {
    return () => {
      traceTimersRef.current.forEach((id) => window.clearTimeout(id));
      traceTimersRef.current = [];
    };
  }, []);

  const handleTraceRequest = () => {
    traceTimersRef.current.forEach((id) => window.clearTimeout(id));
    traceTimersRef.current = [];

    setIsTracing(true);
    setSelectedNodeId('client');

    const t1 = window.setTimeout(() => setSelectedNodeId('edge'), 650);
    const t2 = window.setTimeout(() => setSelectedNodeId('core'), 1300);
    const t3 = window.setTimeout(() => setIsTracing(false), 1950);
    traceTimersRef.current = [t1, t2, t3];
  };

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-manifesto-reveal]', {
          y: 22,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 78%',
            once: true,
          },
        });

        // Editorial scroll-scrubbed highlighter sweeps (inspired by Rojul AboutRevealSection)
        gsap.fromTo(
          '[data-editorial-sweep]',
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.16,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '[data-manifesto-headline]',
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          },
        );

        // Bento-wave stagger for the 4 engineering pillars
        gsap.from('[data-pillar-card]', {
          y: 26,
          scale: 0.96,
          opacity: 0,
          duration: 0.55,
          stagger: { each: 0.07, from: 'start', grid: 'auto' },
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-pillars-grid]',
            start: 'top 82%',
            once: true,
          },
        });

        // Continuous conduit dash flow
        gsap.to('[data-topology-flow]', {
          strokeDashoffset: -36,
          duration: 1.6,
          repeat: -1,
          ease: 'none',
        });

        // Traveling signal packet orbs along conduits
        gsap.fromTo(
          '[data-packet-1]',
          { attr: { cx: 188 }, opacity: 0.2 },
          {
            attr: { cx: 232 },
            opacity: 1,
            duration: 1.25,
            repeat: -1,
            ease: 'power1.inOut',
          },
        );

        gsap.fromTo(
          '[data-packet-2]',
          { attr: { cx: 408 }, opacity: 0.2 },
          {
            attr: { cx: 452 },
            opacity: 1,
            duration: 1.25,
            delay: 0.5,
            repeat: -1,
            ease: 'power1.inOut',
          },
        );

        ScrollTrigger.create({
          trigger: '[data-topology-diagram]',
          start: 'top 75%',
          end: 'bottom 30%',
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.34) {
              setScrollHighlightedId('client');
            } else if (p < 0.68) {
              setScrollHighlightedId('edge');
            } else {
              setScrollHighlightedId('core');
            }
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="scroll-mt-20 relative z-20 -mt-6 rounded-t-[2rem] md:rounded-t-[3.25rem] bg-[#F3F6FA] text-[#070B12] arch-grid-light shadow-[0_-24px_60px_rgba(7,11,18,0.45)] overflow-x-clip"
    >
      {/* Top Tech Ticker */}
      <div className="border-b border-[#070B12]/10 bg-white/85 backdrop-blur-sm rounded-t-[2rem] md:rounded-t-[3.25rem]">
        {prefersReducedMotion ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center gap-2.5">
            {TECH_TICKER.map((item) => (
              <span
                key={item.name}
                className="inline-flex items-center gap-2 rounded-full border border-[#070B12]/10 bg-[#F3F6FA] px-3 py-1 text-xs"
              >
                <span className="font-semibold text-[#070B12]">{item.name}</span>
                <span className="font-mono text-[10px] uppercase text-[#475569]">
                  {item.category}
                </span>
              </span>
            ))}
          </div>
        ) : (
          <div className="ticker-shell overflow-hidden py-3.5">
            <div className="animate-ticker items-center">
              <div className="flex items-center gap-3 pr-3 shrink-0">
                {TECH_TICKER.map((item) => (
                  <span
                    key={`a-${item.name}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#070B12]/10 bg-[#F3F6FA] px-3.5 py-1 text-xs whitespace-nowrap transition-colors hover:border-[#0E7490]/40 hover:bg-white"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0E7490]" aria-hidden="true" />
                    <span className="font-semibold text-[#070B12]">{item.name}</span>
                    <span className="font-mono text-[10px] uppercase text-[#475569]">
                      {item.category}
                    </span>
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3 pr-3 shrink-0" aria-hidden="true">
                {TECH_TICKER.map((item) => (
                  <span
                    key={`b-${item.name}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#070B12]/10 bg-[#F3F6FA] px-3.5 py-1 text-xs whitespace-nowrap"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0E7490]" />
                    <span className="font-semibold text-[#070B12]">{item.name}</span>
                    <span className="font-mono text-[10px] uppercase text-[#475569]">
                      {item.category}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 space-y-16">
        {/* Dual-Column Manifesto + Interactive SVG System Topology */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column — Manifesto Narrative with Scroll-Scrubbed Highlight Sweeps */}
          <div data-manifesto-reveal className="lg:col-span-5 space-y-6">
            <div data-manifesto-headline className="space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0E7490] font-semibold">
                {pick('02 // Engineering Manifesto', '02 // Manifesto Rekayasa')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] text-[#070B12]">
                {pick('Unified software from ', 'Perangkat lunak terpadu dari ')}
                <span className="relative inline-block px-1">
                  <span
                    aria-hidden="true"
                    data-editorial-sweep
                    className="absolute inset-x-0 bottom-1 top-1.5 -z-10 origin-left rounded-md bg-[#22D3EE]/32"
                  />
                  <span className="relative font-serif-editorial italic font-normal text-[#070B12]">
                    {pick('interface', 'antarmuka')}
                  </span>
                </span>{' '}
                {pick('to', 'hingga')}{' '}
                <span className="relative inline-block px-1">
                  <span
                    aria-hidden="true"
                    data-editorial-sweep
                    className="absolute inset-x-0 bottom-1 top-1.5 -z-10 origin-left rounded-md bg-[#10B981]/28"
                  />
                  <span className="relative font-serif-editorial italic font-normal text-[#070B12]">
                    edge
                  </span>
                </span>
                .
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
              {pick(PROFILE.manifestoIntro, PROFILE.manifestoIntroId)}
            </p>

            <ul className="space-y-3 pt-1">
              {pick(PROFILE.engineeringFocusAreas, PROFILE.engineeringFocusAreasId).map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#0F172A]"
                >
                  <CheckCircle
                    size={18}
                    weight="fill"
                    className="text-[#0E7490] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                type="button"
                onClick={onExploreStack}
                className="btn-sheen group inline-flex items-center gap-2.5 rounded-xl bg-[#070B12] px-5 py-3.5 text-sm font-semibold text-[#F3F6FA] shadow-[0_12px_28px_rgba(7,11,18,0.22)] hover:bg-[#131C2D] transition-all cursor-pointer"
              >
                <Stack size={17} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                <span>{pick('Explore Tech Stack Pipeline', 'Jelajahi Pipeline Teknologi')}</span>
                <ArrowDownRight
                  size={16}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Right Column — Interactive & Scroll-Driven System Topology Diagram */}
          <div
            data-manifesto-reveal
            data-topology-diagram
            className="lg:col-span-7 tactile-card-light rounded-2xl p-5 sm:p-7 arch-dots-light"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#070B12]/10">
              <div className="inline-flex items-center gap-2">
                <Cpu size={18} weight="duotone" className="text-[#0E7490]" aria-hidden="true" />
                <span className="font-display text-sm sm:text-base font-bold text-[#070B12]">
                  {pick('System Topology Blueprint', 'Blueprint Topologi Sistem')}
                </span>
              </div>
              <button
                type="button"
                onClick={handleTraceRequest}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#0E7490]/30 bg-[#ECFEFF] px-3 py-1 font-mono text-[11px] font-semibold text-[#0E7490] transition-colors hover:bg-[#0E7490] hover:text-white"
              >
                <Play size={11} weight="fill" aria-hidden="true" />
                <span>
                  {isTracing
                    ? pick('Tracing 3 Tiers...', 'Melacak 3 Lapisan...')
                    : pick('Trace Signal', 'Lacak Sinyal')}
                </span>
              </button>
            </div>

            {/* Interactive SVG Architecture Schematic */}
            <div className="mt-5 rounded-xl border border-[#070B12]/10 bg-white p-3 sm:p-4 shadow-xs">
              <svg
                viewBox="0 0 640 210"
                className="w-full h-auto"
                role="img"
                aria-label="Three-tier architecture diagram connecting Client Web and Mobile App to Edge Gateway and Core Services and Sync Engine"
              >
                {/* Connecting Conduits */}
                <path
                  d="M 188 105 L 232 105"
                  stroke="#CBD5E1"
                  strokeWidth="2.5"
                  fill="none"
                />
                <path
                  data-topology-flow
                  d="M 188 105 L 232 105"
                  stroke={
                    selectedNodeId === 'client' || scrollHighlightedId === 'client'
                      ? '#0E7490'
                      : '#06B6D4'
                  }
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  fill="none"
                />
                {!prefersReducedMotion && (
                  <circle
                    data-packet-1
                    cx="188"
                    cy="105"
                    r="4"
                    fill="#06B6D4"
                  />
                )}

                <path
                  d="M 408 105 L 452 105"
                  stroke="#CBD5E1"
                  strokeWidth="2.5"
                  fill="none"
                />
                <path
                  data-topology-flow
                  d="M 408 105 L 452 105"
                  stroke={
                    selectedNodeId === 'core' || scrollHighlightedId === 'core'
                      ? '#059669'
                      : '#06B6D4'
                  }
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  fill="none"
                />
                {!prefersReducedMotion && (
                  <circle
                    data-packet-2
                    cx="408"
                    cy="105"
                    r="4"
                    fill="#10B981"
                  />
                )}

                {/* Tier 1: Client Web & Mobile */}
                <g
                  onClick={() => setSelectedNodeId('client')}
                  className="cursor-pointer"
                >
                  <rect
                    x="14"
                    y="38"
                    width="174"
                    height="134"
                    rx="14"
                    fill={selectedNodeId === 'client' ? '#ECFEFF' : '#F8FAFC'}
                    stroke={
                      selectedNodeId === 'client'
                        ? '#0E7490'
                        : scrollHighlightedId === 'client'
                          ? '#06B6D4'
                          : '#CBD5E1'
                    }
                    strokeWidth={selectedNodeId === 'client' ? '2.5' : '1.5'}
                  />
                  <text
                    x="28"
                    y="62"
                    fill="#0E7490"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono Variable, monospace"
                  >
                    TIER 01 • CLIENT
                  </text>
                  <text
                    x="28"
                    y="88"
                    fill="#070B12"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Bricolage Grotesque Variable, sans-serif"
                  >
                    Web &amp; Mobile App
                  </text>
                  <text x="28" y="110" fill="#334155" fontSize="11">
                    React 19 • React Native
                  </text>
                  <text x="28" y="128" fill="#334155" fontSize="11">
                    Flutter • Local SQLite
                  </text>
                  <rect x="28" y="140" width="128" height="20" rx="6" fill="#070B12" />
                  <text
                    x="37"
                    y="153"
                    fill="#22D3EE"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono Variable, monospace"
                  >
                    &lt;180ms Cold Start
                  </text>
                </g>

                {/* Tier 2: Edge Gateway */}
                <g
                  onClick={() => setSelectedNodeId('edge')}
                  className="cursor-pointer"
                >
                  <rect
                    x="233"
                    y="38"
                    width="174"
                    height="134"
                    rx="14"
                    fill={selectedNodeId === 'edge' ? '#ECFEFF' : '#F8FAFC'}
                    stroke={
                      selectedNodeId === 'edge'
                        ? '#0E7490'
                        : scrollHighlightedId === 'edge'
                          ? '#06B6D4'
                          : '#CBD5E1'
                    }
                    strokeWidth={selectedNodeId === 'edge' ? '2.5' : '1.5'}
                  />
                  <text
                    x="247"
                    y="62"
                    fill="#0E7490"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono Variable, monospace"
                  >
                    TIER 02 • PERIMETER
                  </text>
                  <text
                    x="247"
                    y="88"
                    fill="#070B12"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Bricolage Grotesque Variable, sans-serif"
                  >
                    Edge Gateway
                  </text>
                  <text x="247" y="110" fill="#334155" fontSize="11">
                    Typed Zod Contracts
                  </text>
                  <text x="247" y="128" fill="#334155" fontSize="11">
                    Auth • SWR Caching
                  </text>
                  <rect x="247" y="140" width="132" height="20" rx="6" fill="#070B12" />
                  <text
                    x="256"
                    y="153"
                    fill="#22D3EE"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono Variable, monospace"
                  >
                    &lt;25ms P95 Edge PoP
                  </text>
                </g>

                {/* Tier 3: Core Services & Sync */}
                <g
                  onClick={() => setSelectedNodeId('core')}
                  className="cursor-pointer"
                >
                  <rect
                    x="452"
                    y="38"
                    width="174"
                    height="134"
                    rx="14"
                    fill={selectedNodeId === 'core' ? '#ECFDF5' : '#F8FAFC'}
                    stroke={
                      selectedNodeId === 'core'
                        ? '#059669'
                        : scrollHighlightedId === 'core'
                          ? '#10B981'
                          : '#CBD5E1'
                    }
                    strokeWidth={selectedNodeId === 'core' ? '2.5' : '1.5'}
                  />
                  <text
                    x="466"
                    y="62"
                    fill="#047857"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono Variable, monospace"
                  >
                    TIER 03 • CORE
                  </text>
                  <text
                    x="466"
                    y="88"
                    fill="#070B12"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Bricolage Grotesque Variable, sans-serif"
                  >
                    Services &amp; Sync
                  </text>
                  <text x="466" y="110" fill="#334155" fontSize="11">
                    PostgreSQL • Redis
                  </text>
                  <text x="466" y="128" fill="#334155" fontSize="11">
                    Idempotent Queue
                  </text>
                  <rect x="466" y="140" width="144" height="20" rx="6" fill="#070B12" />
                  <text
                    x="475"
                    y="153"
                    fill="#6EE7B7"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono Variable, monospace"
                  >
                    99.96% Sync Integrity
                  </text>
                </g>
              </svg>
            </div>

            {/* Accessible Tier Selector Buttons with Spring Active Indicator */}
            <div
              role="tablist"
              aria-label="System topology tiers"
              className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5"
            >
              {TOPOLOGY_NODES.map((node) => {
                const isSelected = node.id === selectedNodeId;
                const isScrollActive = node.id === scrollHighlightedId;
                const Icon = TOPOLOGY_ICONS[node.id];
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    id={`topology-tab-${node.id}`}
                    aria-selected={isSelected}
                    aria-controls={`topology-panel-${node.id}`}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`relative flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer overflow-hidden ${
                      isSelected
                        ? 'border-[#070B12] text-[#F3F6FA]'
                        : isScrollActive
                          ? 'border-[#0E7490]/50 bg-white text-[#070B12]'
                          : 'border-[#070B12]/12 bg-white text-[#070B12] hover:border-[#070B12]/35'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="topology-active-tab"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 400, damping: 32 }
                        }
                        className="absolute inset-0 bg-[#070B12]"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 min-w-0">
                      <span
                        className={`block font-mono text-[10px] ${
                          isSelected ? 'text-[#22D3EE]' : 'text-[#0E7490]'
                        }`}
                      >
                        {node.code}
                      </span>
                      <span className="block text-xs font-semibold truncate">
                        {pick(node.title, node.titleId)}
                      </span>
                    </div>
                    <Icon
                      size={16}
                      weight="duotone"
                      className={`relative z-10 shrink-0 ${
                        isSelected ? 'text-[#22D3EE]' : 'text-[#475569]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Selected Tier Detail Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                id={`topology-panel-${selectedNode.id}`}
                role="tabpanel"
                aria-labelledby={`topology-tab-${selectedNode.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 rounded-xl border border-[#070B12]/10 bg-white p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#070B12]">
                      {pick(selectedNode.title, selectedNode.titleId)}
                    </h3>
                    <p className="text-xs text-[#475569]">
                      {pick(selectedNode.subtitle, selectedNode.subtitleId)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0E7490]/25 bg-[#ECFEFF] px-3 py-1 font-mono text-[11px] font-semibold text-[#0E7490]">
                    <ShieldCheck size={13} weight="bold" aria-hidden="true" />
                    {selectedNode.latencyBudget}
                  </span>
                </div>

                <p className="text-sm text-[#334155] leading-relaxed">
                  {pick(selectedNode.resiliencePattern, selectedNode.resiliencePatternId)}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#070B12]/10">
                  <span className="font-mono text-[11px] text-[#475569]">
                    {pick('Protocol', 'Protokol')}:{' '}
                    <strong className="text-[#070B12]">{selectedNode.protocol}</strong>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNode.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#F3F6FA] border border-[#070B12]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#0F172A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 4-Card Manifesto Pillars Grid */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0E7490] font-semibold">
                {pick('Core Engineering Standards', 'Standar Rekayasa Inti')}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#070B12]">
                {pick('Four invariants across every release', 'Empat prinsip utama di setiap rilis')}
              </h3>
            </div>
            <p className="font-mono text-xs text-[#475569]">
              {pick('Verified on desktop & mobile hardware', 'Terverifikasi di desktop & perangkat mobile')}
            </p>
          </div>

          <div
            data-pillars-grid
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5"
          >
            {MANIFESTO_PILLARS.map((pillar) => (
              <div key={pillar.id} data-pillar-card>
                <SpotlightCard
                  as="article"
                  variant="light"
                  accentColor={pillar.accent}
                  className="group h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-[#475569]">
                          PILLAR // {pillar.index}
                        </span>
                        <span
                          className="w-2.5 h-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                          style={{ backgroundColor: pillar.accent }}
                          aria-hidden="true"
                        />
                      </div>

                      <h4 className="font-display text-lg font-bold leading-snug text-[#070B12]">
                        {pick(pillar.title, pillar.titleId)}
                      </h4>

                      <p className="text-sm text-[#334155] leading-relaxed">
                        {pick(pillar.summary, pillar.summaryId)}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#070B12]/10">
                      <span className="inline-block rounded-lg bg-[#F3F6FA] border border-[#070B12]/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#070B12]">
                        {pillar.metric}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
