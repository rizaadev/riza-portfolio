import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import { clamp } from '../../iso/physics';
import {
  MOBILE_BACK_LAYER,
  MOBILE_BASE_LAYER,
  MOBILE_CHASSIS_LAYER,
  MOBILE_SCREEN_LAYER,
  MOBILE_WAL_LAYER,
  MobileTowerLayer,
} from './art';
import { frameMobileRig, type MobileRigFrame } from './frame';
import {
  createMobileRigState,
  readoutMobileRig,
  snapshotMobileRig,
  spokenMobileRig,
  stepMobileRig,
  type MobileRigState,
} from './model';
import { HEIGHT, WIDTH } from './view';

interface MobileRigLiveProps {
  online: boolean;
  isId: boolean;
  onToggleOnline: () => void;
}

interface Nodes {
  mid: SVGGElement | null;
  top: SVGGElement | null;
  needle: SVGPathElement | null;
}

const MAX_DT = 1 / 30;
const TOUR_DELAY_MS = 2600;
const TOUR_RESUME_MS = 5200;

function applyFrame(nodes: Nodes, frame: MobileRigFrame) {
  nodes.mid?.setAttribute('transform', frame.midTransform);
  nodes.top?.setAttribute('transform', frame.topTransform);
  nodes.needle?.setAttribute('d', frame.syncNeedle);
}

