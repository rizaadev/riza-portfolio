import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BookOpenText,
  GitBranch,
  GithubLogo,
  ShieldCheck,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import {
  COLLABORATION_GUARANTEES,
  ENGINEERING_NOTES,
  OPEN_SOURCE_REPOS,
  PROFILE,
} from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

interface OpenSourceHighlightsSectionProps {
  onOpenNote?: (noteId: string) => void;
}

export function OpenSourceHighlightsSection({ onOpenNote }: OpenSourceHighlightsSectionProps) {
  const { pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-oss-card]', {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: { each: 0.06, from: 'start', grid: 'auto' },
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-oss-grid]',
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="opensource"
      ref={sectionRef}
      aria-labelledby="opensource-heading"
      className="scroll-mt-20 relative z-20 -mt-6 rounded-t-[2rem] md:rounded-t-[3.25rem] bg-[#F3F6FA] text-[#070B12] arch-grid-light shadow-[0_-24px_60px_rgba(7,11,18,0.45)] overflow-x-clip py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0E7490]/25 bg-white px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-[#0E7490] shadow-xs">
              <GitBranch size={14} weight="bold" aria-hidden="true" />
              <span>08 // {pick('OPEN-SOURCE & ENGINEERING NOTES', 'OPEN-SOURCE & CATATAN REKAYASA')}</span>
            </div>

            <h2
              id="opensource-heading"
              className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#070B12] leading-[1.08]"
            >
              {pick('Public builds & ', 'Repositori publik & ')}
              <span className="font-serif-editorial italic font-normal text-[#0E7490]">
                {pick('architecture notes', 'catatan arsitektur')}
              </span>
              .
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#334155] leading-relaxed">
              {pick(
                'Verified public repositories on github.com/rizaadev alongside concise technical principles guiding every production build.',
                'Repositori publik terverifikasi di github.com/rizaadev disertai catatan teknis ringkas yang menjadi acuan setiap rilis.',
              )}
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen group inline-flex shrink-0 self-start lg:self-end items-center gap-2 rounded-xl bg-[#070B12] px-5 py-3 text-xs sm:text-sm font-semibold text-[#F3F6FA] hover:bg-[#131C2D] transition-colors"
          >
            <GithubLogo size={17} weight="bold" className="text-[#22D3EE]" aria-hidden="true" />
            <span>{pick('Explore github.com/rizaadev', 'Lihat github.com/rizaadev')}</span>
            <ArrowUpRight
              size={15}
              weight="bold"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* 6 Real Public GitHub Repositories Grid */}
        <div data-oss-grid className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {OPEN_SOURCE_REPOS.map((repo) => (
            <div key={repo.id} data-oss-card>
              <SpotlightCard
                as="article"
                variant="light"
                accentColor={repo.languageColor}
                className="group h-full rounded-2xl p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#334155]">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: repo.languageColor }}
                          aria-hidden="true"
                        />
                        {repo.language}
                      </span>
                      <span className="rounded-md border border-[#070B12]/10 bg-[#F3F6FA] px-2 py-0.5 font-mono text-[10px] text-[#475569]">
                        {repo.updatedLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-[#070B12] group-hover:text-[#0E7490] transition-colors">
                      {repo.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {pick(repo.summary, repo.summaryId)}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-[#070B12]/10">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#070B12]/10 bg-[#F3F6FA] px-2 py-0.5 font-mono text-[10px] font-medium text-[#1E293B]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0E7490] hover:text-[#070B12] transition-colors"
                    >
                      <GithubLogo size={14} weight="bold" aria-hidden="true" />
                      <span>{pick('Inspect Repository', 'Buka Repositori')}</span>
                      <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>

        {/* Bottom Split: Engineering Notes + Delivery Guarantees (Authentic Social Proof) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Engineering Notes (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl border border-[#070B12]/10 bg-white p-6 sm:p-7 shadow-xs">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#070B12]/10">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
                <BookOpenText size={16} weight="duotone" aria-hidden="true" />
                <span>{pick('Engineering Notes & Field Learnings', 'Catatan Teknis & Pembelajaran Lapangan')}</span>
              </div>
              <span className="font-mono text-[11px] text-[#64748B]">3 Briefs</span>
            </div>

            <div className="mt-4 divide-y divide-[#070B12]/10">
              {ENGINEERING_NOTES.map((note) => (
                <article key={note.id} className="py-4 first:pt-1 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                    <span className="font-semibold text-[#0E7490]">{note.code}</span>
                    <span>{pick(note.readTime, note.readTimeId)}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-[#070B12]">
                    {pick(note.title, note.titleId)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                    {pick(note.excerpt, note.excerptId)}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {note.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-[#F3F6FA] border border-[#070B12]/10 px-2 py-0.5 font-mono text-[10px] text-[#334155]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {onOpenNote && (
                      <button
                        type="button"
                        onClick={() => onOpenNote(note.id)}
                        className="cursor-pointer inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0E7490] hover:text-[#070B12] transition-colors"
                      >
                        <span>{pick('Read Note', 'Baca Catatan')}</span>
                        <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Delivery & Engineering Standards Guarantees (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl border border-[#070B12]/12 bg-[#070B12] p-6 sm:p-7 text-[#F3F6FA] flex flex-col justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
                <ShieldCheck size={16} weight="duotone" aria-hidden="true" />
                <span>{pick('Delivery Commitment', 'Komitmen Kualitas Kerja')}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F3F6FA]">
                {pick('How I partner with teams & founders', 'Cara saya berkolaborasi dengan tim & founder')}
              </h3>

              <div className="mt-5 space-y-4">
                {COLLABORATION_GUARANTEES.map((item) => (
                  <div
                    key={item.index}
                    className="rounded-xl border border-white/10 bg-[#0E1522] p-4"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#22D3EE]">
                      <span className="font-bold">{item.index}</span>
                      <span className="text-white/30">/</span>
                      <span className="font-semibold text-[#F3F6FA]">
                        {pick(item.title, item.titleId)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                      {pick(item.detail, item.detailId)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 font-mono text-xs text-[#94A3B8]">
              {pick('Verified public code at ', 'Kode publik terverifikasi di ')}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#22D3EE] hover:underline"
              >
                github.com/rizaadev
              </a>
            </div>
          </div>
        </div>

        {/* NestJS-inspired Zero-Gap 1px Hairline Ecosystem & Standards Matrix */}
        <div
          data-hairline-matrix
          className="mt-10 rounded-3xl border border-[#070B12]/15 bg-[#070B12] p-6 sm:p-8 lg:p-10 text-[#F3F6FA] shadow-[0_28px_72px_-30px_rgba(7,11,18,0.65)]"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Mono Rail */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4">
              <div>
                <div className="font-mono text-sm font-medium tracking-[0.14em] text-[#22D3EE]">
                  {'{ 08 } _'}
                </div>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#94A3B8]">
                  {pick('ECOSYSTEM & PRODUCTION STANDARDS', 'EKOSISTEM & STANDAR PRODUKSI')}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight text-white leading-[1.14]">
                  {pick(
                    'Battle-tested primitives shipped across every repo.',
                    'Fondasi teruji yang digunakan di setiap repositori.',
                  )}
                </h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                  {pick(
                    'Consistent typing, automated verification, and edge-native delivery across backend services, web SPAs, and Flutter builds.',
                    'Pengetikan ketat, verifikasi otomatis, dan delivery edge-native lintas layanan backend, web SPA, dan aplikasi Flutter.',
                  )}
                </p>
              </div>
              <div className="pt-2 font-mono text-[11px] text-[#64748B]">
                {pick('12 CORE STANDARDS · ZERO COMPROMISE', '12 STANDAR INTI · KUALITAS TERUKUR')}
              </div>
            </div>

            {/* Right Zero-Gap 1px Hairline Matrix */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border-t border-l border-[#1A2232]">
                {[
                  { name: 'Go 1.24', role: 'Backend Core' },
                  { name: 'React 19', role: 'UI Runtime' },
                  { name: 'TypeScript', role: 'Strict Types' },
                  { name: 'Flutter', role: 'Cross-Mobile' },
                  { name: 'PostgreSQL', role: 'Relational DB' },
                  { name: 'Cloudflare', role: 'Edge Workers' },
                  { name: 'MinIO / S3', role: 'Object Store' },
                  { name: 'Vitest', role: 'Unit Gates' },
                  { name: 'GSAP', role: 'Motion Engine' },
                  { name: 'Tailwind v4', role: 'Design Tokens' },
                  { name: 'GitHub CI', role: 'Auto Checks' },
                  { name: 'WCAG AA', role: 'Accessibility' },
                ].map((cell) => (
                  <div
                    key={cell.name}
                    className="group border-r border-b border-[#1A2232] bg-[#070B12] px-4 py-6 sm:px-5 sm:py-7 transition-colors duration-200 hover:bg-[#0D1422] flex flex-col items-center justify-center text-center"
                  >
                    <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight text-white/60 transition-colors duration-200 group-hover:text-white">
                      {cell.name}
                    </span>
                    <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 transition-colors duration-200 group-hover:text-[#22D3EE]">
                      {cell.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
