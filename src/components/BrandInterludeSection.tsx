import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CloudArrowUp,
  Cpu,
  DeviceMobile,
  GitBranch,
  ShieldCheck,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const FANNED_CARDS = [
  {
    id: 'multi-tenant',
    title: 'Multi-Tenant RLS',
    titleId: 'Isolasi Multi-Tenant',
    meta: 'Go · PostgreSQL',
    tiltClass: 'lg:-rotate-[4deg] lg:translate-y-3',
    icon: ShieldCheck,
  },
  {
    id: 'type-contracts',
    title: 'Type Contracts',
    titleId: 'Kontrak Tipe Ketat',
    meta: 'TS · Zod · OpenAPI',
    tiltClass: 'lg:rotate-[2.5deg] lg:-translate-y-2',
    icon: Cpu,
  },
  {
    id: 'mobile-60fps',
    title: '60fps Mobile',
    titleId: 'Mobile 60fps',
    meta: 'Flutter · Offline WAL',
    tiltClass: 'lg:-rotate-[2deg] lg:translate-y-2',
    icon: DeviceMobile,
  },
  {
    id: 'presigned-io',
    title: 'Direct S3 / MinIO',
    titleId: 'Direct S3 / MinIO',
    meta: 'Zero Server Bottleneck',
    tiltClass: 'lg:rotate-[3deg] lg:-translate-y-1',
    icon: CloudArrowUp,
  },
  {
    id: 'edge-delivery',
    title: 'Edge CI/CD',
    titleId: 'Rilis Edge CI/CD',
    meta: 'Cloudflare · Vitest',
    tiltClass: 'lg:rotate-0 lg:translate-y-1',
    icon: GitBranch,
  },
] as const;

