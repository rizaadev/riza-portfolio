import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import { clamp } from '../../iso/physics';
import {
  BENCH_BASE_LAYER,
  BENCH_RAIL_LAYER,
  BUNDLER_AND_DIAL_LAYER,
  GATE_BACK_LAYER,
  GATE_FRONT_LAYER,
  GATE_SHUTTER_LAYER,
  KEYBOARD_ACTIVE_KEYS_LAYER,
  KEYBOARD_STATIC_LAYER,
  PACKET_LAYER,
} from './art';
import { frameBench, type BenchFrame } from './frame';
import {
  BENCH_MAX,
  BENCH_MIN,
  PHASE_X,
  createBenchState,
  phaseFromX,
  readoutBench,
  snapshotBench,
  spokenBench,
  stepBench,
  type BenchState,
  type CodingPhaseId,
} from './model';
import { EX, HEIGHT, WIDTH, at } from './view';

interface CodingBenchLiveProps {
  activePhase: CodingPhaseId;
  isCycling: boolean;
  isId: boolean;
  onSelectPhase: (phase: CodingPhaseId) => void;
}

interface Nodes {
  packet: SVGGElement | null;
  gate: SVGGElement | null;
  keys: SVGGElement | null;
  drumPointer: SVGPathElement | null;
  dialNeedle: SVGPathElement | null;
}

const MAX_DT = 1 / 30;
const TOUR_DELAY_MS = 2400;
const TOUR_RESUME_MS = 5000;
const TOUR_PERIOD_S = 10.4;

function tourTargetX(t: number): number {
  const p = t % TOUR_PERIOD_S;
  if (p < 2.6) return PHASE_X.edit;
  if (p < 5.2) return PHASE_X.verify;
  if (p < 7.8) return PHASE_X.bundle;
  return PHASE_X.deploy;
}

function applyFrame(nodes: Nodes, frame: BenchFrame) {
  nodes.packet?.setAttribute('transform', frame.packetTransform);
  nodes.gate?.setAttribute('transform', frame.gateTransform);
  nodes.keys?.setAttribute('transform', frame.keyTransform);
  nodes.drumPointer?.setAttribute('d', frame.drumPointer);
  nodes.dialNeedle?.setAttribute('d', frame.dialNeedle);
}

