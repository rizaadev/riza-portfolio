import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChartBar,
  Check,
  CheckCircle,
  Code,
  Cpu,
  Desktop,
  DeviceMobile,
  GitBranch,
  GithubLogo,
  LinkSimple,
  LockSimple,
  Scales,
  WifiHigh,
  X,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from 'sonner';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { CaseStudy } from '../types/portfolio';
import { CodeHighlightBlock } from './CodeHighlightBlock';

interface ProjectDetailModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onSelectAdjacent: (dir: -1 | 1) => void;
}

type InspectorTab = 'web' | 'mobile' | 'code';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const candidates = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return candidates.filter((el) => {
    if (el.hasAttribute('disabled')) return false;
    if (el.getAttribute('aria-hidden') === 'true') return false;
    return el.getClientRects().length > 0;
  });
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectAdjacent,
}: ProjectDetailModalProps) {
  const { pick } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef<boolean>(false);

  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('web');
  const [navDirection, setNavDirection] = useState<-1 | 1>(1);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (project) {
      setInspectorTab(project.category === 'mobile' ? 'mobile' : 'web');
      setLinkCopied(false);
    }
  }, [project?.id, project?.category]);

  useEffect(() => {
    const isOpen = project !== null;

    if (isOpen && !wasOpenRef.current) {
      previousActiveElementRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      wasOpenRef.current = true;

      const rafId = requestAnimationFrame(() => {
        if (closeButtonRef.current) {
          closeButtonRef.current.focus({ preventScroll: true });
        } else if (dialogRef.current) {
          dialogRef.current.focus({ preventScroll: true });
        }
      });

      return () => cancelAnimationFrame(rafId);
    }

    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      const targetToRestore = previousActiveElementRef.current;
      previousActiveElementRef.current = null;
      if (targetToRestore && targetToRestore.isConnected) {
        targetToRestore.focus({ preventScroll: true });
      }
    }

    return undefined;
  }, [project]);

  useEffect(() => {
    if (!project || !wasOpenRef.current) return undefined;

    const ensureFocusInsideDialog = () => {
      const dialogEl = dialogRef.current;
      if (!dialogEl) return;
      if (!dialogEl.contains(document.activeElement)) {
        if (closeButtonRef.current) {
          closeButtonRef.current.focus({ preventScroll: true });
        } else {
          dialogEl.focus({ preventScroll: true });
        }
      }
    };

    ensureFocusInsideDialog();
    const rafId = requestAnimationFrame(ensureFocusInsideDialog);
    return () => cancelAnimationFrame(rafId);
  }, [project?.id]);

  useEffect(() => {
    return () => {
      if (wasOpenRef.current && previousActiveElementRef.current?.isConnected) {
        previousActiveElementRef.current.focus({ preventScroll: true });
      }
      wasOpenRef.current = false;
      previousActiveElementRef.current = null;
    };
  }, []);

  const stepProject = (dir: -1 | 1) => {
    setNavDirection(dir);
    onSelectAdjacent(dir);
  };

  const handleCopyDeepLink = async () => {
    if (!project) return;
    const url = new URL(window.location.href);
    url.searchParams.set('case', project.id);
    const shareUrl = url.toString();
    try {
      await navigator.clipboard?.writeText(shareUrl);
      setLinkCopied(true);
      toast.success(pick('Direct case link copied', 'Link langsung studi kasus disalin'), {
        description: `?case=${project.id}`,
      });
      window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      toast.info(shareUrl);
    }
  };

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setNavDirection(-1);
        onSelectAdjacent(-1);
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setNavDirection(1);
        onSelectAdjacent(1);
        return;
      }

      if (event.key === 'Tab') {
        const dialogEl = dialogRef.current;
        if (!dialogEl) return;

        const focusables = getFocusableElements(dialogEl);
        if (focusables.length === 0) {
          event.preventDefault();
          dialogEl.focus();
          return;
        }

        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        const activeEl = document.activeElement;

        if (!dialogEl.contains(activeEl)) {
          event.preventDefault();
          (event.shiftKey ? lastEl : firstEl).focus();
          return;
        }

        if (event.shiftKey) {
          if (activeEl === firstEl || activeEl === dialogEl) {
            event.preventDefault();
            lastEl.focus();
          }
        } else if (activeEl === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectAdjacent]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-detail-backdrop"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070D]/82 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            key="project-detail-dialog"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-modal-title"
            tabIndex={-1}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 14, scale: 0.98 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 380, damping: 32 }
            }
            className="relative flex max-h-[90svh] w-full max-w-5xl flex-col overflow-y-auto overscroll-contain rounded-3xl border border-white/[0.14] bg-[#0B121E] text-alabaster shadow-[0_32px_90px_rgba(0,0,0,0.88)] focus:outline-none"
          >
            <div
              aria-hidden="true"
              className="h-[2px] w-full shrink-0 transition-colors duration-300"
              style={{
                background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
              }}
            />

            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B121E]/95 px-5 py-4 backdrop-blur-md sm:px-8">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <span className="font-semibold" style={{ color: project.accent }}>
                  {project.code}
                </span>
                <span className="text-slate-600" aria-hidden="true">
                  /
                </span>
                <span className="rounded-md border border-white/[0.09] bg-white/[0.04] px-2 py-0.5 text-slate-200">
                  {pick(project.categoryLabel, project.categoryLabelId)}
                </span>
                <span className="text-slate-400">{project.year}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyDeepLink}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                >
                  {linkCopied ? (
                    <>
                      <Check size={14} weight="bold" className="text-emerald-400" aria-hidden="true" />
                      <span>{pick('Link Copied', 'Disalin')}</span>
                    </>
                  ) : (
                    <>
                      <LinkSimple size={14} weight="bold" aria-hidden="true" />
                      <span className="hidden sm:inline">{pick('Copy Link', 'Salin Link')}</span>
                    </>
                  )}
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-400/12 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-400/20"
                  >
                    <span>{pick('Live', 'Demo')}</span>
                    <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-3 py-1.5 font-mono text-xs font-semibold text-[#070B12] transition-colors hover:bg-cyan-300"
                >
                  <GithubLogo size={14} weight="bold" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={pick('Close case study inspector', 'Tutup inspektor studi kasus')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/15 hover:text-alabaster"
                >
                  <span>{pick('Close', 'Tutup')}</span>
                  <X size={15} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modal Main Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: navDirection * 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: navDirection * -14 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8 p-5 sm:p-8"
              >
                {/* Hero Summary & Metric */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-8">
                    <h2
                      id="project-detail-modal-title"
                      className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-alabaster"
                    >
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-base sm:text-lg font-medium text-cyan-300">
                      {pick(project.subtitle, project.subtitleId)}
                    </p>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                      {pick(project.summary, project.summaryId)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.platformTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="lg:col-span-4 rounded-2xl border border-white/[0.1] bg-[#070B12] p-5"
                    style={{
                      backgroundImage: `radial-gradient(circle at 90% 10%, ${project.surfaceTint}, transparent 65%)`,
                    }}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {pick('Core Focus', 'Sorotan Utama')}
                    </p>
                    <p
                      className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight"
                      style={{ color: project.accent }}
                    >
                      {project.heroMetric}
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      {pick(project.heroMetricLabel, project.heroMetricLabelId)}
                    </p>
                    <p className="mt-3 border-t border-white/[0.08] pt-3 font-mono text-[11px] text-slate-400">
                      {pick('Role', 'Peran')}:{' '}
                      <span className="text-slate-200">{pick(project.role, project.roleId)}</span>
                    </p>
                  </div>
                </div>

                {/* Interactive Web / Mobile / Code Inspector */}
                <div className="rounded-2xl border border-white/[0.09] bg-[#070B12] p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                    <div className="flex items-center gap-2">
                      <Cpu size={16} style={{ color: project.accent }} aria-hidden="true" />
                      <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
                        {pick('Interactive Preview & Contract Inspector', 'Inspektor Pratinjau & Kontrak Kode')}
                      </span>
                    </div>

                    <div
                      role="group"
                      aria-label="Toggle modal preview between Web, Mobile, and Code"
                      className="inline-flex flex-wrap items-center rounded-xl border border-white/[0.1] bg-[#0B121E] p-1"
                    >
                      {(
                        [
                          { id: 'web' as const, label: 'Web', icon: Desktop },
                          { id: 'mobile' as const, label: 'Mobile', icon: DeviceMobile },
                          { id: 'code' as const, label: pick('Code & Contract', 'Kode & Kontrak'), icon: Code },
                        ] as const
                      ).map((option) => {
                        const isSelected = inspectorTab === option.id;
                        const Icon = option.icon;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setInspectorTab(option.id)}
                            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                              isSelected
                                ? 'text-[#070B12] font-semibold'
                                : 'text-slate-300 hover:text-alabaster'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="modal-viewport-pill"
                                transition={
                                  prefersReducedMotion
                                    ? { duration: 0 }
                                    : { type: 'spring', stiffness: 450, damping: 34 }
                                }
                                className="absolute inset-0 rounded-lg bg-cyan-400"
                                aria-hidden="true"
                              />
                            )}
                            <Icon size={14} weight="bold" className="relative z-10" aria-hidden="true" />
                            <span className="relative z-10">{option.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5">
                    <AnimatePresence mode="wait" initial={false}>
                      {inspectorTab === 'web' && (
                        <motion.div
                          key="modal-web"
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                          className="rounded-2xl border border-white/[0.1] bg-[#0E1625] overflow-hidden"
                        >
                          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#131D30] px-4 py-2.5">
                            <div className="flex items-center gap-1.5" aria-hidden="true">
                              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B4A]/70" />
                              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/70" />
                              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/70" />
                            </div>
                            <div className="flex min-w-0 flex-1 items-center justify-center">
                              <div className="flex max-w-full items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#070B12] px-3 py-1 font-mono text-xs text-slate-300 truncate">
                                <LockSimple size={12} weight="bold" className="shrink-0 text-emerald-400" />
                                <span className="truncate">{project.mockup.domain}</span>
                              </div>
                            </div>
                            <span
                              className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
                              style={{
                                backgroundColor: `${project.mockup.accentColor}1A`,
                                color: project.mockup.accentColor,
                              }}
                            >
                              {project.mockup.statusLabel}
                            </span>
                          </div>

                          <div className="p-4 sm:p-6 space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {project.mockup.kpis.map((kpi) => (
                                <div
                                  key={kpi.label}
                                  className="rounded-xl border border-white/[0.08] bg-[#070B12]/75 p-3.5"
                                >
                                  <p className="font-mono text-[11px] text-slate-400">{kpi.label}</p>
                                  <div className="mt-1 flex items-baseline justify-between gap-2">
                                    <span className="font-display text-xl font-bold text-alabaster">
                                      {kpi.value}
                                    </span>
                                    <span
                                      className="font-mono text-xs"
                                      style={{ color: project.mockup.accentColor }}
                                    >
                                      {kpi.delta}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                              {project.mockup.modules.map((mod) => (
                                <div
                                  key={mod.title}
                                  className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <p className="text-sm font-semibold text-alabaster">{mod.title}</p>
                                    <span
                                      className="rounded px-2 py-0.5 font-mono text-[10px]"
                                      style={{
                                        backgroundColor: `${project.mockup.accentColor}1A`,
                                        color: project.mockup.accentColor,
                                      }}
                                    >
                                      {mod.state}
                                    </span>
                                  </div>
                                  <p className="mt-1.5 font-mono text-xs text-slate-400">
                                    {mod.subtitle}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {inspectorTab === 'mobile' && (
                        <motion.div
                          key="modal-mobile"
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                          className="flex flex-col items-center justify-center gap-6 md:flex-row"
                        >
                          <div className="w-full max-w-[300px] rounded-[28px] border-2 border-white/[0.16] bg-[#0A101C] p-3 shadow-2xl">
                            <div className="flex items-center justify-between px-2 pb-2 font-mono text-[10px] text-slate-300">
                              <span>9:41</span>
                              <span aria-hidden="true" className="h-3.5 w-16 rounded-full bg-[#04070C]" />
                              <span className="inline-flex items-center gap-1 text-emerald-400">
                                <WifiHigh size={11} weight="bold" />
                                <span>5G</span>
                              </span>
                            </div>

                            <div className="rounded-[20px] border border-white/[0.08] bg-[#101829] p-4">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                                {project.mockup.appName}
                              </p>
                              <p className="mt-0.5 font-display text-base font-bold text-alabaster">
                                {project.mockup.mobileScreenTitle}
                              </p>

                              <div className="mt-3 grid grid-cols-2 gap-2">
                                {project.mockup.kpis.slice(0, 2).map((kpi) => (
                                  <div
                                    key={kpi.label}
                                    className="rounded-lg border border-white/[0.07] bg-[#070B12]/80 p-2.5"
                                  >
                                    <p className="font-mono text-[10px] text-slate-400">{kpi.label}</p>
                                    <p className="mt-0.5 font-display text-sm font-bold text-alabaster">
                                      {kpi.value}
                                    </p>
                                  </div>
                                ))}
                              </div>

                              <div className="mt-3 space-y-2">
                                {project.mockup.modules.map((mod) => (
                                  <div
                                    key={mod.title}
                                    className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-2"
                                  >
                                    <div className="min-w-0">
                                      <p className="truncate text-xs font-medium text-slate-100">{mod.title}</p>
                                      <p className="truncate font-mono text-[10px] text-slate-400">{mod.subtitle}</p>
                                    </div>
                                    <span
                                      className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px]"
                                      style={{
                                        backgroundColor: `${project.mockup.accentColor}1A`,
                                        color: project.mockup.accentColor,
                                      }}
                                    >
                                      {mod.state}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              <div
                                className="mt-3.5 flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#070B12]"
                                style={{ backgroundColor: project.mockup.accentColor }}
                              >
                                <span>{project.mockup.mobileActionLabel}</span>
                                <ArrowRight size={14} weight="bold" aria-hidden="true" />
                              </div>
                            </div>
                          </div>

                          <div className="w-full max-w-sm space-y-3">
                            <div className="rounded-xl border border-white/[0.08] bg-[#0E1625] p-4">
                              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                                {pick('Mobile Runtime Highlights', 'Sorotan Runtime Mobile')}
                              </p>
                              <p className="mt-1.5 text-sm text-slate-200">{project.mockup.statusLabel}</p>
                              <p className="mt-1 text-xs text-slate-400">
                                {pick(
                                  'Built for responsive touch ergonomics, clear hierarchy, and smooth 60fps frames.',
                                  'Dirancang untuk ergonomi sentuhan responsif, hierarki jelas, dan kelancaran 60fps.',
                                )}
                              </p>
                            </div>
                            <div className="rounded-xl border border-white/[0.08] bg-[#0E1625] p-4">
                              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                                {pick('Repository Source', 'Kode Sumber GitHub')}
                              </p>
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold hover:underline"
                                style={{ color: project.mockup.accentColor }}
                              >
                                <GithubLogo size={14} weight="bold" aria-hidden="true" />
                                <span className="truncate">{project.githubUrl.replace('https://', '')}</span>
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {inspectorTab === 'code' && (
                        <motion.div
                          key="modal-code"
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                        >
                          <CodeHighlightBlock
                            filename={project.codeSnippet.filename}
                            language={project.codeSnippet.language}
                            summary={pick(project.codeSnippet.summary, project.codeSnippet.summaryId)}
                            code={project.codeSnippet.code}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Architecture Flow Diagram */}
                  <div className="mt-5 border-t border-white/[0.08] pt-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      <GitBranch size={14} style={{ color: project.accent }} aria-hidden="true" />
                      <span>{pick('System Data & Execution Flow', 'Alur Data & Eksekusi Sistem')}</span>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {project.mockup.architectureFlow.map((step, index) => (
                        <div
                          key={step}
                          className="relative flex items-center justify-between gap-2 rounded-xl border border-white/[0.09] bg-[#0B121E] px-3.5 py-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="font-mono text-xs font-bold shrink-0"
                              style={{ color: project.accent }}
                            >
                              0{index + 1}
                            </span>
                            <span className="truncate font-mono text-xs font-medium text-slate-100">
                              {step}
                            </span>
                          </div>
                          {index < project.mockup.architectureFlow.length - 1 && (
                            <ArrowRight
                              size={14}
                              className="hidden sm:block shrink-0 text-slate-500"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Before vs. After Visual Impact Bars */}
                <div className="rounded-2xl border border-white/[0.09] bg-[#070B12]/80 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2">
                      <ChartBar size={17} weight="duotone" style={{ color: project.accent }} aria-hidden="true" />
                      <h3 className="font-display text-lg font-bold text-alabaster">
                        {pick('Before vs. After Architecture Impact', 'Perbandingan Dampak Sebelum vs. Sesudah')}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {pick('Architectural Shift', 'Peningkatan Arsitektur')}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {project.beforeAfter.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-white/[0.08] bg-[#0B121E] p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-alabaster">
                            {pick(metric.label, metric.labelId)}
                          </span>
                          <span
                            className="rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold"
                            style={{
                              backgroundColor: `${project.accent}1A`,
                              color: project.accent,
                            }}
                          >
                            {metric.improvementTag}
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          <div>
                            <div className="flex items-center justify-between font-mono text-[11px] text-slate-400 mb-1">
                              <span>{pick('Before', 'Sebelum')}</span>
                              <span>{metric.beforeLabel}</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                              <motion.div
                                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: 'easeOut' }}
                                style={{ width: `${metric.beforePct}%` }}
                                className="h-full origin-left rounded-full bg-slate-500/75"
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between font-mono text-[11px] text-slate-200 mb-1">
                              <span style={{ color: project.accent }}>{pick('After', 'Sesudah')}</span>
                              <span className="font-semibold">{metric.afterLabel}</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                              <motion.div
                                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.7,
                                  delay: prefersReducedMotion ? 0 : 0.1,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                style={{
                                  width: `${metric.afterPct}%`,
                                  backgroundColor: project.accent,
                                }}
                                className="h-full origin-left rounded-full"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Engineering Trade-offs (Problem -> Constraint -> Decision -> Result) */}
                <div className="rounded-2xl border border-white/[0.09] bg-[#070B12]/80 p-5 sm:p-6">
                  <div className="flex items-center gap-2 pb-4 border-b border-white/[0.08]">
                    <Scales size={17} weight="duotone" style={{ color: project.accent }} aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-alabaster">
                      {pick('Engineering Trade-offs', 'Pertimbangan & Trade-off Engineering')}
                    </h3>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        step: '01',
                        title: pick('Problem', 'Masalah'),
                        body: pick(project.tradeOff.problem, project.tradeOff.problemId),
                        color: '#94A3B8',
                      },
                      {
                        step: '02',
                        title: pick('Constraint', 'Batasan'),
                        body: pick(project.tradeOff.constraint, project.tradeOff.constraintId),
                        color: '#FF6B4A',
                      },
                      {
                        step: '03',
                        title: pick('Decision', 'Keputusan'),
                        body: pick(project.tradeOff.decision, project.tradeOff.decisionId),
                        color: '#22D3EE',
                      },
                      {
                        step: '04',
                        title: pick('Result', 'Hasil'),
                        body: pick(project.tradeOff.result, project.tradeOff.resultId),
                        color: '#10B981',
                      },
                    ].map((card) => (
                      <div
                        key={card.step}
                        className="rounded-xl border border-white/[0.08] bg-[#0B121E] p-4"
                      >
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                          <span style={{ color: card.color }} className="font-bold">
                            {card.step}
                          </span>
                          <span className="text-slate-300">{card.title}</span>
                        </div>
                        <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-slate-300">
                          {card.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architecture Notes & Outcomes */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.08] bg-[#070B12]/70 p-5">
                    <h3 className="font-display text-lg font-bold text-alabaster">
                      {pick('Architecture & Engineering Decisions', 'Keputusan Arsitektur & Rekayasa')}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {pick(project.architectureNotes, project.architectureNotesId).map((note) => (
                        <li key={note} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: project.accent }}
                          />
                          <span className="leading-relaxed">{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-[#070B12]/70 p-5">
                    <h3 className="font-display text-lg font-bold text-alabaster">
                      {pick('Key Outcomes', 'Hasil Utama')}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {pick(project.outcomes, project.outcomesId).map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <CheckCircle
                            size={18}
                            weight="fill"
                            className="mt-0.5 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Stack Strip */}
                <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-5">
                  <span className="mr-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                    {pick('Production Stack:', 'Stack Teknologi:')}
                  </span>
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.09] bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Sticky Bottom Navigation Bar */}
            <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0B121E]/95 px-5 py-3.5 backdrop-blur-md sm:px-8">
              <button
                type="button"
                onClick={() => stepProject(-1)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/10 hover:text-alabaster"
              >
                <ArrowLeft size={15} weight="bold" aria-hidden="true" />
                <span>{pick('Previous Case', 'Sebelumnya')}</span>
              </button>

              <p className="hidden md:block font-mono text-[11px] text-slate-400">
                <span className="text-slate-200">←</span> / <span className="text-slate-200">→</span>{' '}
                {pick('switch projects', 'ganti proyek')} •{' '}
                <span className="text-slate-200">Esc</span> {pick('close', 'tutup')}
              </p>

              <button
                type="button"
                onClick={() => stepProject(1)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/10 hover:text-alabaster"
              >
                <span>{pick('Next Case', 'Berikutnya')}</span>
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