export function BrandInterludeSection() {
  const { pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const statementRef = useRef<HTMLHeadingElement | null>(null);

  const manifestoWords = pick(
    'Code stays quiet when the engineering craft speaks for itself.',
    'Kode tetap tenang ketika kualitas rekayasanya berbicara sendiri.',
  ).split(' ');

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headingEl = statementRef.current;
    if (!sectionEl || !headingEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const words = headingEl.querySelectorAll('[data-ethos-word]');
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: headingEl,
              start: 'top 82%',
              end: 'bottom 42%',
              scrub: 0.35,
            },
          },
        );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-ethos-word]', { opacity: 1 });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [manifestoWords.length]);

  return (
    <section
      id="ethos"
      ref={sectionRef}
      aria-labelledby="ethos-statement"
      className="editorial-starfield relative z-20 border-t border-white/[0.07] text-[#F3F6FA] overflow-x-clip py-28 sm:py-36 lg:py-44"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-20 sm:space-y-24">
        {/* Top Editorial Meta Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5 font-mono text-[11px] font-light uppercase tracking-[0.2em] text-white/50">
          <span>{'{ 03.5 } _ '}{PROFILE.brandMark}</span>
          <span className="hidden sm:inline text-[#22D3EE]/85">CRAFT • CLARITY • SCALE</span>
          <span>{PROFILE.fullName.toUpperCase()}</span>
        </div>

        {/* 1. Scroll-Scrubbed Word-by-Word Editorial Manifesto */}
        <div className="mx-auto max-w-5xl text-center py-4 sm:py-8">
          <p className="font-mono text-xs font-light uppercase tracking-[0.26em] text-[#22D3EE]/85">
            {'{ '}
            {pick('DEVELOPER ETHOS', 'ETOS REKAYASA')}
            {' } _'}
          </p>

          <h2
            id="ethos-statement"
            ref={statementRef}
            className="mt-7 font-display text-4xl sm:text-6xl lg:text-[4.75rem] font-medium tracking-[-0.03em] leading-[1.06] text-white text-balance"
          >
            {manifestoWords.map((word, idx) => {
              const isAccent =
                word.toLowerCase().includes('craft') ||
                word.toLowerCase().includes('rekayasanya') ||
                word.toLowerCase().includes('engineering') ||
                word.toLowerCase().includes('kualitas');
              return (
                <span
                  key={`${word}-${idx}`}
                  data-ethos-word
                  className={`inline-block mr-[0.26em] ${
                    isAccent ? 'font-serif-editorial italic font-normal text-[#22D3EE]' : ''
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </h2>

          <p className="mx-auto mt-7 max-w-2xl font-mono text-xs sm:text-sm font-light leading-7 text-white/65 text-balance">
            {pick(
              'Software Engineer & Web/Mobile Developer — shaping calm, tactile interfaces backed by multi-tenant Go & TypeScript systems made to endure.',
              'Software Engineer & Developer Web/Mobile — membentuk antarmuka yang halus dan tenang di atas fondasi sistem multi-tenant Go & TypeScript untuk jangka panjang.',
            )}
          </p>
        </div>

        {/* 2. Fanned Matte-Obsidian Engineering Card Deck */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:flex lg:items-center lg:justify-center lg:gap-0 lg:py-4">
          {FANNED_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={`editorial-fanned-card editorial-grain-live group rounded-[22px] p-6 sm:p-7 flex flex-col items-center justify-center text-center min-h-[175px] sm:min-h-[210px] lg:w-[238px] ${
                  idx === FANNED_CARDS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  idx > 0 ? 'lg:-ml-5' : ''
                } ${card.tiltClass} hover:z-20 lg:hover:rotate-0 lg:hover:-translate-y-3 lg:hover:scale-[1.03]`}
              >
                <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-white/85 shadow-inner transition-colors group-hover:border-[#22D3EE]/50 group-hover:text-[#22D3EE]">
                  <Icon size={24} weight="duotone" aria-hidden="true" />
                </span>
                <h3 className="relative z-10 mt-5 font-display text-base sm:text-lg font-semibold tracking-tight text-white">
                  {pick(card.title, card.titleId)}
                </h3>
                <p className="relative z-10 mt-1.5 font-mono text-[11px] font-light text-white/50">
                  {card.meta}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3. Cyan-Obsidian Stat Monument Card */}
        <div className="editorial-stat-monument editorial-grain-live rounded-[28px] border border-white/15 px-7 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.9)]">
          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-3">
              <span className="inline-block font-mono text-xs font-light uppercase tracking-[0.2em] text-white/70">
                {'{ '}
                {pick('PRODUCTION IMPACT', 'DAMPAK PRODUKSI')}
                {' } _'}
              </span>
              <h3 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.03em] leading-[1.02] text-white">
                {pick('One system.', 'Satu sistem.')}
                <br />
                {pick('Zero silos.', 'Tanpa sekat.')}
              </h3>
              <p className="max-w-md font-mono text-xs sm:text-sm font-light leading-6 text-white/75 pt-1">
                {pick(
                  'Unified contracts across Go backends, React 19 web consoles, Flutter mobile apps, and Cloudflare Edge.',
                  'Kontrak terpadu lintas backend Go, konsol web React 19, aplikasi mobile Flutter, dan Cloudflare Edge.',
                )}
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start lg:items-end gap-5">
              <div className="lg:text-right">
                <div className="font-display text-6xl sm:text-7xl lg:text-[6.2rem] font-medium leading-none tracking-[-0.04em] text-white tabular-nums">
                  14+
                </div>
                <div className="mt-2 font-mono text-xs font-light uppercase tracking-[0.16em] text-white/80">
                  {pick('Verified Public Builds on GitHub', 'Repositori Publik Terverifikasi di GitHub')}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/20 w-full lg:w-auto lg:justify-end font-mono text-xs text-white/85 tabular-nums">
                <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1 backdrop-blur-sm">
                  18 ms Edge P95
                </span>
                <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1 backdrop-blur-sm">
                  99.96% Sync SLA
                </span>
                <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1 backdrop-blur-sm">
                  60fps Motion
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
