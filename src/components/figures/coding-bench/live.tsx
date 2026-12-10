import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import {
  CODING_ACTIVE_KEYS_LAYER,
  CODING_DESK_LAYER,
  CODING_MONITORS_SHELL_LAYER,
  CODING_PERIPHERALS_STATIC_LAYER,
  CodingLiveScreens,
} from './art';
import { frameBench } from './frame';
import {
  PHASE_ORDER,
  createBenchState,
  readoutBench,
  snapshotBench,
  spokenBench,
  stepBench,
  type BenchState,
  type CodingPhaseId,
} from './model';
import { HEIGHT, WIDTH } from './view';

interface CodingBenchLiveProps {
  activePhase: CodingPhaseId;
  isCycling: boolean;
  isId: boolean;
  onSelectPhase: (phase: CodingPhaseId) => void;
}

const MAX_DT = 1 / 30;

export function CodingBenchLive({
  activePhase,
  isCycling,
  isId,
  onSelectPhase,
}: CodingBenchLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const keysRef = React.useRef<SVGGElement | null>(null);

  const stateRef = React.useRef<BenchState>(createBenchState(activePhase));
  const phaseRef = React.useRef<CodingPhaseId>(activePhase);
  phaseRef.current = activePhase;
  const isIdRef = React.useRef<boolean>(isId);
  isIdRef.current = isId;

  const [visibleLines, setVisibleLines] = React.useState<number>(5);
  const [previewReady, setPreviewReady] = React.useState<boolean>(true);
  const [visible, setVisible] = React.useState<boolean>(false);

  const rafRef = React.useRef<number>(0);
  const lastTsRef = React.useRef<number>(0);
  const lastLinesRef = React.useRef<number>(5);
  const lastReadyRef = React.useRef<boolean>(true);

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const kickTyping = React.useCallback((restart: boolean) => {
    if (restart) {
      stateRef.current.typingProgress = { at: 0.05, rate: 0 };
      stateRef.current.previewPop = { at: 0.1, rate: 0 };
    }
    if (rafRef.current) return;
    lastTsRef.current = 0;

    const tick = (now: number) => {
      const dt = lastTsRef.current ? Math.min((now - lastTsRef.current) / 1000, MAX_DT) : 1 / 60;
      lastTsRef.current = now;
      const calm = asksForStillness();

      const settled = stepBench(stateRef.current, 1, dt, calm);
      const snap = snapshotBench(stateRef.current, phaseRef.current);
      const frame = frameBench(snap);
      keysRef.current?.setAttribute('transform', frame.keyTransform);
      say(readoutBench(snap, isIdRef.current));

      if (snap.visibleLines !== lastLinesRef.current) {
        lastLinesRef.current = snap.visibleLines;
        setVisibleLines(snap.visibleLines);
      }
      if (snap.previewReady !== lastReadyRef.current) {
        lastReadyRef.current = snap.previewReady;
        setPreviewReady(snap.previewReady);
      }

      const el = rootRef.current;
      if (el) {
        const text = spokenBench(snap, isIdRef.current);
        if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
      }

      rafRef.current = settled ? 0 : requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [say]);

  // Replay typing animation smoothly whenever user switches coding scenario or clicks Run Build Cycle
  React.useEffect(() => {
    if (asksForStillness()) {
      stateRef.current.typingProgress = { at: 1, rate: 0 };
      const snap = snapshotBench(stateRef.current, activePhase);
      setVisibleLines(snap.visibleLines);
      setPreviewReady(true);
      say(readoutBench(snap, isId));
      return;
    }
    kickTyping(true);
  }, [activePhase, isCycling, kickTyping, isId, say]);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => setVisible(Boolean(entries[entries.length - 1]?.isIntersecting)),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      stopLoop();
    };
  }, [stopLoop]);

  React.useEffect(() => {
    if (!visible) stopLoop();
  }, [visible, stopLoop]);

  const cycleNext = () => {
    const idx = PHASE_ORDER.indexOf(activePhase);
    onSelectPhase(PHASE_ORDER[(idx + 1) % PHASE_ORDER.length]);
  };

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        anchor.current = node;
      }}
      className="anatomy-stage"
      role="button"
      tabIndex={0}
      aria-label={
        isId
          ? 'Simulasi meja coding isometrik: klik atau tekan 1 sampai 4 untuk berpindah skenario Go, React, Flutter, dan Edge Deploy'
          : 'Isometric live coding desk: click or press 1 to 4 to switch between Go, React, Flutter, and Edge Deploy workflows'
      }
      onClick={cycleNext}
      onKeyDown={(e) => {
        const cur = PHASE_ORDER.indexOf(activePhase);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          onSelectPhase(PHASE_ORDER[(cur + 1) % PHASE_ORDER.length]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          onSelectPhase(PHASE_ORDER[(cur - 1 + PHASE_ORDER.length) % PHASE_ORDER.length]);
        } else if (e.key === '1') {
          e.preventDefault();
          onSelectPhase('edit');
        } else if (e.key === '2') {
          e.preventDefault();
          onSelectPhase('verify');
        } else if (e.key === '3') {
          e.preventDefault();
          onSelectPhase('bundle');
        } else if (e.key === '4') {
          e.preventDefault();
          onSelectPhase('deploy');
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cycleNext();
        }
      }}
    >
      <IsoFigure
        width={WIDTH}
        height={HEIGHT}
        label={
          isId
            ? 'Meja kerja developer isometrik dengan monitor editor kode yang mengetik langsung, terminal build, monitor live preview, keyboard mekanis, dan mouse'
            : 'Isometric developer desk with live typing code editor monitor, integrated build terminal, hot-reload preview display, mechanical keyboard, and mouse'
        }
      >
        {CODING_DESK_LAYER}
        {CODING_MONITORS_SHELL_LAYER}
        <CodingLiveScreens phase={activePhase} visibleLines={visibleLines} previewReady={previewReady} />
        {CODING_PERIPHERALS_STATIC_LAYER}
        <g ref={keysRef}>{CODING_ACTIVE_KEYS_LAYER}</g>
      </IsoFigure>
    </div>
  );
}
