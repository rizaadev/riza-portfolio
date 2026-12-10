import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import { clamp } from '../../iso/physics';
import {
  CALIPER_BACK_LAYER,
  CALIPER_BASE_LAYER,
  CALIPER_DIAL_LAYER,
  CALIPER_FRONT_RAIL_LAYER,
  JAW_MOVING_LAYER,
} from './art';
import { frameCaliper, type CaliperFrame } from './frame';
import {
  PILLAR_WIDTHS,
  WIDTH_MAX,
  WIDTH_MIN,
  createCaliperState,
  pillarFromWidth,
  readoutCaliper,
  snapshotCaliper,
  spokenCaliper,
  stepCaliper,
  type CaliperState,
  type CapabilityId,
} from './model';
import { EX, HEIGHT, WIDTH, at } from './view';

interface ViewportCaliperLiveProps {
  activePillar: CapabilityId;
  isId: boolean;
  onSelectPillar: (pillar: CapabilityId) => void;
}

interface Nodes {
  jaw: SVGGElement | null;
  devFill: SVGPathElement | null;
  devS0: SVGPathElement | null;
  devS1: SVGPathElement | null;
  devS2: SVGPathElement | null;
  devS3: SVGPathElement | null;
  devTop: SVGPathElement | null;
  devCrease: SVGPathElement | null;
  devBevel: SVGPathElement | null;
  devEdge: SVGPathElement | null;
  screenInset: SVGPathElement | null;
  columnCards: SVGPathElement | null;
  dialNeedle: SVGPathElement | null;
}

const MAX_DT = 1 / 30;
const TOUR_DELAY_MS = 2600;
const TOUR_RESUME_MS = 5200;
const TOUR_PERIOD_S = 9.0;

function tourTargetWidth(t: number): number {
  const phase = t % TOUR_PERIOD_S;
  if (phase < 3.0) return PILLAR_WIDTHS.web;
  if (phase < 6.0) return PILLAR_WIDTHS.systems;
  return PILLAR_WIDTHS.mobile;
}

function applyFrame(nodes: Nodes, frame: CaliperFrame) {
  nodes.jaw?.setAttribute('transform', frame.jawTransform);
  const b = frame.deviceBody;
  nodes.devFill?.setAttribute('d', b.fill);
  nodes.devS0?.setAttribute('d', b.shades[0] ?? '');
  nodes.devS1?.setAttribute('d', b.shades[1] ?? '');
  nodes.devS2?.setAttribute('d', b.shades[2] ?? '');
  nodes.devS3?.setAttribute('d', b.shades[3] ?? '');
  nodes.devTop?.setAttribute('d', b.top);
  nodes.devCrease?.setAttribute('d', b.crease ?? '');
  nodes.devBevel?.setAttribute('d', b.bevel ?? '');
  nodes.devEdge?.setAttribute('d', b.outline);
  nodes.screenInset?.setAttribute('d', frame.screenInset);
  nodes.columnCards?.setAttribute('d', frame.columnCards);
  nodes.dialNeedle?.setAttribute('d', frame.dialNeedle);
}

