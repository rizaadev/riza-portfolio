import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import {
  BASE_LAYER,
  CLIENT_CAP_LAYER,
  CLIENT_LAYER,
  CORE_CAP_LAYER,
  CORE_DRUM_LAYER,
  DIAL_LAYER,
  EDGE_BACK_LAYER,
  EDGE_FRONT_LAYER,
  EDGE_GATE_LAYER,
  RAIL_LAYER,
  SHUTTLE_LAYER,
} from './art';
import { frameOf, type RigFrame } from './frame';
import {
  TIER_POSITIONS,
  TRACK_MAX,
  TRACK_MIN,
  createRigState,
  readoutOf,
  snapshotOf,
  spokenOf,
  stepRig,
  tierFromX,
  type RigState,
  type TierId,
} from './model';
import { EX, HEIGHT, WIDTH, at } from './view';

interface TopologyRigLiveProps {
  activeTier: TierId;
  isTracing: boolean;
  isId: boolean;
  onSelectTier: (tier: TierId) => void;
}

interface Nodes {
  shuttle: SVGGElement | null;
  gate: SVGGElement | null;
  clientCap: SVGGElement | null;
  coreCap: SVGGElement | null;
  clientCoil: SVGPathElement | null;
  coreCoil: SVGPathElement | null;
  dialNeedle: SVGPathElement | null;
  edgeDialPointer: SVGPathElement | null;
}

const MAX_DT = 1 / 30;
const TOUR_DELAY_MS = 2200;
const TOUR_RESUME_MS = 4800;
const TOUR_PERIOD_S = 8.4;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function tourTargetX(t: number): number {
  const phase = t % TOUR_PERIOD_S;
  if (phase < 2.2) return TIER_POSITIONS.client;
  if (phase < 5.0) return TIER_POSITIONS.edge;
  if (phase < 7.4) return TIER_POSITIONS.core;
  return TIER_POSITIONS.edge;
}

function applyFrame(nodes: Nodes, frame: RigFrame) {
  nodes.shuttle?.setAttribute('transform', frame.shuttleTransform);
  nodes.gate?.setAttribute('transform', frame.gateTransform);
  nodes.clientCap?.setAttribute('transform', frame.clientCapTransform);
  nodes.coreCap?.setAttribute('transform', frame.coreCapTransform);
  nodes.clientCoil?.setAttribute('d', frame.clientCoil);
  nodes.coreCoil?.setAttribute('d', frame.coreCoil);
  nodes.dialNeedle?.setAttribute('d', frame.dialNeedle);
  nodes.edgeDialPointer?.setAttribute('d', frame.edgeDialPointer);
}