export function MobileRigLive({ online, isId, onToggleOnline }: MobileRigLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const nodesRef = React.useRef<Nodes>({ mid: null, top: null, needle: null });

  const stateRef = React.useRef<MobileRigState>(createMobileRigState(0.75, online));
  const targetSpreadRef = React.useRef<number>(0.75);
  const onlineRef = React.useRef<boolean>(online);
  onlineRef.current = online;
  const isIdRef = React.useRef<boolean>(isId);
  isIdRef.current = isId;

  const rafRef = React.useRef<number>(0);
  const lastTsRef = React.useRef<number>(0);
  const tourClockRef = React.useRef<number>(0);
  const tourActiveRef = React.useRef<boolean>(false);
  const draggingRef = React.useRef<boolean>(false);

  const [dragging, setDragging] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [idle, setIdle] = React.useState(true);
  const [poke, setPoke] = React.useState(0);

  const initialFrame = React.useMemo(
    () => frameMobileRig(snapshotMobileRig(createMobileRigState(0.75, online), online)),
    [],
  );

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const paintNow = React.useCallback(() => {
    const snap = snapshotMobileRig(stateRef.current, onlineRef.current);
    applyFrame(nodesRef.current, frameMobileRig(snap));
    say(readoutMobileRig(snap, isIdRef.current));

    const el = rootRef.current;
    if (el) {
      const val = String(Math.round(snap.spread * 100));
      if (el.getAttribute('aria-valuenow') !== val) el.setAttribute('aria-valuenow', val);
      const text = spokenMobileRig(snap, isIdRef.current);
      if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
    }
  }, [say]);

  const kickLoop = React.useCallback(() => {
    if (rafRef.current) return;
    lastTsRef.current = 0;
    const tick = (now: number) => {
      const dt = lastTsRef.current ? Math.min((now - lastTsRef.current) / 1000, MAX_DT) : 1 / 60;
      lastTsRef.current = now;
      const calm = asksForStillness();

      if (tourActiveRef.current && !calm) {
        tourClockRef.current += dt;
        targetSpreadRef.current = 0.5 + 0.44 * Math.sin(tourClockRef.current * 0.85);
      }

      const settled = stepMobileRig(
        stateRef.current,
        targetSpreadRef.current,
        onlineRef.current,
        dt,
        calm,
      );
      paintNow();

      if (tourActiveRef.current && !calm) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = settled ? 0 : requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [paintNow]);

  React.useEffect(() => {
    kickLoop();
  }, [online, kickLoop]);

  React.useEffect(() => {
    paintNow();
  }, [isId, paintNow]);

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

  const engaged = hovering || focused || dragging;

  React.useEffect(() => {
    if (engaged) {
      setIdle(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setIdle(true), TOUR_RESUME_MS);
    return () => window.clearTimeout(timer);
  }, [engaged, poke]);

  React.useEffect(() => {
    if (!visible) {
      tourActiveRef.current = false;
      stopLoop();
      return undefined;
    }
    if (idle && !engaged && !asksForStillness()) {
      const timer = window.setTimeout(() => {
        tourClockRef.current = 0;
        tourActiveRef.current = true;
        kickLoop();
      }, TOUR_DELAY_MS);
      return () => {
        window.clearTimeout(timer);
        tourActiveRef.current = false;
      };
    }
    tourActiveRef.current = false;
    kickLoop();
    return undefined;
  }, [visible, idle, engaged, kickLoop, stopLoop]);

  const spreadFromClient = (clientX: number, clientY: number): number | null => {
    const svg = rootRef.current?.querySelector('svg');
    const box = svg?.getBoundingClientRect();
    if (!box || !box.width || !box.height) return null;
    // Allow intuitive vertical drag (higher = more exploded) blended with horizontal scan
    const fy = 1 - clamp((clientY - box.top) / box.height, 0.12, 0.88) / 0.88;
    const fx = clamp((clientX - box.left) / box.width, 0.1, 0.9);
    return clamp(fy * 0.7 + fx * 0.3, 0, 1);
  };

  const wake = () => {
    tourActiveRef.current = false;
    setIdle(false);
    setPoke((c) => c + 1);
  };

  const steer = (next: number) => {
    targetSpreadRef.current = clamp(next, 0, 1);
    kickLoop();
  };

  const bind =
    <K extends keyof Nodes>(key: K) =>
    (node: Nodes[K]) => {
      nodesRef.current[key] = node;
    };

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        anchor.current = node;
      }}
      className="anatomy-stage"
      role="slider"
      tabIndex={0}
      aria-label={
        isId
          ? 'Bedah lapisan arsitektur mobile: seret atau tekan panah untuk merenggangkan 3 lapisan, tekan Spasi untuk ubah Online/Offline'
          : 'Mobile exploded architecture rig: drag or use arrow keys to separate the 3 layers, press Space to toggle Online/Offline'
      }
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={75}
      data-held={dragging ? '' : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovering(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse' || draggingRef.current) return;
        setHovering(false);
      }}
      onPointerDown={(e) => {
        const s = spreadFromClient(e.clientX, e.clientY);
        if (s === null) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        draggingRef.current = true;
        setDragging(true);
        wake();
        steer(s);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const s = spreadFromClient(e.clientX, e.clientY);
        if (s === null) return;
        wake();
        steer(s);
      }}
      onPointerUp={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        draggingRef.current = false;
        setDragging(false);
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
        setDragging(false);
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          wake();
          steer(targetSpreadRef.current + 0.25);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          wake();
          steer(targetSpreadRef.current - 0.25);
        } else if (e.key === '1' || e.key === 'Home') {
          e.preventDefault();
          wake();
          steer(0);
        } else if (e.key === '2') {
          e.preventDefault();
          wake();
          steer(0.55);
        } else if (e.key === '3' || e.key === 'End') {
          e.preventDefault();
          wake();
          steer(1);
        } else if (e.key === ' ') {
          e.preventDefault();
          wake();
          onToggleOnline();
        }
      }}
    >
      <IsoFigure
        width={WIDTH}
        height={HEIGHT}
        label={
          isId
            ? 'Diagram isometrik bedah 3 lapisan smartphone: layar sentuh 60fps, papan cache WAL lokal, sasis SoC, dan menara sinkronisasi cloud'
            : 'Isometric 3-layer exploded smartphone architecture: 60fps touch display, local WAL cache PCB, SoC chassis, and cloud sync relay tower'
        }
      >
        {MOBILE_BASE_LAYER}
        {MOBILE_BACK_LAYER}
        {MOBILE_CHASSIS_LAYER}
        <MobileTowerLayer online={online} />
        <path
          ref={bind('needle')}
          className="iso-line anatomy-needle"
          data-tone="lit"
          d={initialFrame.syncNeedle}
        />
        <g ref={bind('mid')} transform={initialFrame.midTransform}>
          {MOBILE_WAL_LAYER}
        </g>
        <g ref={bind('top')} transform={initialFrame.topTransform}>
          {MOBILE_SCREEN_LAYER}
        </g>
      </IsoFigure>
    </div>
  );
}
