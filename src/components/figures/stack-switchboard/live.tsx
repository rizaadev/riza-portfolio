import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import { clamp } from '../../iso/physics';
import type { StackLayer } from '../../../types/portfolio';
import {
  SWITCH_BASE_LAYER,
  SWITCH_BAYS_LAYER,
  SWITCH_CARRIAGE_BODY_LAYER,
  SWITCH_PROBE_LAYER,
  SWITCH_RAIL_LAYER,
} from './art';
import { frameSwitchboard, type SwitchboardFrame } from './frame';
import {
  LAYER_X,
  SWITCH_MAX,
  SWITCH_MIN,
  createSwitchboardState,
  layerFromX,
  readoutSwitchboard,
  snapshotSwitchboard,
  spokenSwitchboard,
  stepSwitchboard,
  type SwitchboardState,
} from './model';
import { EX, HEIGHT, WIDTH, at } from './view';

interface StackSwitchboardLiveProps {
  activeLayer: StackLayer;
  activeNodeName: string;
  isId: boolean;
  onSelectLayer: (layer: StackLayer) => void;
}

interface Nodes {
  carriage: SVGGElement | null;
  probe: SVGGElement | null;
}

const MAX_DT = 1 / 30;
const TOUR_DELAY_MS = 2800;
const TOUR_RESUME_MS = 5400;
const TOUR_PERIOD_S = 10.0;

function tourTargetX(t: number): number {
  const p = t % TOUR_PERIOD_S;
  if (p < 2.5) return LAYER_X.frontend;
  if (p < 5.0) return LAYER_X.mobile;
  if (p < 7.5) return LAYER_X.backend;
  return LAYER_X.devops;
}

function applyFrame(nodes: Nodes, frame: SwitchboardFrame) {
  nodes.carriage?.setAttribute('transform', frame.carriageTransform);
  nodes.probe?.setAttribute('transform', frame.probeTransform);
}

export function StackSwitchboardLive({
  activeLayer,
  activeNodeName,
  isId,
  onSelectLayer,
}: StackSwitchboardLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const nodesRef = React.useRef<Nodes>({ carriage: null, probe: null });

  const stateRef = React.useRef<SwitchboardState>(createSwitchboardState(activeLayer));
  const targetXRef = React.useRef<number>(LAYER_X[activeLayer]);
  const lastReportedRef = React.useRef<StackLayer>(activeLayer);
  const activeNodeNameRef = React.useRef<string>(activeNodeName);
  activeNodeNameRef.current = activeNodeName;
  const isIdRef = React.useRef<boolean>(isId);
  isIdRef.current = isId;
  const onSelectRef = React.useRef(onSelectLayer);
  onSelectRef.current = onSelectLayer;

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
    () => frameSwitchboard(snapshotSwitchboard(createSwitchboardState(activeLayer))),
    [],
  );

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const paintNow = React.useCallback(() => {
    const snap = snapshotSwitchboard(stateRef.current);
    applyFrame(nodesRef.current, frameSwitchboard(snap));
    say(readoutSwitchboard(snap, activeNodeNameRef.current, isIdRef.current));

    const el = rootRef.current;
    if (el) {
      const val = String(Math.round(snap.x));
      if (el.getAttribute('aria-valuenow') !== val) el.setAttribute('aria-valuenow', val);
      const text = spokenSwitchboard(snap, activeNodeNameRef.current, isIdRef.current);
      if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
    }

    if (draggingRef.current && snap.layer !== lastReportedRef.current) {
      lastReportedRef.current = snap.layer;
      onSelectRef.current(snap.layer);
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

      const settled = stepSwitchboard(stateRef.current, targetXRef.current, dt, calm);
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
    lastReportedRef.current = activeLayer;
    if (!draggingRef.current) {
      tourActiveRef.current = false;
      targetXRef.current = LAYER_X[activeLayer];
      kickLoop();
    }
  }, [activeLayer, kickLoop]);

  React.useEffect(() => {
    paintNow();
  }, [isId, activeNodeName, paintNow]);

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
    targetXRef.current = LAYER_X[activeLayer];
    kickLoop();
    return undefined;
  }, [visible, idle, engaged, activeLayer, kickLoop, stopLoop]);

  const xFromClient = (clientX: number): number | null => {
    const svg = rootRef.current?.querySelector('svg');
    const box = svg?.getBoundingClientRect();
    if (!box || !box.width) return null;
    const sx = ((clientX - box.left) / box.width) * WIDTH;
    const origin = at([0, 0, 0]);
    return clamp((sx - origin[0]) / EX[0], SWITCH_MIN, SWITCH_MAX);
  };

  const wake = () => {
    tourActiveRef.current = false;
    setIdle(false);
    setPoke((c) => c + 1);
  };

  const steer = (x: number, sync = false) => {
    targetXRef.current = clamp(x, SWITCH_MIN, SWITCH_MAX);
    if (sync) {
      const next = layerFromX(targetXRef.current);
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
          ? 'Papan sakelar 4 lapisan teknologi: seret selektor atau tekan 1 sampai 4 untuk memilih Frontend, Mobile, Backend, atau DevOps'
          : 'Four-layer delivery switchboard: drag selector or press 1 to 4 to lock onto Frontend, Mobile, Backend, or DevOps bay'
      }
      aria-valuemin={SWITCH_MIN}
      aria-valuemax={SWITCH_MAX}
      aria-valuenow={LAYER_X[activeLayer]}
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
        steer(x, true);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const x = xFromClient(e.clientX);
        if (x === null) return;
        wake();
        steer(x, true);
      }}
      onPointerUp={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        if (draggingRef.current) {
          draggingRef.current = false;
          setDragging(false);
          const snapped = layerFromX(targetXRef.current);
          lastReportedRef.current = snapped;
          onSelectRef.current(snapped);
          steer(LAYER_X[snapped], false);
        }
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
        setDragging(false);
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        const order: StackLayer[] = ['frontend', 'mobile', 'backend', 'devops'];
        const curIdx = order.indexOf(layerFromX(targetXRef.current));
        let next: StackLayer | null = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          next = order[Math.min(order.length - 1, curIdx + 1)];
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          next = order[Math.max(0, curIdx - 1)];
        } else if (e.key === '1' || e.key === 'Home') {
          next = 'frontend';
        } else if (e.key === '2') {
          next = 'mobile';
        } else if (e.key === '3') {
          next = 'backend';
        } else if (e.key === '4' || e.key === 'End') {
          next = 'devops';
        }
        if (!next) return;
        e.preventDefault();
        wake();
        lastReportedRef.current = next;
        onSelectRef.current(next);
        steer(LAYER_X[next], false);
      }}
    >
      <IsoFigure
        width={WIDTH}
        height={HEIGHT}
        label={
          isId
            ? 'Papan sakelar isometrik 4 modul teknologi: Frontend Web, Mobile Native, Backend API, dan DevOps CI/CD'
            : 'Isometric 4-bay delivery switchboard: Frontend Web, Mobile Native, Backend API, and DevOps CI/CD modules'
        }
      >
        {SWITCH_BASE_LAYER}
        {SWITCH_BAYS_LAYER}
        {SWITCH_RAIL_LAYER}
        <g ref={bind('carriage')} transform={initialFrame.carriageTransform}>
          <g ref={bind('probe')} transform={initialFrame.probeTransform}>
            {SWITCH_PROBE_LAYER}
          </g>
          {SWITCH_CARRIAGE_BODY_LAYER}
        </g>
      </IsoFigure>
    </div>
  );
}
