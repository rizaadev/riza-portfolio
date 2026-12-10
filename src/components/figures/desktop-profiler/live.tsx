import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import { clamp } from '../../iso/physics';
import {
  DESK_BASE_LAYER,
  DESK_DOCK_BASE_LAYER,
  DESK_KNOB_AND_DIAL_LAYER,
  DESK_MONITOR_LAYER,
} from './art';
import { frameDesktop, type DesktopFrame } from './frame';
import {
  LOAD_LEVELS,
  createDesktopState,
  loadModeFromValue,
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

interface SolidRefs {
  fill: SVGPathElement | null;
  s0: SVGPathElement | null;
  s1: SVGPathElement | null;
  s2: SVGPathElement | null;
  s3: SVGPathElement | null;
  top: SVGPathElement | null;
  crease: SVGPathElement | null;
  bevel: SVGPathElement | null;
  edge: SVGPathElement | null;
}

interface Nodes {
  js: SolidRefs;
  jsInset: SVGPathElement | null;
  jsDot: SVGCircleElement | null;
  gpu: SolidRefs;
  knobPointer: SVGPathElement | null;
  dialNeedle: SVGPathElement | null;
}

const MAX_DT = 1 / 30;
const TOUR_DELAY_MS = 2800;
const TOUR_RESUME_MS = 5200;
const TOUR_PERIOD_S = 8.4;

function tourTargetLoad(t: number): number {
  const p = t % TOUR_PERIOD_S;
  if (p < 2.8) return LOAD_LEVELS.idle;
  if (p < 5.6) return LOAD_LEVELS.scroll;
  return LOAD_LEVELS.stress;
}

function applySolid(r: SolidRefs, s: DesktopFrame['jsSolid']) {
  r.fill?.setAttribute('d', s.fill);
  r.s0?.setAttribute('d', s.shades[0] ?? '');
  r.s1?.setAttribute('d', s.shades[1] ?? '');
  r.s2?.setAttribute('d', s.shades[2] ?? '');
  r.s3?.setAttribute('d', s.shades[3] ?? '');
  r.top?.setAttribute('d', s.top);
  r.crease?.setAttribute('d', s.crease ?? '');
  r.bevel?.setAttribute('d', s.bevel ?? '');
  r.edge?.setAttribute('d', s.outline);
}

function applyFrame(nodes: Nodes, frame: DesktopFrame) {
  applySolid(nodes.gpu, frame.gpuSolid);
  applySolid(nodes.js, frame.jsSolid);
  nodes.jsInset?.setAttribute('d', frame.jsInset);
  nodes.jsDot?.setAttribute('cx', String(frame.jsDotCx));
  nodes.jsDot?.setAttribute('cy', String(frame.jsDotCy));
  nodes.knobPointer?.setAttribute('d', frame.knobPointer);
  nodes.dialNeedle?.setAttribute('d', frame.dialNeedle);
}

export function DesktopProfilerLive({
  activeLoad,
  isId,
  onSelectLoad,
}: DesktopProfilerLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const nodesRef = React.useRef<Nodes>({
    js: { fill: null, s0: null, s1: null, s2: null, s3: null, top: null, crease: null, bevel: null, edge: null },
    jsInset: null,
    jsDot: null,
    gpu: { fill: null, s0: null, s1: null, s2: null, s3: null, top: null, crease: null, bevel: null, edge: null },
    knobPointer: null,
    dialNeedle: null,
  });

  const stateRef = React.useRef<DesktopState>(createDesktopState(activeLoad));
  const targetLoadRef = React.useRef<number>(LOAD_LEVELS[activeLoad]);
  const lastReportedRef = React.useRef<DesktopLoadId>(activeLoad);
  const isIdRef = React.useRef<boolean>(isId);
  isIdRef.current = isId;
  const onSelectRef = React.useRef(onSelectLoad);
  onSelectRef.current = onSelectLoad;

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
    () => frameDesktop(snapshotDesktop(createDesktopState(activeLoad))),
    [],
  );

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const paintNow = React.useCallback(() => {
    const snap = snapshotDesktop(stateRef.current);
    applyFrame(nodesRef.current, frameDesktop(snap));
    say(readoutDesktop(snap, isIdRef.current));

    const el = rootRef.current;
    if (el) {
      const val = String(Math.round(snap.load * 100));
      if (el.getAttribute('aria-valuenow') !== val) el.setAttribute('aria-valuenow', val);
      const text = spokenDesktop(snap, isIdRef.current);
      if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
    }

    if (draggingRef.current && snap.mode !== lastReportedRef.current) {
      lastReportedRef.current = snap.mode;
      onSelectRef.current(snap.mode);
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
        targetLoadRef.current = tourTargetLoad(tourClockRef.current);
      }

      const settled = stepDesktop(stateRef.current, targetLoadRef.current, dt, calm);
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
    lastReportedRef.current = activeLoad;
    if (!draggingRef.current) {
      tourActiveRef.current = false;
      targetLoadRef.current = LOAD_LEVELS[activeLoad];
      kickLoop();
    }
  }, [activeLoad, kickLoop]);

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
    targetLoadRef.current = LOAD_LEVELS[activeLoad];
    kickLoop();
    return undefined;
  }, [visible, idle, engaged, activeLoad, kickLoop, stopLoop]);

  const loadFromClient = (clientX: number): number | null => {
    const svg = rootRef.current?.querySelector('svg');
    const box = svg?.getBoundingClientRect();
    if (!box || !box.width) return null;
    return clamp(((clientX - box.left) / box.width - 0.12) / 0.76, 0.1, 0.92);
  };

  const wake = () => {
    tourActiveRef.current = false;
    setIdle(false);
    setPoke((c) => c + 1);
  };

  const steer = (next: number, sync = false) => {
    targetLoadRef.current = clamp(next, 0.1, 0.92);
    if (sync) {
      const mode = loadModeFromValue(targetLoadRef.current);
      if (mode !== lastReportedRef.current) {
        lastReportedRef.current = mode;
        onSelectRef.current(mode);
      }
    }
    kickLoop();
  };

  const bindSolid =
    (which: 'js' | 'gpu', part: keyof SolidRefs) =>
    (node: SVGPathElement | null) => {
      nodesRef.current[which][part] = node;
    };

  const jsS = initialFrame.jsSolid;
  const gpuS = initialFrame.gpuSolid;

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
          ? 'Profiler performa desktop 60fps: seret atau tekan 1, 2, 3 untuk menguji beban Idle, Scroll, dan Beban Puncak'
          : 'Desktop 60fps workstation profiler: drag or press 1, 2, 3 to test Idle, Scroll, and Peak Load scenarios'
      }
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(LOAD_LEVELS[activeLoad] * 100)}
      data-held={dragging ? '' : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovering(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse' || draggingRef.current) return;
        setHovering(false);
      }}
      onPointerDown={(e) => {
        const l = loadFromClient(e.clientX);
        if (l === null) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        draggingRef.current = true;
        setDragging(true);
        wake();
        steer(l, true);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const l = loadFromClient(e.clientX);
        if (l === null) return;
        wake();
        steer(l, true);
      }}
      onPointerUp={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        if (draggingRef.current) {
          draggingRef.current = false;
          setDragging(false);
          const snapped = loadModeFromValue(targetLoadRef.current);
          lastReportedRef.current = snapped;
          onSelectRef.current(snapped);
          steer(LOAD_LEVELS[snapped], false);
        }
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
        setDragging(false);
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        const order: DesktopLoadId[] = ['idle', 'scroll', 'stress'];
        const curIdx = order.indexOf(loadModeFromValue(targetLoadRef.current));
        let next: DesktopLoadId | null = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          next = order[Math.min(order.length - 1, curIdx + 1)];
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          next = order[Math.max(0, curIdx - 1)];
        } else if (e.key === '1' || e.key === 'Home') {
          next = 'idle';
        } else if (e.key === '2') {
          next = 'scroll';
        } else if (e.key === '3' || e.key === 'End') {
          next = 'stress';
        }
        if (!next) return;
        e.preventDefault();
        wake();
        lastReportedRef.current = next;
        onSelectRef.current(next);
        steer(LOAD_LEVELS[next], false);
      }}
    >
      <IsoFigure
        width={WIDTH}
        height={HEIGHT}
        label={
          isId
            ? 'Diagram isometrik stasiun kerja desktop: monitor ultrawide, docking station dengan pilar telemetri JS/GPU, kenop beban, dan dial 16.6ms'
            : 'Isometric desktop workstation profiler: ultrawide display, aluminum dock with JS/GPU telemetry bars, rotary load encoder, and 16.6ms dial'
        }
      >
        {DESK_BASE_LAYER}
        {DESK_MONITOR_LAYER}
        {DESK_DOCK_BASE_LAYER}
        <g className="iso-solid" data-lit="">
          <path ref={bindSolid('js', 'fill')} className="iso-fill" d={jsS.fill} />
          <path ref={bindSolid('js', 's0')} className="iso-shade" data-shade="0" d={jsS.shades[0] ?? ''} />
          <path ref={bindSolid('js', 's1')} className="iso-shade" data-shade="1" d={jsS.shades[1] ?? ''} />
          <path ref={bindSolid('js', 's2')} className="iso-shade" data-shade="2" d={jsS.shades[2] ?? ''} />
          <path ref={bindSolid('js', 's3')} className="iso-shade" data-shade="3" d={jsS.shades[3] ?? ''} />
          <path ref={bindSolid('js', 'top')} className="iso-top" d={jsS.top} />
          <path ref={bindSolid('js', 'crease')} className="iso-line iso-crease" data-tone="lo" d={jsS.crease ?? ''} />
          <path ref={bindSolid('js', 'bevel')} className="iso-line iso-bevel" data-tone="lo" d={jsS.bevel ?? ''} />
          <path ref={bindSolid('js', 'edge')} className="iso-line iso-edge" data-tone="hi" d={jsS.outline} />
        </g>
        <path
          ref={(n) => {
            nodesRef.current.jsInset = n;
          }}
          className="iso-line"
          data-tone="lit"
          d={initialFrame.jsInset}
        />
        <g className="iso-dots" data-tone="hi">
          <circle
            ref={(n) => {
              nodesRef.current.jsDot = n;
            }}
            cx={initialFrame.jsDotCx}
            cy={initialFrame.jsDotCy}
            r={0.55}
          />
        </g>
        <g className="iso-solid">
          <path ref={bindSolid('gpu', 'fill')} className="iso-fill" d={gpuS.fill} />
          <path ref={bindSolid('gpu', 's0')} className="iso-shade" data-shade="0" d={gpuS.shades[0] ?? ''} />
          <path ref={bindSolid('gpu', 's1')} className="iso-shade" data-shade="1" d={gpuS.shades[1] ?? ''} />
          <path ref={bindSolid('gpu', 's2')} className="iso-shade" data-shade="2" d={gpuS.shades[2] ?? ''} />
          <path ref={bindSolid('gpu', 's3')} className="iso-shade" data-shade="3" d={gpuS.shades[3] ?? ''} />
          <path ref={bindSolid('gpu', 'top')} className="iso-top" d={gpuS.top} />
          <path ref={bindSolid('gpu', 'crease')} className="iso-line iso-crease" data-tone="faint" d={gpuS.crease ?? ''} />
          <path ref={bindSolid('gpu', 'bevel')} className="iso-line iso-bevel" data-tone="faint" d={gpuS.bevel ?? ''} />
          <path ref={bindSolid('gpu', 'edge')} className="iso-line iso-edge" data-tone="hi" d={gpuS.outline} />
        </g>
        {DESK_KNOB_AND_DIAL_LAYER}
        <path
          ref={(n) => {
            nodesRef.current.knobPointer = n;
          }}
          className="iso-line anatomy-needle"
          data-tone="lit"
          d={initialFrame.knobPointer}
        />
        <path
          ref={(n) => {
            nodesRef.current.dialNeedle = n;
          }}
          className="iso-line anatomy-needle"
          data-tone="lit"
          d={initialFrame.dialNeedle}
        />
      </IsoFigure>
    </div>
  );
}
