import { useEffect, useRef } from 'react';
import { Command } from 'cmdk';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from 'sonner';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Compass,
  Copy,
  FilePdf,
  FolderOpen,
  GithubLogo,
  Globe,
  LinkedinLogo,
  MagnifyingGlass,
  TerminalWindow,
  WhatsappLogo,
  X,
} from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { CASE_STUDIES, ENGINEERING_NOTES, NAV_ITEMS, PROFILE } from '../data/portfolioData';
import type { SectionId } from '../types/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (id: SectionId) => void;
  onOpenProject: (projectId: string) => void;
  onOpenNote: (noteId: string) => void;
  onOpenCv: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onNavigate,
  onOpenProject,
  onOpenNote,
  onOpenCv,
}: CommandPaletteProps) {
  const { lang, toggleLang, pick } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const rafId = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(rafId);
  }, [open]);

  const handleCopyEmail = async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard?.writeText(PROFILE.email);
      toast.success(pick('Email copied to clipboard', 'Email disalin ke clipboard'), {
        description: PROFILE.email,
      });
    } catch {
      toast.info(`Direct email: ${PROFILE.email}`);
    }
  };

  const handleToggleLanguage = () => {
    const nextLabel = lang === 'id' ? 'English' : 'Bahasa Indonesia';
    toggleLang();
    onOpenChange(false);
    toast.success(`Language switched to ${nextLabel}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmdk-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
          onClick={() => onOpenChange(false)}
          className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-[#04070D]/75 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            key="cmdk-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation command palette"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 420, damping: 32 }
            }
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#22D3EE]/30 bg-[#0B121F]/95 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            <Command label="Command Menu" className="w-full">
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                <MagnifyingGlass
                  size={18}
                  weight="bold"
                  className="shrink-0 text-[#22D3EE]"
                  aria-hidden="true"
                />
                <Command.Input
                  ref={inputRef}
                  placeholder={pick(
                    'Jump to a section, inspect a case study, open CV, or switch language...',
                    'Lompat ke bagian, buka studi kasus, pratinjau CV, atau ganti bahasa...',
                  )}
                  className="w-full bg-transparent text-sm text-[#F3F6FA] placeholder:text-[#94A3B8] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close command palette"
                  className="cursor-pointer inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/[0.05] px-2 py-1 font-mono text-[10px] text-[#CBD5E1] hover:border-[#22D3EE]/50 hover:text-[#F3F6FA]"
                >
                  <span>ESC</span>
                  <X size={12} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <Command.List className="max-h-[58vh] overflow-y-auto overscroll-contain p-2">
                <Command.Empty className="py-8 text-center font-mono text-xs text-[#94A3B8]">
                  {pick('No matching results found.', 'Tidak ada hasil yang cocok.')}
                </Command.Empty>

                <Command.Group heading={pick('Sections', 'Bagian Halaman')}>
                  {NAV_ITEMS.map((item) => (
                    <Command.Item
                      key={item.id}
                      value={`${item.code} ${item.label} ${item.labelId} section`}
                      onSelect={() => {
                        onOpenChange(false);
                        onNavigate(item.id);
                      }}
                      className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Compass size={16} className="shrink-0 text-[#22D3EE]" aria-hidden="true" />
                        <span className="font-mono text-[11px] text-[#22D3EE]">{item.code}</span>
                        <span className="font-medium text-[#F3F6FA]">
                          {pick(item.label, item.labelId)}
                        </span>
                      </span>
                      <ArrowRight size={14} className="shrink-0 text-[#94A3B8]" aria-hidden="true" />
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Separator className="my-1.5 h-px bg-white/[0.08]" />

                <Command.Group heading={pick('Inspect Case Studies', 'Inspeksi Studi Kasus')}>
                  {CASE_STUDIES.map((study) => (
                    <Command.Item
                      key={study.id}
                      value={`${study.title} ${study.subtitle} ${study.subtitleId} ${study.stack.join(' ')}`}
                      onSelect={() => {
                        onOpenChange(false);
                        onOpenProject(study.id);
                      }}
                      className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <FolderOpen
                          size={16}
                          weight="duotone"
                          style={{ color: study.accent }}
                          className="shrink-0"
                          aria-hidden="true"
                        />
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-[#F3F6FA]">
                            {study.title}
                          </span>
                          <span className="block truncate font-mono text-[11px] text-[#94A3B8]">
                            {pick(study.subtitle, study.subtitleId)}
                          </span>
                        </span>
                      </span>
                      <span
                        className="shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold"
                        style={{
                          backgroundColor: `${study.accent}1A`,
                          color: study.accent,
                        }}
                      >
                        {study.heroMetric}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Separator className="my-1.5 h-px bg-white/[0.08]" />

                <Command.Group heading={pick('Engineering Notes', 'Catatan Teknis')}>
                  {ENGINEERING_NOTES.map((note) => (
                    <Command.Item
                      key={note.id}
                      value={`${note.code} ${note.title} ${note.titleId} ${note.tags.join(' ')}`}
                      onSelect={() => {
                        onOpenChange(false);
                        onOpenNote(note.id);
                      }}
                      className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <BookOpenText size={16} className="shrink-0 text-[#22D3EE]" aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-[#F3F6FA]">
                            {pick(note.title, note.titleId)}
                          </span>
                          <span className="block truncate font-mono text-[11px] text-[#94A3B8]">
                            {note.code} · {note.tags.join(' / ')}
                          </span>
                        </span>
                      </span>
                      <ArrowRight size={14} className="shrink-0 text-[#94A3B8]" aria-hidden="true" />
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Separator className="my-1.5 h-px bg-white/[0.08]" />

                <Command.Group heading={pick('Quick Actions', 'Aksi Cepat')}>
                  <Command.Item
                    value="preview download cv resume pdf"
                    onSelect={() => {
                      onOpenChange(false);
                      onOpenCv();
                    }}
                    className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <FilePdf size={16} className="text-[#22D3EE]" aria-hidden="true" />
                      <span className="font-medium text-[#F3F6FA]">
                        {pick('Preview & Download CV (PDF)', 'Pratinjau & Unduh CV (PDF)')}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-[#94A3B8]">A4 PDF</span>
                  </Command.Item>

                  <Command.Item
                    value="switch language bahasa indonesia english id en"
                    onSelect={handleToggleLanguage}
                    className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <Globe size={16} className="text-[#10B981]" aria-hidden="true" />
                      <span className="font-medium text-[#F3F6FA]">
                        {lang === 'id'
                          ? 'Switch Language → English (EN)'
                          : 'Ganti Bahasa → Bahasa Indonesia (ID)'}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-[#22D3EE]">{lang.toUpperCase()}</span>
                  </Command.Item>

                  <Command.Item
                    value="copy email contact rija"
                    onSelect={handleCopyEmail}
                    className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <Copy size={16} className="text-[#10B981]" aria-hidden="true" />
                      <span className="font-medium text-[#F3F6FA]">
                        {pick(`Copy Email (${PROFILE.email})`, `Salin Email (${PROFILE.email})`)}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-[#94A3B8]">Clipboard</span>
                  </Command.Item>

                  <Command.Item
                    value="start project brief composer contact whatsapp"
                    onSelect={() => {
                      onOpenChange(false);
                      onNavigate('contact');
                    }}
                    className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <TerminalWindow size={16} className="text-[#22D3EE]" aria-hidden="true" />
                      <span className="font-medium text-[#F3F6FA]">
                        {pick('Open Project Brief Composer', 'Buka Penyusun Project Brief')}
                      </span>
                    </span>
                    <ArrowRight size={14} className="text-[#94A3B8]" aria-hidden="true" />
                  </Command.Item>

                  <Command.Item
                    value="whatsapp chat direct contact"
                    onSelect={() => {
                      onOpenChange(false);
                      window.open(PROFILE.whatsappUrlBase, '_blank', 'noopener,noreferrer');
                    }}
                    className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <WhatsappLogo size={16} weight="fill" className="text-[#10B981]" aria-hidden="true" />
                      <span className="font-medium text-[#F3F6FA]">
                        {pick(`Chat on WhatsApp (${PROFILE.whatsappNumber})`, `Chat WhatsApp (${PROFILE.whatsappNumber})`)}
                      </span>
                    </span>
                    <ArrowUpRight size={14} className="text-[#94A3B8]" aria-hidden="true" />
                  </Command.Item>

                  <Command.Item
                    value="github profile repositories rizaadev"
                    onSelect={() => {
                      onOpenChange(false);
                      window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
                    }}
                    className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <GithubLogo size={16} className="text-[#22D3EE]" aria-hidden="true" />
                      <span className="font-medium text-[#F3F6FA]">
                        Open GitHub ({PROFILE.githubHandle})
                      </span>
                    </span>
                    <ArrowUpRight size={14} className="text-[#94A3B8]" aria-hidden="true" />
                  </Command.Item>

                  <Command.Item
                    value="linkedin profile"
                    onSelect={() => {
                      onOpenChange(false);
                      window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
                    }}
                    className="cursor-pointer flex items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-[#CBD5E1] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <LinkedinLogo size={16} className="text-[#22D3EE]" aria-hidden="true" />
                      <span className="font-medium text-[#F3F6FA]">Open LinkedIn (in/rija-dev)</span>
                    </span>
                    <ArrowUpRight size={14} className="text-[#94A3B8]" aria-hidden="true" />
                  </Command.Item>
                </Command.Group>
              </Command.List>

              <div className="flex items-center justify-between border-t border-white/10 bg-[#070B12]/90 px-4 py-2.5 font-mono text-[10px] text-[#94A3B8]">
                <span>↑↓ Navigate • ↵ Select</span>
                <span className="text-[#22D3EE]">rija.dev // Command Deck</span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
