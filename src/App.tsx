import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Toaster } from 'sonner';
import { useLanguage } from './context/LanguageContext';
import { CASE_STUDIES, ENGINEERING_NOTES } from './data/portfolioData';
import { CASE_SEO_MAP, DEFAULT_SEO, NOTE_SEO_MAP } from './data/seoMeta';
import { useActiveSection } from './hooks/useActiveSection';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import type { SectionId } from './types/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EngineeringManifestoSection } from './components/EngineeringManifestoSection';
import { BrandIdentitySection } from './components/BrandIdentitySection';
import { BrandInterludeSection } from './components/BrandInterludeSection';
import { ProjectsShowcaseSection } from './components/ProjectsShowcaseSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { EngineeringLabSection } from './components/EngineeringLabSection';
import { TechStackSection } from './components/TechStackSection';
import { OpenSourceHighlightsSection } from './components/OpenSourceHighlightsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChapterProgressRail } from './components/ChapterProgressRail';

// Lazy-loaded heavy interactive modals (kept out of critical initial JS bundle)
const ProjectDetailModal = lazy(() =>
  import('./components/ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal })),
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette })),
);
const CvPreviewModal = lazy(() =>
  import('./components/CvPreviewModal').then((m) => ({ default: m.CvPreviewModal })),
);
const EngineeringNoteModal = lazy(() =>
  import('./components/EngineeringNoteModal').then((m) => ({ default: m.EngineeringNoteModal })),
);

function readInitialCaseFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const caseParam = params.get('case');
    if (caseParam && CASE_STUDIES.some((study) => study.id === caseParam)) {
      return caseParam;
    }
  } catch {
    // ignore malformed URL
  }
  return null;
}

function readInitialNoteFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const noteParam = params.get('note');
    if (noteParam && ENGINEERING_NOTES.some((note) => note.id === noteParam)) {
      return noteParam;
    }
  } catch {
    // ignore malformed URL
  }
  return null;
}

