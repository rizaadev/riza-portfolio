import {
  corners,
  cylinder,
  depthOf,
  haloOf,
  insetPlan,
  knurl,
  onTop,
  planOutline,
  radialTicks,
  ring,
  sideArc,
  slabOf,
  topMatrix,
  topTicks,
  type Flat,
  type Plan,
} from '../../iso/iso-kit';
import {
  BASE,
  BASE_H,
  DIAL_CENTER,
  DIAL_H,
  DIAL_R,
  DIAL_TOP,
  DIAL_Z,
  FOOT_H,
  KNOB_CENTER,
  P,
  at,
} from './view';

const solid = (plan: Plan, z: number, h: number, steps = 6, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 32) => cylinder(cx, cy, r, z, h, P, steps);
const join = (list: string[]) => list.join('');
const byDepth = (pts: Flat[]) => [...pts].sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P));

// 1. Base Plate & 16.6ms Budget Scale
const FEET = byDepth(corners(BASE, 16));
const BASE_SCREWS = corners(BASE, 8);
const SCALE_STRIP: Plan = { x: -84, y: BASE.y + BASE.d - 18, w: 122, d: 8.5, r: 1.5 };
const SCALE_TICKS = topTicks(-72, 30, 6, 4, SCALE_STRIP.y + 1, 0.8, [2.1, 4], P);

export const DESK_BASE_ART = {
  halo: haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P),
  feet: FEET.map(([x, y]) => [
    cyl(x, y, 6.4, -BASE_H - FOOT_H, 1.8, 28),
    cyl(x, y, 4.8, -BASE_H - FOOT_H + 1.8, FOOT_H - 1.8, 28),
  ]),
  slab: solid(BASE, -BASE_H, BASE_H, 8, 1.5),
  groove: planOutline(insetPlan(BASE, 4.2), 0, P),
  screwRings: join(BASE_SCREWS.map(([x, y]) => ring(x, y, 2, 0, P, 16))),
  screws: BASE_SCREWS.map(([x, y]) => at([x, y, 0])),
  scaleStrip: solid(SCALE_STRIP, 0, 0.8, 4),
  scaleBase: onTop([[-72, SCALE_STRIP.y + 1], [30, SCALE_STRIP.y + 1]], 0.8, P),
  scaleMinor: SCALE_TICKS.minor,
  scaleMajor: SCALE_TICKS.major,
  scaleScrews: [
    at([SCALE_STRIP.x + 3, SCALE_STRIP.y + SCALE_STRIP.d / 2, 0.8]),
    at([SCALE_STRIP.x + SCALE_STRIP.w - 3, SCALE_STRIP.y + SCALE_STRIP.d / 2, 0.8]),
  ],
};

// 2. Ultrawide Desktop Monitor + Articulated Pedestal
const STAND_FOOT: Plan = { x: -48, y: -56, w: 48, d: 24, r: 3 };
const STAND_NECK: Plan = { x: -32, y: -50, w: 16, d: 12, r: 2 };
const MONITOR_SHELL: Plan = { x: -92, y: -52, w: 136, d: 14, r: 3 };
const MONITOR_CHIN: Plan = { x: -88, y: -39, w: 128, d: 3.5, r: 1.2 };

export const DESK_MONITOR_ART = {
  foot: solid(STAND_FOOT, 0, 3.6, 5, 0.5),
  footScrews: corners(STAND_FOOT, 4).map(([x, y]) => at([x, y, 3.6])),
  neck: solid(STAND_NECK, 3.6, 15.4, 4, 0.5),
  shell: solid(MONITOR_SHELL, 16, 40, 6, 1.0),
  topFrame: planOutline(insetPlan(MONITOR_SHELL, 2.2), 56, P),
  chin: solid(MONITOR_CHIN, 16, 4.5, 4, 0.4),
  topVents: [0, 1, 2].map((i) =>
    planOutline({ x: -72 + i * 36, y: -48, w: 24, d: 5.5, r: 1.2 }, 56, P, 4),
  ),
  label: topMatrix([-24, -45], 56, P, 'x'),
};