export function TopologyRigLive({
  activeTier,
  isTracing,
  isId,
  onSelectTier,
}: TopologyRigLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const nodesRef = React.useRef<Nodes>({
    shuttle: null,
    gate: null,
    clientCap: null,
    coreCap: null,
    clientCoil: null,
    coreCoil: null,
    dialNeedle: null,
    edgeDialPointer: null,
  });

  const rigRef = React.useRef<RigState>(createRigState(activeTier));
  const targetXRef = React.useRef<number>(TIER_POSITIONS[activeTier]);
  const rafRef = React.useRef<number>(0);
  const lastTsRef = React.useRef<number>(0);
  const tourClockRef = React.useRef<number>(0);
  const tourActiveRef = React.useRef<boolean>(false);
  const draggingRef = React.useRef<boolean>(false);
  const lastReportedTierRef = React.useRef<TierId>(activeTier);
  const isIdRef = React.useRef<boolean>(isId);
  isIdRef.current = isId;

  const onSelectTierRef = React.useRef(onSelectTier);
  onSelectTierRef.current = onSelectTier;

  const [dragging, setDragging] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [idle, setIdle] = React.useState(true);
  const [poke, setPoke] = React.useState(0);

  const initialFrame = React.useMemo(() => frameOf(snapshotOf(createRigState(activeTier))), []);

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const paintNow = React.useCallback(() => {
    const snap = snapshotOf(rigRef.current);
    applyFrame(nodesRef.current, frameOf(snap));
    say(readoutOf(snap, isIdRef.current));

    const el = rootRef.current;
    if (el) {
      const val = String(Math.round(snap.x));
      if (el.getAttribute('aria-valuenow') !== val) el.setAttribute('aria-valuenow', val);
      const text = spokenOf(snap, isIdRef.current);
      if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
    }

    if (draggingRef.current && snap.tier !== lastReportedTierRef.current) {
      lastReportedTierRef.current = snap.tier;
      onSelectTierRef.current(snap.tier);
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

      const settled = stepRig(rigRef.current, targetXRef.current, dt, calm);
      paintNow();

      if (tourActiveRef.current && !calm) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = settled ? 0 : requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [paintNow]);

  // Sync external tab clicks or Trace Signal runs into the physical rig
  React.useEffect(() => {
    lastReportedTierRef.current = activeTier;
    if (!draggingRef.current) {
      tourActiveRef.current = false;
      targetXRef.current = TIER_POSITIONS[activeTier];
      kickLoop();
    }
  }, [activeTier, kickLoop]);

  // Re-localize readout immediately when toggling ID/EN
  React.useEffect(() => {
    paintNow();
  }, [isId, paintNow]);

  // Pause animation completely when scrolled out of view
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

  const engaged = hovering || focused || dragging || isTracing;

  React.useEffect(() => {
    if (engaged) {
      setIdle(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setIdle(true), TOUR_RESUME_MS);
    return () => window.clearTimeout(timer);
  }, [engaged, poke]);

  // Calm idle tour when visible and untouched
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
    targetXRef.current = TIER_POSITIONS[activeTier];
    kickLoop();
    return undefined;
  }, [visible, idle, engaged, activeTier, kickLoop, stopLoop]);

  const xFromClient = (clientX: number): number | null => {
    const svg = rootRef.current?.querySelector('svg');
    const box = svg?.getBoundingClientRect();
    if (!box || !box.width) return null;
    const sx = ((clientX - box.left) / box.width) * WIDTH;
    const origin = at([0, 0, 0]);
    return clamp((sx - origin[0]) / EX[0], TRACK_MIN, TRACK_MAX);
  };

  const wake = () => {
    tourActiveRef.current = false;
    setIdle(false);
    setPoke((c) => c + 1);
  };

  const steerTo = (x: number, syncTier = false) => {
    targetXRef.current = clamp(x, TRACK_MIN, TRACK_MAX);
    if (syncTier) {
      const nextTier = tierFromX(targetXRef.current);
      if (nextTier !== lastReportedTierRef.current) {
        lastReportedTierRef.current = nextTier;
        onSelectTierRef.current(nextTier);
      }
    }
    kickLoop();
  };

  const bind =
    <K extends keyof Nodes>(key: K) =>
    (node: Nodes[K]) => {
      nodesRef.current[key] = node;
    };

  const ariaLabel = isId
    ? 'Instrumen isometrik 3-lapisan: seret paket atau tekan panah kiri/kanan untuk berpindah antara Klien, Edge, dan Inti'
    : 'Three-tier isometric dispatch rig: drag shuttle or use Left/Right arrow keys to move across Client, Edge, and Core stations';

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        anchor.current = node;
      }}
      className="tr-stage"
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={TRACK_MIN}
      aria-valuemax={TRACK_MAX}
      aria-valuenow={TIER_POSITIONS[activeTier]}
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
          const snapped = tierFromX(targetXRef.current);
          lastReportedTierRef.current = snapped;
          onSelectTierRef.current(snapped);
          steerTo(TIER_POSITIONS[snapped], false);
        }
      }}
      onPointerCancel={() => {
        if (draggingRef.current) {
          draggingRef.current = false;
          setDragging(false);
          steerTo(TIER_POSITIONS[activeTier], false);
        }
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        const order: TierId[] = ['client', 'edge', 'core'];
        const curIdx = order.indexOf(tierFromX(targetXRef.current));
        let nextTier: TierId | null = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          nextTier = order[Math.min(order.length - 1, curIdx + 1)];
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          nextTier = order[Math.max(0, curIdx - 1)];
        } else if (e.key === 'Home' || e.key === '1') {
          nextTier = 'client';
        } else if (e.key === '2') {
          nextTier = 'edge';
        } else if (e.key === 'End' || e.key === '3') {
          nextTier = 'core';
        }
        if (!nextTier) return;
        e.preventDefault();
        wake();
        lastReportedTierRef.current = nextTier;
        onSelectTierRef.current(nextTier);
        steerTo(TIER_POSITIONS[nextTier], false);
      }}
    >
      <IsoFigure
        width={WIDTH}
        height={HEIGHT}
        label={
          isId
            ? 'Diagram isometrik instrumen 3-lapisan: Klien Web/Mobile, Gerbang Edge Gateway, dan Core Sync Drum dengan Dial Gauge'
            : 'Isometric three-tier engineering instrument: Client Web/Mobile dock, Edge Gateway verification arch, and Core Sync drum with analog latency dial gauge'
        }
      >
        {BASE_LAYER}
        {RAIL_LAYER}
        {CLIENT_LAYER}
        <path
          ref={bind('clientCoil')}
          className="iso-line tr-coil"
          data-tone="mid"
          d={initialFrame.clientCoil}
        />
        <g ref={bind('clientCap')} transform={initialFrame.clientCapTransform}>
          {CLIENT_CAP_LAYER}
        </g>
        {EDGE_BACK_LAYER}
        <g ref={bind('shuttle')} transform={initialFrame.shuttleTransform}>
          {SHUTTLE_LAYER}
        </g>
        <g ref={bind('gate')} transform={initialFrame.gateTransform}>
          {EDGE_GATE_LAYER}
        </g>
        {EDGE_FRONT_LAYER}
        <path
          ref={bind('edgeDialPointer')}
          className="iso-line tr-needle"
          data-tone="hi"
          d={initialFrame.edgeDialPointer}
        />
        <g ref={bind('coreCap')} transform={initialFrame.coreCapTransform}>
          {CORE_CAP_LAYER}
        </g>
        <path
          ref={bind('coreCoil')}
          className="iso-line tr-coil"
          data-tone="mid"
          d={initialFrame.coreCoil}
        />
        {CORE_DRUM_LAYER}
        {DIAL_LAYER}
        <path
          ref={bind('dialNeedle')}
          className="iso-line tr-needle"
          data-tone="lit"
          d={initialFrame.dialNeedle}
        />
      </IsoFigure>
    </div>
  );
}
