import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle,
  DownloadSimple,
  FilePdf,
  GithubLogo,
  Printer,
  X,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { CASE_STUDIES, EXPERIENCES, PROFILE } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CvPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPreviewModal({ open, onClose }: CvPreviewModalProps) {
  const { pick } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevActiveRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      if (prevActiveRef.current?.isConnected) {
        prevActiveRef.current.focus({ preventScroll: true });
        prevActiveRef.current = null;
      }
      return undefined;
    }

    prevActiveRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const rafId = requestAnimationFrame(() => closeBtnRef.current?.focus({ preventScroll: true }));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cv-modal-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[72] flex items-center justify-center bg-[#04070D]/82 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            key="cv-modal-dialog"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.14, ease: 'easeOut' } }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 380, damping: 32 }
            }
            className="flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0B121E] text-[#F3F6FA] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0E1522] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2.5">
                <FilePdf size={20} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                <div>
                  <h2 id="cv-modal-title" className="font-display text-base font-bold text-[#F3F6FA]">
                    {PROFILE.fullName} — {pick('Curriculum Vitae', 'Daftar Riwayat Hidup (CV)')}
                  </h2>
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    ATS-Friendly A4 PDF • {PROFILE.cvFilename}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#CBD5E1] hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
                >
                  <Printer size={14} weight="bold" aria-hidden="true" />
                  <span className="hidden sm:inline">{pick('Print', 'Cetak')}</span>
                </button>

                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFilename}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#22D3EE] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#070B12] hover:bg-[#38E0F8]"
                >
                  <DownloadSimple size={14} weight="bold" aria-hidden="true" />
                  <span>{pick('Download PDF', 'Unduh PDF')}</span>
                </a>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={pick('Close CV preview', 'Tutup pratinjau CV')}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-[#22D3EE]/60 hover:text-white"
                >
                  <span>{pick('Close', 'Tutup')}</span>
                  <X size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Paper Preview Body */}
            <div className="overflow-y-auto overscroll-contain bg-[#070B12] p-4 sm:p-7">
              <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-[#0F172A] shadow-xl space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#070B12] pb-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#070B12]">
                      {PROFILE.fullName}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#0E7490]">
                      {pick(PROFILE.role, PROFILE.roleId)}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-[#334155] sm:text-right space-y-0.5">
                    <div>{PROFILE.location}</div>
                    <div>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#0E7490] hover:underline"
                      >
                        <GithubLogo size={13} weight="bold" aria-hidden="true" />
                        github.com/rizaadev
                      </a>
                    </div>
                    <div>{PROFILE.email}</div>
                    <div>WhatsApp: {PROFILE.whatsappNumber}</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E7490] border-b border-slate-200 pb-1.5">
                    {pick('Summary', 'Ringkasan Profil')}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                    {pick(PROFILE.subheadline, PROFILE.subheadlineId)}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E7490] border-b border-slate-200 pb-1.5">
                    {pick('Selected Repositories & Builds', 'Proyek & Repositori Pilihan')}
                  </h4>
                  <div className="mt-3 space-y-3">
                    {CASE_STUDIES.slice(0, 4).map((cs) => (
                      <div key={cs.id} className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#070B12]">
                            {cs.title} — {pick(cs.subtitle, cs.subtitleId)}
                          </span>
                          <span className="font-mono text-[10px] text-[#475569]">
                            {cs.stack.slice(0, 4).join(' · ')}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#334155]">
                          {pick(cs.summary, cs.summaryId)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E7490] border-b border-slate-200 pb-1.5">
                    {pick('Experience Tracks', 'Pengalaman & Jalur Rekayasa')}
                  </h4>
                  <div className="mt-3 space-y-3">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#070B12]">
                            {pick(exp.role, exp.roleId)} · <span className="text-[#0E7490]">{exp.company}</span>
                          </span>
                          <span className="font-mono text-[10px] text-[#475569]">{exp.period}</span>
                        </div>
                        <ul className="mt-1.5 space-y-1">
                          {pick(exp.highlights, exp.highlightsId)
                            .slice(0, 2)
                            .map((hl) => (
                              <li key={hl} className="flex items-start gap-2 text-xs text-[#334155]">
                                <CheckCircle size={13} weight="fill" className="mt-0.5 shrink-0 text-[#059669]" aria-hidden="true" />
                                <span>{hl}</span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