// 3. Aluminum Docking Station + Telemetry Pillars + Rotary Load Knob
const DOCK_BASE: Plan = { x: -88, y: -16, w: 118, d: 44, r: 4.5 };
const WELL_FRAME: Plan = { x: -80, y: -8, w: 68, d: 28, r: 2.5 };
export const BAR_JS: Plan = { x: -74, y: -2, w: 16, d: 16, r: 2.4 };
export const BAR_GPU: Plan = { x: -52, y: -2, w: 16, d: 16, r: 2.4 };
const BAR_HEADROOM: Plan = { x: -30, y: -2, w: 16, d: 16, r: 2.4 };
const [KX, KY] = KNOB_CENTER;

export const DESK_DOCK_ART = {
  dock: solid(DOCK_BASE, 0, 11, 6, 0.9),
  dockGroove: planOutline(insetPlan(DOCK_BASE, 3), 11, P),
  dockScrews: corners(DOCK_BASE, 4.5).map(([x, y]) => at([x, y, 11])),
  well: solid(WELL_FRAME, 11, 1.4, 4),
  barJs: solid(BAR_JS, 12.4, 7.5, 5, 0.6),
  barJsInset: planOutline(insetPlan(BAR_JS, 2.6), 19.9, P, 4),
  barJsDot: [at([BAR_JS.x + 8, BAR_JS.y + 8, 19.9])],
  barGpu: solid(BAR_GPU, 12.4, 6.5, 5, 0.6),
  barHeadroom: solid(BAR_HEADROOM, 12.4, 15, 5, 0.6),
  knobBase: cyl(KX, KY, 11, 11, 2.6, 32),
  knobBody: cyl(KX, KY, 9.2, 13.6, 5.2, 32),
  knobKnurl: knurl(KX, KY, 9.2, 13.6, 18.8, 32, P),
  knobRing: ring(KX, KY, 7.4, 18.8, P, 28),
  knobDot: [at([KX, KY, 18.8])],
  label: topMatrix([-46, 23], 11, P, 'x'),
};

// 4. Right-Side 16.6ms Frame-Budget Analog Dial Gauge
const [DX, DY] = DIAL_CENTER;
const DIAL_STAND: Plan = { x: DX - 18, y: DY - 17, w: 36, d: 34, r: 3.5 };
const DIAL_TICKS = radialTicks(DX, DY, DIAL_R - 2.6, 20, 5, DIAL_TOP, [1.7, 3.4], P);

export const DESK_DIAL_ART = {
  wireFrom: at([DOCK_BASE.x + DOCK_BASE.w, DOCK_BASE.y + 22, 5.5]),
  wireVia: [at([DX - DIAL_R - 10, DOCK_BASE.y + 22, 5.5]), at([DX - DIAL_R - 10, DY, DIAL_Z + 2])],
  wireTo: at([DX - DIAL_R, DY, DIAL_Z + 2]),
  stand: solid(DIAL_STAND, 0, DIAL_Z, 4, 0.6),
  standScrews: corners(DIAL_STAND, 3.6).map(([x, y]) => at([x, y, DIAL_Z])),
  puck: cyl(DX, DY, DIAL_R, DIAL_Z, DIAL_H, 52),
  band: sideArc(DX, DY, DIAL_R, DIAL_Z + DIAL_H - 3, P, 36),
  knurl: knurl(DX, DY, DIAL_R, DIAL_Z + DIAL_H - 3, DIAL_Z + DIAL_H, 48, P),
  bezel: ring(DX, DY, DIAL_R - 1.1, DIAL_TOP, P, 52),
  face: ring(DX, DY, DIAL_R - 2.6, DIAL_TOP, P, 52),
  minor: DIAL_TICKS.minor,
  major: DIAL_TICKS.major,
  crown: solid({ x: DX + DIAL_R - 0.6, y: DY - 2.4, w: 4.4, d: 4.8, r: 1 }, DIAL_Z + 2, 4.4, 3),
  label: topMatrix([DX, DY + 6], DIAL_TOP, P, 'x'),
  hubDot: [at([DX, DY, DIAL_TOP + 0.15])],
};
