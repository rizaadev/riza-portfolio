import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  CheckCircle,
  DownloadSimple,
  FilePdf,
  Gauge,
  GraduationCap,
  ShieldCheck,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { CREDENTIALS, EXPERIENCES, PROFILE } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { ExperienceEntry } from '../types/portfolio';
import { SpotlightCard } from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

type ExperienceTrackFilter = 'all' | ExperienceEntry['track'];

interface TrackFilterOption {
  id: ExperienceTrackFilter;
  label: string;
  labelId: string;
}

const TRACK_FILTERS: readonly TrackFilterOption[] = [
  { id: 'all', label: 'All Tracks', labelId: 'Semua Jalur' },
  { id: 'web', label: 'Full-Stack Web', labelId: 'Web Full-Stack' },
  { id: 'mobile', label: 'Mobile Apps', labelId: 'Mobile Apps' },
  { id: 'systems', label: 'Systems & UI', labelId: 'Sistem & UI' },
] as const;

const TRACK_BADGE_STYLES: Record<ExperienceEntry['track'], string> = {
  web: 'border-cyan-700/25 bg-cyan-50 text-cyan-900',
  mobile: 'border-emerald-700/25 bg-emerald-50 text-emerald-900',
  systems: 'border-orange-700/25 bg-orange-50 text-orange-900',
};

const TRACK_ACCENT_HEX: Record<ExperienceEntry['track'], string> = {
  web: '#0E7490',
  mobile: '#059669',
  systems: '#EA580C',
};

const CREDENTIAL_ICONS = [GraduationCap, ShieldCheck, Gauge] as const;

interface ExperienceSectionProps {
  onOpenCv?: () => void;
}

