import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import {
  DESKTOP_HARDWARE_BACK_LAYER,
  DESKTOP_PERIPHERALS_LAYER,
  DesktopScreenApp,
} from './art';
import { frameDesktop } from './frame';
import {
  DESKTOP_MODES,
  LOAD_LEVELS,
  createDesktopState,
  readoutDesktop,
  snapshotDesktop,
  spokenDesktop,
  stepDesktop,
  type DesktopLoadId,
  type DesktopState,
} from './model';
import { HEIGHT, WIDTH } from './view';

interface DesktopProfilerLiveProps {
  activeLoad: DesktopLoadId;
  isId: boolean;
  onSelectLoad: (mode: DesktopLoadId) => void;
}

const MAX_DT = 1 / 30;

export function DesktopProfilerLive({
  activeLoad,
  isId,
  onSelectLoad,
}: DesktopProfilerLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const cursorRef = React.useRef<SVGGElement | null>(null);

  const stateRef = React.useRef<DesktopState>(createDesktopState(activeLoad));
  const targetLoadRef = React.useRef<number>(LOAD_LEVELS[activeLoad]);
  const isIdRef = React.useRef(isId);
  isIdRef.current = isId;

  const [visible, setVisible] = React.useState(false);
  const rafRef = React.useRef(0);
  const lastTsRef = React.useRef(0);

  const initialFrame = React.useMemo(
    () => frameDesktop(snapshotDesktop(createDesktopState(activeLoad))),
    [],
  );

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const kickLoop = React.useCallback(() => {
    if (rafRef.current) return;
    lastTsRef.current = 0;
    const tick = (now: number) => {
      const dt = lastTsRef.current ? Math.min((now - lastTsRef.current) / 1000, MAX_DT) : 1 / 60;
      lastTsRef.current = now;
      const settled = stepDesktop(stateRef.current, targetLoadRef.current, dt, asksForStillness());
      const snap = snapshotDesktop(stateRef.current);
      cursorRef.current?.setAttribute('transform', frameDesktop(snap).cursorTransform);
      say(readoutDesktop(snap, isIdRef.current));

      const el = rootRef.current;
      if (el) {
        const text = spokenDesktop(snap, isIdRef.current);
        if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
      }

      rafRef.current = settled ? 0 : requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [say]);

  React.useEffect(() => {
    targetLoadRef.current = LOAD_LEVELS[activeLoad];
    kickLoop();
  }, [activeLoad, isId, kickLoop]);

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
    const idx = DESKTOP_MODES.indexOf(activeLoad);
    onSelectLoad(DESKTOP_MODES[(idx + 1) % DESKTOP_MODES.length]);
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
          ? 'Simulasi monitor desktop SaaS: klik layar atau tekan 1, 2, 3 untuk berpindah antara Dashboard, Analitik, dan DevTools'
          : 'Desktop SaaS workstation simulation: click display or press 1, 2, 3 to switch Dashboard, Analytics, and DevTools views'
      }
      onClick={cycleNext}
      onKeyDown={(e) => {
        const cur = DESKTOP_MODES.indexOf(activeLoad);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          onSelectLoad(DESKTOP_MODES[(cur + 1) % DESKTOP_MODES.length]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          onSelectLoad(DESKTOP_MODES[(cur - 1 + DESKTOP_MODES.length) % DESKTOP_MODES.length]);
        } else if (e.key === '1') {
          e.preventDefault();
          onSelectLoad('idle');
        } else if (e.key === '2') {
          e.preventDefault();
          onSelectLoad('scroll');
        } else if (e.key === '3') {
          e.preventDefault();
          onSelectLoad('stress');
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
            ? 'Monitor desktop pro display isometrik dengan keyboard dan mouse menampilkan aplikasi web SaaS interaktif dan DevTools 60fps'
            : 'Isometric pro desktop monitor with wireless keyboard and mouse running an interactive SaaS dashboard, analytics, and 60fps DevTools'
        }
      >
        {DESKTOP_HARDWARE_BACK_LAYER}
        <DesktopScreenApp
          mode={activeLoad}
          cursorRef={(n) => {
            cursorRef.current = n;
          }}
          initialCursorTransform={initialFrame.cursorTransform}
        />
        {DESKTOP_PERIPHERALS_LAYER}
      </IsoFigure>
    </div>
  );
}