export default function App() {
  const { lang, pick } = useLanguage();
  const { scrollToSection, pauseScroll, resumeScroll, prefersReducedMotion } = useSmoothScroll();
  const [activeSection, setActiveSection] = useActiveSection();
  const [activeProjectId, setActiveProjectId] = useState<string | null>(readInitialCaseFromUrl);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(readInitialNoteFromUrl);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);
  const [brandLightboxOpen, setBrandLightboxOpen] = useState<boolean>(false);

  // Track once opened so lazy chunks mount smoothly and AnimatePresence exit transitions work
  const [hasLoadedProjectModal, setHasLoadedProjectModal] = useState<boolean>(
    () => readInitialCaseFromUrl() !== null,
  );
  const [hasLoadedNoteModal, setHasLoadedNoteModal] = useState<boolean>(
    () => readInitialNoteFromUrl() !== null,
  );
  const [hasLoadedCvModal, setHasLoadedCvModal] = useState<boolean>(false);
  const [hasLoadedCommand, setHasLoadedCommand] = useState<boolean>(false);

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const navScrollRafRef = useRef<number | null>(null);

  const activeProject = useMemo(
    () => (activeProjectId ? CASE_STUDIES.find((study) => study.id === activeProjectId) ?? null : null),
    [activeProjectId],
  );

  const activeNote = useMemo(
    () => (activeNoteId ? ENGINEERING_NOTES.find((note) => note.id === activeNoteId) ?? null : null),
    [activeNoteId],
  );

  const isScrollLocked =
    activeProjectId !== null ||
    activeNoteId !== null ||
    mobileMenuOpen ||
    commandOpen ||
    cvModalOpen ||
    brandLightboxOpen;
  const isScrollLockedRef = useRef<boolean>(isScrollLocked);
  isScrollLockedRef.current = isScrollLocked;

  // Global Cmd+K / Ctrl+K listener so CommandPalette can stay lazy-loaded until invoked
  useEffect(() => {
    const onGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setHasLoadedCommand(true);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  // Keep document.title synchronized with active modal deep-link and selected locale
  useEffect(() => {
    if (activeProjectId && CASE_SEO_MAP[activeProjectId]) {
      document.title = CASE_SEO_MAP[activeProjectId].title;
    } else if (activeNoteId && NOTE_SEO_MAP[activeNoteId]) {
      document.title = NOTE_SEO_MAP[activeNoteId].title;
    } else {
      document.title = DEFAULT_SEO[lang].title;
    }
  }, [activeProjectId, activeNoteId, lang]);

  // Sync ?case=<id> deep-link URL smoothly with modal state & browser back/forward
  const openProjectWithUrl = useCallback((projectId: string | null, pushHistory = true) => {
    if (projectId) {
      setHasLoadedProjectModal(true);
      setActiveNoteId(null);
    }
    setActiveProjectId(projectId);
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      if (projectId) {
        url.searchParams.delete('note');
        url.searchParams.set('case', projectId);
      } else {
        url.searchParams.delete('case');
      }
      if (url.toString() !== window.location.href) {
        if (pushHistory) {
          window.history.pushState({ caseId: projectId }, '', url.toString());
        } else {
          window.history.replaceState({ caseId: projectId }, '', url.toString());
        }
      }
    } catch {
      // ignore history errors in restricted origins
    }
  }, []);

  // Sync ?note=<id> deep-link URL with Engineering Note Reader modal
  const openNoteWithUrl = useCallback((noteId: string | null, pushHistory = true) => {
    if (noteId) {
      setHasLoadedNoteModal(true);
      setActiveProjectId(null);
    }
    setActiveNoteId(noteId);
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      if (noteId) {
        url.searchParams.delete('case');
        url.searchParams.set('note', noteId);
      } else {
        url.searchParams.delete('note');
      }
      if (url.toString() !== window.location.href) {
        if (pushHistory) {
          window.history.pushState({ noteId }, '', url.toString());
        } else {
          window.history.replaceState({ noteId }, '', url.toString());
        }
      }
    } catch {
      // ignore history errors in restricted origins
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const nextCase = readInitialCaseFromUrl();
      const nextNote = readInitialNoteFromUrl();
      if (nextCase) setHasLoadedProjectModal(true);
      if (nextNote) setHasLoadedNoteModal(true);
      setActiveProjectId(nextCase);
      setActiveNoteId(nextNote);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    return () => {
      if (navScrollRafRef.current !== null) {
        window.cancelAnimationFrame(navScrollRafRef.current);
        navScrollRafRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isScrollLocked) {
      resumeScroll();
      return undefined;
    }

    pauseScroll();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      resumeScroll();
    };
  }, [isScrollLocked, pauseScroll, resumeScroll]);

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    if (prefersReducedMotion) {
      bar.style.transform = 'scaleX(0)';
      return;
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const docEl = document.documentElement;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const handleNavigate = useCallback(
    (id: SectionId) => {
      setActiveSection(id);
      if (navScrollRafRef.current !== null) {
        window.cancelAnimationFrame(navScrollRafRef.current);
        navScrollRafRef.current = null;
      }

      if (isScrollLockedRef.current) {
        setMobileMenuOpen(false);
        openProjectWithUrl(null, false);
        openNoteWithUrl(null, false);
        setCommandOpen(false);
        setCvModalOpen(false);
        document.body.style.overflow = '';
        resumeScroll();
        navScrollRafRef.current = window.requestAnimationFrame(() => {
          navScrollRafRef.current = null;
          scrollToSection(id);
        });
        return;
      }

      scrollToSection(id);
    },
    [openNoteWithUrl, openProjectWithUrl, resumeScroll, scrollToSection, setActiveSection],
  );

  const handleInspectWork = useCallback(() => {
    scrollToSection('projects');
  }, [scrollToSection]);

  const handleContact = useCallback(() => {
    scrollToSection('contact');
  }, [scrollToSection]);

  const handleExploreStack = useCallback(() => {
    scrollToSection('stack');
  }, [scrollToSection]);

  const handleOpenCommand = useCallback(() => {
    setHasLoadedCommand(true);
    openProjectWithUrl(null, false);
    openNoteWithUrl(null, false);
    setMobileMenuOpen(false);
    setCvModalOpen(false);
    setCommandOpen(true);
  }, [openNoteWithUrl, openProjectWithUrl]);

  const handleOpenCv = useCallback(() => {
    setHasLoadedCvModal(true);
    openProjectWithUrl(null, false);
    openNoteWithUrl(null, false);
    setMobileMenuOpen(false);
    setCommandOpen(false);
    setCvModalOpen(true);
  }, [openNoteWithUrl, openProjectWithUrl]);

  const handleCloseModal = useCallback(() => {
    openProjectWithUrl(null, true);
  }, [openProjectWithUrl]);

  const handleCloseNote = useCallback(() => {
    openNoteWithUrl(null, true);
  }, [openNoteWithUrl]);

  const handleSelectAdjacent = useCallback((dir: -1 | 1) => {
    setActiveProjectId((currentId) => {
      if (!currentId || CASE_STUDIES.length === 0) return currentId;
      const currentIndex = CASE_STUDIES.findIndex((study) => study.id === currentId);
      const nextIndex =
        currentIndex === -1
          ? 0
          : (currentIndex + dir + CASE_STUDIES.length) % CASE_STUDIES.length;
      const nextId = CASE_STUDIES[nextIndex].id;
      try {
        const url = new URL(window.location.href);
        url.searchParams.delete('note');
        url.searchParams.set('case', nextId);
        window.history.replaceState({ caseId: nextId }, '', url.toString());
      } catch {
        // ignore
      }
      return nextId;
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070B12] text-[#F3F6FA]">
        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-lg focus:bg-[#22D3EE] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#070B12] focus:shadow-lg"
        >
          {pick('Skip to main content', 'Lewati ke konten utama')}
        </a>

        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="no-print pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-transparent"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#06B6D4] via-[#22D3EE] to-[#10B981] shadow-[0_0_12px_rgba(34,211,238,0.85)]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        )}

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onMobileMenuChange={setMobileMenuOpen}
          onOpenCommand={handleOpenCommand}
          onOpenCv={handleOpenCv}
        />

        <ChapterProgressRail activeSection={activeSection} onNavigate={handleNavigate} />

        <main id="main-content" tabIndex={-1} className="outline-none">
          <HeroSection
            onInspectWork={handleInspectWork}
            onContact={handleContact}
            onOpenCv={handleOpenCv}
          />
          <EngineeringManifestoSection onExploreStack={handleExploreStack} />
          <BrandIdentitySection onLightboxChange={setBrandLightboxOpen} />
          <BrandInterludeSection />
          <ProjectsShowcaseSection onOpenProject={(id) => openProjectWithUrl(id, true)} />
          <CapabilitiesSection onStartProject={handleContact} />
          <EngineeringLabSection />
          <TechStackSection />
          <OpenSourceHighlightsSection onOpenNote={(id) => openNoteWithUrl(id, true)} />
          <ExperienceSection onOpenCv={handleOpenCv} />
          <ContactSection />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenCommand={handleOpenCommand}
          onOpenCv={handleOpenCv}
        />

        <Suspense fallback={null}>
          {hasLoadedProjectModal && (
            <ProjectDetailModal
              project={activeProject}
              onClose={handleCloseModal}
              onSelectAdjacent={handleSelectAdjacent}
            />
          )}

          {hasLoadedNoteModal && (
            <EngineeringNoteModal note={activeNote} onClose={handleCloseNote} />
          )}

          {hasLoadedCvModal && (
            <CvPreviewModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
          )}

          {hasLoadedCommand && (
            <CommandPalette
              open={commandOpen}
              onOpenChange={setCommandOpen}
              onNavigate={handleNavigate}
              onOpenProject={(id) => openProjectWithUrl(id, true)}
              onOpenNote={(id) => openNoteWithUrl(id, true)}
              onOpenCv={handleOpenCv}
            />
          )}
        </Suspense>

        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#0E1522',
              border: '1px solid rgba(34, 211, 238, 0.28)',
              color: '#F3F6FA',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
              fontFamily: 'var(--font-sans)',
            },
          }}
        />
      </div>
    </MotionConfig>
  );
}
