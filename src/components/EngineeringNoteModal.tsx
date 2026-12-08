import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from 'sonner';
import {
  ArrowUpRight,
  BookOpenText,
  Check,
  GithubLogo,
  LinkSimple,
  X,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { EngineeringNote } from '../types/portfolio';
import { CodeHighlightBlock } from './CodeHighlightBlock';

interface EngineeringNoteModalProps {
  note: EngineeringNote | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function EngineeringNoteModal({ note, onClose }: EngineeringNoteModalProps) {
  const { pick } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevActiveRef = useRef<HTMLElement | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    setLinkCopied(false);
  }, [note?.id]);

  useEffect(() => {
    if (!note) {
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
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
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
  }, [note, onClose]);

  const handleCopyLink = async () => {
    if (!note) return;
    const url = new URL(window.location.href);
    url.searchParams.delete('case');
    url.searchParams.set('note', note.id);
    const shareUrl = url.toString();
    try {
      await navigator.clipboard?.writeText(shareUrl);
      setLinkCopied(true);
      toast.success(pick('Note link copied', 'Tautan catatan disalin'), {
        description: `?note=${note.id}`,
      });
      window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      toast.info(shareUrl);
    }
  };

  return (
    <AnimatePresence>
      {note && (
        <motion.div
          key="note-modal-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[72] flex items-center justify-center bg-[#04070D]/82 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            key="note-modal-dialog"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="note-modal-title"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 380, damping: 32 }
            }
            className="flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0B121E] text-[#F3F6FA] shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0E1522] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2.5 font-mono text-xs">
                <BookOpenText size={16} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                <span className="font-semibold text-[#22D3EE]">{note.code}</span>
                <span className="text-slate-600">/</span>
                <span className="text-[#94A3B8]">{pick(note.readTime, note.readTimeId)}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
                >
                  {linkCopied ? (
                    <>
                      <Check size={13} weight="bold" className="text-emerald-400" aria-hidden="true" />
                      <span>{pick('Copied', 'Disalin')}</span>
                    </>
                  ) : (
                    <>
                      <LinkSimple size={13} weight="bold" aria-hidden="true" />
                      <span className="hidden sm:inline">{pick('Copy Link', 'Salin Link')}</span>
                    </>
                  )}
                </button>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={pick('Close engineering note', 'Tutup catatan teknis')}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-[#22D3EE]/60 hover:text-white"
                >
                  <span>{pick('Close', 'Tutup')}</span>
                  <X size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Reader Content */}
            <div className="overflow-y-auto overscroll-contain p-5 sm:p-8 space-y-6">
              <div>
                <h2
                  id="note-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F6FA] leading-[1.15]"
                >
                  {pick(note.title, note.titleId)}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                  {pick(note.excerpt, note.excerptId)}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#22D3EE]/25 bg-[#22D3EE]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#22D3EE]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-5">
                {note.sections.map((section) => (
                  <div
                    key={section.heading}
                    className="rounded-2xl border border-white/[0.08] bg-[#070B12]/75 p-4 sm:p-5"
                  >
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#F3F6FA]">
                      {pick(section.heading, section.headingId)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {pick(section.body, section.bodyId)}
                    </p>
                  </div>
                ))}
              </div>

              <CodeHighlightBlock
                filename={note.codeSnippet.filename}
                language={note.codeSnippet.language}
                summary={pick(note.codeSnippet.summary, note.codeSnippet.summaryId)}
                code={note.codeSnippet.code}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="font-mono text-xs text-[#94A3B8]">
                  {pick('Implementation reference on GitHub', 'Referensi implementasi di GitHub')}
                </span>
                <a
                  href={note.relatedRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#22D3EE] px-4 py-2 font-mono text-xs font-semibold text-[#070B12] hover:bg-[#38E0F8] transition-colors"
                >
                  <GithubLogo size={14} weight="bold" aria-hidden="true" />
                  <span>{pick('Inspect Repository', 'Lihat Repositori')}</span>
                  <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