export function ExperienceSection({ onOpenCv }: ExperienceSectionProps) {
  const { pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);

  const [activeTrack, setActiveTrack] = useState<ExperienceTrackFilter>('all');
  const prefersReducedMotion = usePrefersReducedMotion();

  const filteredExperiences =
    activeTrack === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((entry) => entry.track === activeTrack);

  useEffect(() => {
    const timelineEl = timelineRef.current;
    const spineEl = spineRef.current;
    if (!timelineEl || !spineEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(spineEl, { scaleY: 0, transformOrigin: 'top center' });
        gsap.to(spineEl, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineEl,
            start: 'top 76%',
            end: 'bottom 80%',
            scrub: 0.35,
          },
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(spineEl, { scaleY: 1, transformOrigin: 'top center' });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const frameId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frameId);
  }, [activeTrack, prefersReducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="scroll-mt-20 relative z-20 bg-[#EAEFF5] text-[#070B12] border-t border-[#070B12]/10 overflow-x-clip py-24 md:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header & Filter Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0E7490]/25 bg-white px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#0E7490] shadow-xs">
              <Briefcase size={14} weight="bold" aria-hidden="true" />
              {pick('08 // Experience & Engineering Track', '08 // Pengalaman & Standar Engineering')}
            </div>
            <h2
              id="experience-heading"
              className="mt-5 font-display text-3xl font-bold tracking-tight text-[#070B12] sm:text-4xl lg:text-5xl leading-[1.08]"
            >
              {pick('Proven delivery across ', 'Rekam jejak nyata di ')}
              <span className="font-serif-editorial italic font-normal text-[#0E7490]">
                {pick('web platforms & mobile suites', 'web & aplikasi mobile')}
              </span>
              .
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
              {pick(
                'Building multi-tenant Go/TypeScript web platforms, cross-platform Flutter mobile apps, and precision accessible UI systems.',
                'Membangun platform web multi-tenant Go/TypeScript, aplikasi mobile Flutter lintas-platform, dan sistem UI aksesibel.',
              )}
            </p>
          </div>

          <div className="flex flex-col gap-3 items-start lg:items-end">
            <div className="flex flex-wrap items-center gap-2">
              {onOpenCv && (
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-[#070B12] px-4 py-2.5 text-xs font-semibold text-[#F3F6FA] hover:bg-[#131C2D] transition-colors"
                >
                  <FilePdf size={15} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                  <span>{pick('Preview CV', 'Pratinjau CV')}</span>
                </button>
              )}
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-[#070B12]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#070B12] hover:border-[#070B12] transition-colors"
              >
                <DownloadSimple size={15} weight="bold" aria-hidden="true" />
                <span>{pick('Download CV (PDF)', 'Unduh CV (PDF)')}</span>
              </a>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#070B12]/12 bg-white/90 p-1 shadow-xs"
              role="group"
              aria-label="Filter experience by engineering track"
            >
              {TRACK_FILTERS.map((option) => {
                const isActive = activeTrack === option.id;
                const count =
                  option.id === 'all'
                    ? EXPERIENCES.length
                    : EXPERIENCES.filter((item) => item.track === option.id).length;

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveTrack(option.id)}
                    className={`relative cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive ? 'text-[#F3F6FA]' : 'text-[#334155] hover:text-[#070B12]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="experience-track-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-full bg-[#070B12]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{pick(option.label, option.labelId)}</span>
                    <span
                      className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        isActive ? 'bg-[#22D3EE]/20 text-[#22D3EE]' : 'bg-[#F3F6FA] text-[#475569]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div ref={timelineRef} className="relative lg:col-span-7 pl-7 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] rounded-full bg-[#070B12]/12"
            />
            <div
              ref={spineRef}
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#06B6D4] via-[#0E7490] to-[#10B981] shadow-[0_0_12px_rgba(6,182,212,0.5)] will-change-transform"
            />

            <div className="flex flex-col gap-6">
              <AnimatePresence mode="popLayout">
                {filteredExperiences.map((entry, idx) => (
                  <motion.div
                    key={entry.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.26,
                      delay: prefersReducedMotion ? 0 : idx * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] sm:-left-[34px] top-7 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0E7490] bg-[#EAEFF5] shadow-xs"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490]" />
                    </span>

                    <SpotlightCard
                      as="article"
                      variant="light"
                      accentColor={TRACK_ACCENT_HEX[entry.track]}
                      className="rounded-2xl p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#475569]">
                          {entry.period}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${TRACK_BADGE_STYLES[entry.track]}`}
                        >
                          {pick(entry.trackLabel, entry.trackLabelId)}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-[#070B12] sm:text-2xl">
                        {pick(entry.role, entry.roleId)}
                      </h3>
                      <div className="mt-1 text-sm font-semibold text-[#0E7490]">{entry.company}</div>

                      <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                        {pick(entry.summary, entry.summaryId)}
                      </p>

                      <ul className="mt-4 flex flex-col gap-2.5">
                        {pick(entry.highlights, entry.highlightsId).map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1E293B]"
                          >
                            <CheckCircle
                              size={16}
                              weight="fill"
                              className="mt-0.5 shrink-0 text-[#047857]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 pt-4 border-t border-[#070B12]/10 flex flex-wrap gap-1.5">
                        {entry.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#070B12]/10 bg-[#F3F6FA] px-2.5 py-1 font-mono text-xs font-medium text-[#1E293B]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <aside
            aria-label="Engineering foundations and focus"
            className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-24"
          >
            <SpotlightCard variant="light" accentColor="#0E7490" className="rounded-2xl p-6 sm:p-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0E7490]">
                {pick('Disciplines & Quality Standards', 'Disiplin & Standar Kualitas')}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#070B12]">
                {pick('Foundations & Engineering Rigor', 'Fondasi & Ketelitian Teknis')}
              </h3>

              <div className="mt-5 flex flex-col gap-4">
                {CREDENTIALS.map((cred, index) => {
                  const IconComp = CREDENTIAL_ICONS[index % CREDENTIAL_ICONS.length];
                  return (
                    <div
                      key={cred.title}
                      className="rounded-xl border border-[#070B12]/10 bg-[#F3F6FA]/75 p-4 transition-colors hover:border-[#0E7490]/30 hover:bg-white"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#0E7490]/20 bg-white text-[#0E7490]">
                          <IconComp size={18} weight="duotone" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#475569]">
                            {cred.institution} · {cred.period}
                          </div>
                          <h4 className="mt-1 font-display text-base font-bold text-[#070B12]">
                            {pick(cred.title, cred.titleId)}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                            {pick(cred.detail, cred.detailId)}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>

            <SpotlightCard
              variant="dark"
              accentColor="#22D3EE"
              className="rounded-2xl p-6 sm:p-7 text-[#F3F6FA]"
            >
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
                {pick('Core Focus Areas', 'Fokus Engineering Utama')}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {pick(
                  'Every engagement pairs clean product UX with durable engineering practices across client and backend boundaries:',
                  'Setiap kolaborasi memadukan UX produk yang rapi dengan praktik rekayasa solid dari sisi klien hingga server:',
                )}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {pick(PROFILE.engineeringFocusAreas, PROFILE.engineeringFocusAreasId).map((area) => (
                  <li key={area} className="flex items-start gap-2.5 text-sm text-[#F3F6FA]">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </aside>
        </div>
      </div>
    </section>
  );
}