export function CodingBenchLive({
  activePhase,
  isCycling,
  isId,
  onSelectPhase,
}: CodingBenchLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const nodesRef = React.useRef<Nodes>({
    packet: null,
    gate: null,
    keys: null,
    drumPointer: null,
    dialNeedle: null,
  });

  const stateRef = React.useRef<BenchState>(createBenchState(activePhase));
  const targetXRef = React.useRef<number>(PHASE_X[activePhase]);
  const rafRef = React.useRef<number>(0);
  const lastTsRef = React.useRef<number>(0);
  const tourClockRef = React.useRef<number>(0);
  const tourActiveRef = React.useRef<boolean>(false);
  const draggingRef = React.useRef<boolean>(false);
  const lastReportedRef = React.useRef<CodingPhaseId>(activePhase);
  const isIdRef = React.useRef<boolean>(isId);
  isIdRef.current = isId;

  const onSelectRef = React.useRef(onSelectPhase);
  onSelectRef.current = onSelectPhase;

  const [dragging, setDragging] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [idle, setIdle] = React.useState(true);
  const [poke, setPoke] = React.useState(0);

  const initialFrame = React.useMemo(
    () => frameBench(snapshotBench(createBenchState(activePhase))),
    [],
  );

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const paintNow = React.useCallback(() => {
    const snap = snapshotBench(stateRef.current);
    applyFrame(nodesRef.current, frameBench(snap));
    say(readoutBench(snap, isIdRef.current));

    const el = rootRef.current;
    if (el) {
      const val = String(Math.round(snap.x));
      if (el.getAttribute('aria-valuenow') !== val) el.setAttribute('aria-valuenow', val);
      const text = spokenBench(snap, isIdRef.current);
      if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
    }

    if (draggingRef.current && snap.phase !== lastReportedRef.current) {
      lastReportedRef.current = snap.phase;
      onSelectRef.current(snap.phase);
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
        targetXRef.current = tourTargetX(tourClockRef.current);
      }

      const settled = stepBench(stateRef.current, targetXRef.current, dt, calm);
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
    lastReportedRef.current = activePhase;
    if (!draggingRef.current) {
      tourActiveRef.current = false;
      targetXRef.current = PHASE_X[activePhase];
      kickLoop();
    }
  }, [activePhase, kickLoop]);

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

  const engaged = hovering || focused || dragging || isCycling;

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
    targetXRef.current = PHASE_X[activePhase];
    kickLoop();
    return undefined;
  }, [visible, idle, engaged, activePhase, kickLoop, stopLoop]);

  const xFromClient = (clientX: number): number | null => {
    const svg = rootRef.current?.querySelector('svg');
    const box = svg?.getBoundingClientRect();
    if (!box || !box.width) return null;
    const sx = ((clientX - box.left) / box.width) * WIDTH;
    const origin = at([0, 0, 0]);
    return clamp((sx - origin[0]) / EX[0], BENCH_MIN, BENCH_MAX);
  };

  const wake = () => {
    tourActiveRef.current = false;
    setIdle(false);
    setPoke((c) => c + 1);
  };

  const steerTo = (x: number, sync = false) => {
    targetXRef.current = clamp(x, BENCH_MIN, BENCH_MAX);
    if (sync) {
      const next = phaseFromX(targetXRef.current);
      if (next !== lastReportedRef.current) {
        lastReportedRef.current = next;
        onSelectRef.current(next);
      }
    }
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
          ? 'Meja kompilasi proses coding: seret paket atau tekan 1 sampai 4 untuk melihat tahap Coding, Uji, Bundling, dan Deploy Edge'
          : 'Code-to-production compiler bench: drag token or press 1 to 4 to inspect Code, Test, Bundle, and Edge Deploy stages'
      }
      aria-valuemin={BENCH_MIN}
      aria-valuemax={BENCH_MAX}
      aria-valuenow={PHASE_X[activePhase]}
      data-held={dragging ? '' : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovering(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse' || draggingRef.current) return;
        setHovering(false);
      }}
      onPointerDown={(e) => {
        const x = xFromClient(e.clientX);
        if (x === null) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        draggingRef.current = true;
        setDragging(true);
        wake();
        steerTo(x, true);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const x = xFromClient(e.clientX);
        if (x === null) return;
        wake();
        steerTo(x, true);
      }}
      onPointerUp={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        if (draggingRef.current) {
          draggingRef.current = false;
          setDragging(false);
          const snapped = phaseFromX(targetXRef.current);
          lastReportedRef.current = snapped;
          onSelectRef.current(snapped);
          steerTo(PHASE_X[snapped], false);
        }
      }}
      onPointerCancel={() => {
        if (draggingRef.current) {
          draggingRef.current = false;
          setDragging(false);
          steerTo(PHASE_X[activePhase], false);
        }
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        const order: CodingPhaseId[] = ['edit', 'verify', 'bundle', 'deploy'];
        const curIdx = order.indexOf(phaseFromX(targetXRef.current));
        let next: CodingPhaseId | null = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          next = order[Math.min(order.length - 1, curIdx + 1)];
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          next = order[Math.max(0, curIdx - 1)];
        } else if (e.key === '1' || e.key === 'Home') {
          next = 'edit';
        } else if (e.key === '2') {
          next = 'verify';
        } else if (e.key === '3') {
          next = 'bundle';
        } else if (e.key === '4' || e.key === 'End') {
          next = 'deploy';
        }
        if (!next) return;
        e.preventDefault();
        wake();
        lastReportedRef.current = next;
        onSelectRef.current(next);
        steerTo(PHASE_X[next], false);
      }}
    >
      <IsoFigure
        width={WIDTH}
        height={HEIGHT}
        label={
          isId
            ? 'Diagram isometrik proses coding: keyboard mekanis 65%, gerbang tipe TypeScript, drum bundler, dan dial output gzip'
            : 'Isometric coding workflow bench: 65% mechanical keyboard, TypeScript/Vitest gate, bundler drum, and gzip size dial gauge'
        }
      >
        {BENCH_BASE_LAYER}
        {BENCH_RAIL_LAYER}
        {KEYBOARD_STATIC_LAYER}
        <g ref={bind('keys')} transform={initialFrame.keyTransform}>
          {KEYBOARD_ACTIVE_KEYS_LAYER}
        </g>
        {GATE_BACK_LAYER}
        <g ref={bind('packet')} transform={initialFrame.packetTransform}>
          {PACKET_LAYER}
        </g>
        <g ref={bind('gate')} transform={initialFrame.gateTransform}>
          {GATE_SHUTTER_LAYER}
        </g>
        {GATE_FRONT_LAYER}
        {BUNDLER_AND_DIAL_LAYER}
        <path
          ref={bind('drumPointer')}
          className="iso-line anatomy-needle"
          data-tone="lit"
          d={initialFrame.drumPointer}
        />
        <path
          ref={bind('dialNeedle')}
          className="iso-line anatomy-needle"
          data-tone="lit"
          d={initialFrame.dialNeedle}
        />
      </IsoFigure>
    </div>
  );
}
