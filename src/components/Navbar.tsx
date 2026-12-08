import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Command as CommandIcon, FilePdf, Globe, List, X } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import type { SectionId } from '../types/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface NavbarProps {
  onNavigate: (id: SectionId) => void;
  onMobileMenuChange?: (open: boolean) => void;
  onOpenCommand?: () => void;
  onOpenCv?: () => void;
}

const DESKTOP_NAV_ITEMS = NAV_ITEMS.filter((item) => item.id !== 'hero');

export function Navbar({ onNavigate, onMobileMenuChange, onOpenCommand, onOpenCv }: NavbarProps) {
  const { lang, setLang, pick } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const mobileOpenRef = useRef(mobileOpen);
  mobileOpenRef.current = mobileOpen;

  const onMobileMenuChangeRef = useRef(onMobileMenuChange);
  onMobileMenuChangeRef.current = onMobileMenuChange;

  const setDrawerState = useCallback((open: boolean, restoreFocus: boolean) => {
    setMobileOpen(open);
    onMobileMenuChangeRef.current?.(open);

    if (!open && restoreFocus) {
      window.requestAnimationFrame(() => {
        const isDesktop =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(min-width: 1024px)').matches;
        if (!isDesktop) {
          menuButtonRef.current?.focus();
        }
      });
    }
  }, []);

  const handleNavClick = useCallback(
    (id: SectionId) => {
      setActiveSection(id);
      if (mobileOpenRef.current) {
        setDrawerState(false, false);
      }
      onNavigate(id);
    },
    [onNavigate, setDrawerState],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const visibleRatios = new Map<SectionId, number>();
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const resolveActiveSection = () => {
      let bestId: SectionId | null = null;
      let bestRatio = 0;
      for (const id of sectionIds) {
        const ratio = visibleRatios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }
      if (bestId) {
        setActiveSection(bestId);
        return;
      }

      const thresholdY = window.innerHeight * 0.35;
      let fallbackId: SectionId = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          fallbackId = id;
        }
      }
      setActiveSection(fallbackId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        resolveActiveSection();
      },
      { rootMargin: '-20% 0px -50% 0px', threshold: [0, 0.15, 0.35, 0.6] },
    );

    const observedElements: HTMLElement[] = [];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observedElements.push(el);
      }
    }

    return () => {
      observedElements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const rafId = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setDrawerState(false, true);
        return;
      }

      if (event.key === 'Tab') {
        const drawerEl = drawerRef.current;
        if (!drawerEl) return;

        const focusables = Array.from(
          drawerEl.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !drawerEl.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
          return;
        }

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen, setDrawerState]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches && mobileOpenRef.current) setDrawerState(false, false);
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleViewportChange);
      return () => desktopQuery.removeEventListener('change', handleViewportChange);
    }

    desktopQuery.addListener(handleViewportChange);
    return () => desktopQuery.removeListener(handleViewportChange);
  }, [setDrawerState]);

  useEffect(() => {
    return () => {
      if (mobileOpenRef.current) onMobileMenuChangeRef.current?.(false);
    };
  }, []);

  return (
    <>
      <header
        className={`no-print fixed top-0 inset-x-0 z-40 h-16 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.11] bg-[#070B12]/92 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl'
            : 'border-b border-white/[0.06] bg-[#070B12]/74 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-6 flex items-center justify-between gap-2">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="group shrink-0 inline-flex items-center gap-2 rounded-lg px-1.5 py-1.5 text-left cursor-pointer transition-colors hover:bg-white/[0.04]"
            aria-label={`${PROFILE.brandMark} — Return to overview`}
          >
            <span
              className="w-7 h-7 rounded-md bg-[#0E1522] border border-[#22D3EE]/40 flex items-center justify-center font-mono text-xs font-semibold text-[#22D3EE] transition-all duration-200 group-hover:border-[#22D3EE] group-hover:shadow-[0_0_16px_rgba(34,211,238,0.35)]"
              aria-hidden="true"
            >
              R/
            </span>
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-[#F3F6FA]">
              {PROFILE.brandMark}
            </span>
            <span className="hidden 2xl:inline-flex items-center gap-1.5 pl-2 ml-0.5 border-l border-white/10 font-mono text-[11px] text-[#9AA8BC]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-[#10B981]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              Web &amp; Mobile
            </span>
          </button>

          {/* Desktop Navigation (Single-row guaranteed 1024px–1440px+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 rounded-full border border-white/[0.09] bg-[#0E1522]/90 p-1 shadow-[inset_0_1px_0_rgba(243,246,250,0.06)]"
          >
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className="group relative whitespace-nowrap px-2 xl:px-2.5 py-1.5 rounded-full text-[11px] xl:text-xs font-medium cursor-pointer transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-[#22D3EE]/16 border border-[#22D3EE]/45 shadow-[0_0_18px_rgba(34,211,238,0.16)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1">
                    <span className="hidden xl:inline font-mono text-[10px] text-[#22D3EE]">
                      {item.code}
                    </span>
                    <span
                      className={
                        isActive
                          ? 'text-[#F3F6FA] font-semibold'
                          : 'text-[#B6C2D2] group-hover:text-[#F3F6FA]'
                      }
                    >
                      {pick(item.label, item.labelId)}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Bilingual ID/EN + CmdK + Primary CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Auto-Detected Bilingual ID / EN Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-lg border border-white/15 bg-[#0E1522]/90 p-0.5 font-mono text-[10px] font-semibold"
            >
              {(['id', 'en'] as const).map((code) => {
                const isSelected = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setLang(code)}
                    className={`relative cursor-pointer rounded-md px-2 py-1 uppercase transition-colors ${
                      isSelected ? 'text-[#070B12]' : 'text-[#94A3B8] hover:text-[#F3F6FA]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="lang-toggle-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 450, damping: 34 }
                        }
                        className="absolute inset-0 rounded-md bg-[#22D3EE]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{code}</span>
                  </button>
                );
              })}
            </div>

            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open quick command palette (Ctrl+K or Cmd+K)"
                className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#0E1522]/90 px-2 py-2 font-mono text-[11px] font-medium text-[#CBD5E1] transition-all hover:border-[#22D3EE]/55 hover:text-[#22D3EE]"
              >
                <CommandIcon size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">K</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="btn-sheen hidden lg:inline-flex items-center gap-1 rounded-lg bg-[#22D3EE] px-3 py-2 text-xs font-semibold text-[#070B12] shadow-[0_6px_22px_rgba(34,211,238,0.28)] hover:bg-[#38E0F8] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{pick('Brief', 'Kontak')}</span>
              <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
            </button>

            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setDrawerState(true, false)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 bg-[#0E1522] text-[#F3F6FA] hover:border-[#22D3EE]/50 transition-colors cursor-pointer"
            >
              <List size={19} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="no-print fixed inset-0 z-50 lg:hidden flex justify-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setDrawerState(false, true)}
              className="fixed inset-0 bg-[#070B12]/75 backdrop-blur-sm cursor-pointer"
              aria-hidden="true"
            />

            <motion.aside
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: '100%' }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 360, damping: 36 }
              }
              className="relative z-10 w-full max-w-xs h-full bg-[#0E1522] border-l border-white/10 p-5 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="w-7 h-7 rounded-md bg-[#070B12] border border-[#22D3EE]/40 flex items-center justify-center font-mono text-xs font-semibold text-[#22D3EE]"
                      aria-hidden="true"
                    >
                      R/
                    </span>
                    <span className="font-display text-base font-bold text-[#F3F6FA]">
                      {PROFILE.brandMark}
                    </span>
                  </div>

                  <button
                    type="button"
                    ref={closeButtonRef}
                    onClick={() => setDrawerState(false, true)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 bg-[#070B12] text-[#F3F6FA] hover:border-[#22D3EE]/50 transition-colors cursor-pointer"
                  >
                    <X size={18} weight="bold" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile section links" className="mt-4 flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#22D3EE]/12 border-[#22D3EE]/40 text-[#F3F6FA]'
                            : 'bg-transparent border-transparent text-[#B6C2D2] hover:bg-white/[0.04] hover:text-[#F3F6FA]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-3">
                          <span className="font-mono text-xs text-[#22D3EE]">{item.code}</span>
                          <span className="text-sm font-medium">
                            {pick(item.label, item.labelId)}
                          </span>
                        </span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-5 mt-5 border-t border-white/10 space-y-2.5">
                {onOpenCv && (
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerState(false, false);
                      onOpenCv();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-[#070B12] px-4 py-2.5 text-sm font-semibold text-[#F3F6FA] hover:border-[#22D3EE] transition-colors cursor-pointer"
                  >
                    <FilePdf size={16} weight="duotone" className="text-[#22D3EE]" aria-hidden="true" />
                    <span>{pick('Preview & Download CV', 'Pratinjau & Unduh CV')}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#22D3EE] px-4 py-3 text-sm font-semibold text-[#070B12] hover:bg-[#38E0F8] transition-colors cursor-pointer"
                >
                  <span>{pick('Start a Project Brief', 'Mulai Diskusi Proyek')}</span>
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                </button>

                <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-[#9AA8BC]">
                  <span className="inline-flex items-center gap-1">
                    <Globe size={12} className="text-[#22D3EE]" aria-hidden="true" />
                    {lang.toUpperCase()}
                  </span>
                  <span>{PROFILE.githubHandle}</span>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