export function ViewportCaliperLive({
  activePillar,
  isId,
  onSelectPillar,
}: ViewportCaliperLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const nodesRef = React.useRef<Nodes>({
    jaw: null,
    devFill: null,
    devS0: null,
    devS1: null,
    devS2: null,
    devS3: null,
    devTop: null,
    devCrease: null,
    devBevel: null,
    devEdge: null,
    screenInset: null,
    columnCards: null,
    dialNeedle: null,
  });

  const stateRef = React.useRef<CaliperState>(createCaliperState(activePillar));
  const targetWidthRef = React.useRef<number>(PILLAR_WIDTHS[activePillar]);
  const rafRef = React.useRef<number>(0);
  const lastTsRef = React.useRef<number>(0);
  const tourClockRef = React.useRef<number>(0);
  const tourActiveRef = React.useRef<boolean>(false);
  const draggingRef = React.useRef<boolean>(false);
  const lastReportedRef = React.useRef<CapabilityId>(activePillar);
  const isIdRef = React.useRef<boolean>(isId);
  isIdRef.current = isId;

  const onSelectRef = React.useRef(onSelectPillar);
  onSelectRef.current = onSelectPillar;

  const [dragging, setDragging] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [idle, setIdle] = React.useState(true);
  const [poke, setPoke] = React.useState(0);

  const initialFrame = React.useMemo(
    () => frameCaliper(snapshotCaliper(createCaliperState(activePillar))),
    [],
  );

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const paintNow = React.useCallback(() => {
    const snap = snapshotCaliper(stateRef.current);
    applyFrame(nodesRef.current, frameCaliper(snap));
    say(readoutCaliper(snap, isIdRef.current));

    const el = rootRef.current;
    if (el) {
      const val = String(snap.widthPx);
      if (el.getAttribute('aria-valuenow') !== val) el.setAttribute('aria-valuenow', val);
      const text = spokenCaliper(snap, isIdRef.current);
      if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
    }

    if (draggingRef.current && snap.pillar !== lastReportedRef.current) {
      lastReportedRef.current = snap.pillar;
      onSelectRef.current(snap.pillar);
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
        targetWidthRef.current = tourTargetWidth(tourClockRef.current);
      }

      const settled = stepCaliper(stateRef.current, targetWidthRef.current, dt, calm);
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
    lastReportedRef.current = activePillar;
    if (!draggingRef.current) {
      tourActiveRef.current = false;
      targetWidthRef.current = PILLAR_WIDTHS[activePillar];
      kickLoop();
    }
  }, [activePillar, kickLoop]);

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
    targetWidthRef.current = PILLAR_WIDTHS[activePillar];
    kickLoop();
    return undefined;
  }, [visible, idle, engaged, activePillar, kickLoop, stopLoop]);

  const widthFromClient = (clientX: number): number | null => {
    const svg = rootRef.current?.querySelector('svg');
    const box = svg?.getBoundingClientRect();
    if (!box || !box.width) return null;
    const sx = ((clientX - box.left) / box.width) * WIDTH;
    const origin = at([0, 0, 0]);
    const worldX = (sx - origin[0]) / EX[0];
    const norm = clamp((worldX + 22) / 104, 0, 1);
    return Math.round(390 + norm * (1440 - 390));
  };

  const wake = () => {
    tourActiveRef.current = false;
    setIdle(false);
    setPoke((c) => c + 1);
  };

  const steerTo = (widthPx: number, sync = false) => {
    targetWidthRef.current = clamp(widthPx, WIDTH_MIN, WIDTH_MAX);
    if (sync) {
      const next = pillarFromWidth(targetWidthRef.current);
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

  const b = initialFrame.deviceBody;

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
          ? 'Kaliper viewport responsif: seret rahang kanan atau tekan panah kiri/kanan untuk beralih antara Mobile, Adaptif, dan Desktop'
          : 'Responsive viewport caliper: drag right jaw or press Left/Right arrow keys to switch between Mobile, Adaptive, and Desktop widths'
      }
      aria-valuemin={WIDTH_MIN}
      aria-valuemax={WIDTH_MAX}
      aria-valuenow={PILLAR_WIDTHS[activePillar]}
      data-held={dragging ? '' : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovering(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse' || draggingRef.current) return;
        setHovering(false);
      }}
      onPointerDown={(e) => {
        const w = widthFromClient(e.clientX);
        if (w === null) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        draggingRef.current = true;
        setDragging(true);
        wake();
        steerTo(w, true);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const w = widthFromClient(e.clientX);
        if (w === null) return;
        wake();
        steerTo(w, true);
      }}
      onPointerUp={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        if (draggingRef.current) {
          draggingRef.current = false;
          setDragging(false);
          const snapped = pillarFromWidth(targetWidthRef.current);
          lastReportedRef.current = snapped;
          onSelectRef.current(snapped);
          steerTo(PILLAR_WIDTHS[snapped], false);
        }
      }}
      onPointerCancel={() => {
        if (draggingRef.current) {
          draggingRef.current = false;
          setDragging(false);
          steerTo(PILLAR_WIDTHS[activePillar], false);
        }
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        const order: CapabilityId[] = ['mobile', 'systems', 'web'];
        const curIdx = order.indexOf(pillarFromWidth(targetWidthRef.current));
        let next: CapabilityId | null = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          next = order[Math.min(order.length - 1, curIdx + 1)];
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          next = order[Math.max(0, curIdx - 1)];
        } else if (e.key === '1' || e.key === 'Home') {
          next = 'mobile';
        } else if (e.key === '2') {
          next = 'systems';
        } else if (e.key === '3' || e.key === 'End') {
          next = 'web';
        }
        if (!next) return;
        e.preventDefault();
        wake();
        lastReportedRef.current = next;
        onSelectRef.current(next);
        steerTo(PILLAR_WIDTHS[next], false);
      }}
    >
      <IsoFigure
        width={WIDTH}
        height={HEIGHT}
        label={
          isId
            ? 'Kaliper isometrik pengukur viewport perangkat responsif dari Mobile 390px ke Desktop 1440px'
            : 'Isometric responsive viewport caliper measuring device widths from 390px Mobile to 1440px Desktop'
        }
      >
        {CALIPER_BASE_LAYER}
        {CALIPER_BACK_LAYER}
        <g className="iso-solid">
          <path ref={bind('devFill')} className="iso-fill" d={b.fill} />
          <path ref={bind('devS0')} className="iso-shade" data-shade="0" d={b.shades[0] ?? ''} />
          <path ref={bind('devS1')} className="iso-shade" data-shade="1" d={b.shades[1] ?? ''} />
          <path ref={bind('devS2')} className="iso-shade" data-shade="2" d={b.shades[2] ?? ''} />
          <path ref={bind('devS3')} className="iso-shade" data-shade="3" d={b.shades[3] ?? ''} />
          <path ref={bind('devTop')} className="iso-top" d={b.top} />
          <path ref={bind('devCrease')} className="iso-line iso-crease" data-tone="faint" d={b.crease} />
          <path ref={bind('devBevel')} className="iso-line iso-bevel" data-tone="faint" d={b.bevel} />
          <path ref={bind('devEdge')} className="iso-line iso-edge" data-tone="hi" d={b.outline} />
        </g>
        <path ref={bind('screenInset')} className="iso-line" data-tone="lo" d={initialFrame.screenInset} />
        <path ref={bind('columnCards')} className="iso-line" data-tone="mid" d={initialFrame.columnCards} />
        {CALIPER_FRONT_RAIL_LAYER}
        <g ref={bind('jaw')} transform={initialFrame.jawTransform}>
          {JAW_MOVING_LAYER}
        </g>
        {CALIPER_DIAL_LAYER}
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
