import {
  corners,
  cylinder,
  depthOf,
  haloOf,
  insetPlan,
  knurl,
  onTop,
  planOutline,
  ring,
  slabOf,
  topMatrix,
  topTicks,
  type Flat,
  type Plan,
} from '../../iso/iso-kit';
import { BASE, BASE_H, FOOT_H, P, RAIL_H, RAIL_X0, RAIL_X1, RAIL_Y, RAIL_Z, at } from './view';

const solid = (plan: Plan, z: number, h: number, steps = 5, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 32) => cylinder(cx, cy, r, z, h, P, steps);
const join = (list: string[]) => list.join('');
const byDepth = (pts: Flat[]) => [...pts].sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P));

// 1. Rackmount Base Plate, Feet & Front Bus Scale
const FEET = byDepth(corners(BASE, 18));
const BASE_SCREWS = corners(BASE, 8.5);
const SCALE_STRIP: Plan = { x: -124, y: BASE.y + BASE.d - 16, w: 248, d: 8, r: 1.5 };
const SCALE_TICKS = topTicks(-116, 116, 8, 4, SCALE_STRIP.y + 1, 0.8, [2, 3.8], P);

export const SWITCH_BASE_ART = {
  halo: haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P),
  feet: FEET.map(([x, y]) => [
    cyl(x, y, 6.8, -BASE_H - FOOT_H, 1.8, 28),
    cyl(x, y, 5.2, -BASE_H - FOOT_H + 1.8, FOOT_H - 1.8, 28),
  ]),
  slab: solid(BASE, -BASE_H, BASE_H, 8, 1.5),
  groove: planOutline(insetPlan(BASE, 4.5), 0, P),
  screwRings: join(BASE_SCREWS.map(([x, y]) => ring(x, y, 2.1, 0, P, 16))),
  screws: BASE_SCREWS.map(([x, y]) => at([x, y, 0])),
  scaleStrip: solid(SCALE_STRIP, 0, 0.8, 4),
  scaleBase: onTop([[-116, SCALE_STRIP.y + 1], [116, SCALE_STRIP.y + 1]], 0.8, P),
  scaleMinor: SCALE_TICKS.minor,
  scaleMajor: SCALE_TICKS.major,
  scaleScrews: [
    at([SCALE_STRIP.x + 3.2, SCALE_STRIP.y + SCALE_STRIP.d / 2, 0.8]),
    at([SCALE_STRIP.x + SCALE_STRIP.w - 3.2, SCALE_STRIP.y + SCALE_STRIP.d / 2, 0.8]),
  ],
};

// 2. Four Modular Rack Bays (L01 Frontend, L02 Mobile, L03 Backend, L04 DevOps)
const BAY_CENTERS = [-108, -36, 36, 108] as const;
const BAY_Y = -42;
const BAY_W = 54;
const BAY_D = 54;

const BAY_PLANS: Plan[] = BAY_CENTERS.map((cx) => ({
  x: cx - BAY_W / 2,
  y: BAY_Y,
  w: BAY_W,
  d: BAY_D,
  r: 3.5,
}));

// Bay 01 (Frontend) UI Canvas Modules
const B1 = BAY_PLANS[0];
// Bay 02 (Mobile) Handheld Cradle
const B2 = BAY_PLANS[1];
const B2_PHONE: Plan = { x: B2.x + 11, y: B2.y + 8, w: 32, d: 38, r: 5 };
// Bay 03 (Backend) Twin Database Cylinders
const B3 = BAY_PLANS[2];
// Bay 04 (DevOps) Release Rotary Turret
const B4 = BAY_PLANS[3];

export const SWITCH_BAYS_ART = {
  pads: BAY_PLANS.map((p) => solid(p, 0, 5.5, 5, 0.6)),
  padGrooves: BAY_PLANS.map((p) => planOutline(insetPlan(p, 3), 5.5, P)),
  padScrews: BAY_PLANS.flatMap((p) => corners(p, 4.2).map(([x, y]) => at([x, y, 5.5]))),
  // Inter-bay bus wires linking 01->02->03->04
  busWires: [0, 1, 2].map((i) => ({
    from: at([BAY_CENTERS[i] + BAY_W / 2, BAY_Y + 14, 3.2]),
    to: at([BAY_CENTERS[i + 1] - BAY_W / 2, BAY_Y + 14, 3.2]),
  })),
  // Bay 01: Frontend Display Block + 2 layout panes
  b1Block: solid({ x: B1.x + 7, y: B1.y + 8, w: 40, d: 34, r: 2.5 }, 5.5, 14, 5, 0.8),
  b1Inset: planOutline({ x: B1.x + 10.5, y: B1.y + 11.5, w: 33, d: 27, r: 1.5 }, 19.5, P, 4),
  b1PaneL: planOutline({ x: B1.x + 13, y: B1.y + 14, w: 12, d: 22, r: 1 }, 19.5, P, 4),
  b1PaneR: planOutline({ x: B1.x + 27.5, y: B1.y + 14, w: 13.5, d: 22, r: 1 }, 19.5, P, 4),
  b1Label: topMatrix([BAY_CENTERS[0], B1.y + B1.d - 5], 5.5, P, 'x'),

  // Bay 02: Mobile Handheld Solid + Thumb Target
  b2Phone: solid(B2_PHONE, 5.5, 16, 6, 0.8),
  b2Inset: planOutline(insetPlan(B2_PHONE, 3.5), 21.5, P, 5),
  b2Thumb: ring(BAY_CENTERS[1], B2_PHONE.y + B2_PHONE.d - 11, 5.2, 21.5, P, 24),
  b2Dot: [at([BAY_CENTERS[1], B2_PHONE.y + B2_PHONE.d - 11, 21.5])],
  b2Label: topMatrix([BAY_CENTERS[1], B2.y + B2.d - 5], 5.5, P, 'x'),

  // Bay 03: Backend 2-Tier Cylinder Core
  b3Tier1: cyl(BAY_CENTERS[2], BAY_Y + 25, 16, 5.5, 10, 40),
  b3Collar: cyl(BAY_CENTERS[2], BAY_Y + 25, 14, 15.5, 2, 32),
  b3Tier2: cyl(BAY_CENTERS[2], BAY_Y + 25, 16, 17.5, 10, 40),
  b3Ring: ring(BAY_CENTERS[2], BAY_Y + 25, 13.4, 27.5, P, 36),
  b3Hub: cyl(BAY_CENTERS[2], BAY_Y + 25, 5.4, 27.5, 3, 24),
  b3Knurl: knurl(BAY_CENTERS[2], BAY_Y + 25, 5.4, 27.5, 30.5, 24, P),
  b3Dot: [at([BAY_CENTERS[2], BAY_Y + 25, 30.5])],
  b3Label: topMatrix([BAY_CENTERS[2], B3.y + B3.d - 5], 5.5, P, 'x'),

  // Bay 04: DevOps Release Turret + Dial
  b4Base: solid({ x: B4.x + 8, y: B4.y + 8, w: 38, d: 34, r: 3 }, 5.5, 11, 5, 0.7),
  b4Turret: cyl(BAY_CENTERS[3], BAY_Y + 25, 13, 16.5, 7.5, 36),
  b4Knurl: knurl(BAY_CENTERS[3], BAY_Y + 25, 13, 16.5, 24, 36, P),
  b4Ring: ring(BAY_CENTERS[3], BAY_Y + 25, 10.6, 24, P, 32),
  b4Dot: [at([BAY_CENTERS[3], BAY_Y + 25, 24])],
  b4Label: topMatrix([BAY_CENTERS[3], B4.y + B4.d - 5], 5.5, P, 'x'),
};

// 3. Front Precision Guideway Rail & Traveling Lit Selector Carriage (at x = 0)
const RAIL_BACK: Plan = { x: RAIL_X0, y: RAIL_Y - 5, w: RAIL_X1 - RAIL_X0, d: 3.6, r: 0.9 };
const RAIL_FRONT: Plan = { x: RAIL_X0, y: RAIL_Y + 5, w: RAIL_X1 - RAIL_X0, d: 3.6, r: 0.9 };
const RAIL_STOPS: Plan[] = [RAIL_X0 - 5, RAIL_X1].map((x) => ({
  x,
  y: RAIL_Y - 7,
  w: 5,
  d: 18,
  r: 1.2,
}));

export const SWITCH_RAIL_ART = {
  rails: [RAIL_BACK, RAIL_FRONT].map((p) => solid(p, RAIL_Z, RAIL_H, 4, 0.4)),
  stops: RAIL_STOPS.map((p) => solid(p, 0.8, 7.5, 4, 0.4)),
  detents: BAY_CENTERS.map((x) => solid({ x: x - 2.6, y: SCALE_STRIP.y - 4, w: 5.2, d: 3, r: 0.7 }, 0, 1.4, 3)),
};

const CARRIAGE_BASE: Plan = { x: -18, y: RAIL_Y - 8.5, w: 36, d: 21, r: 2.8 };
const CARRIAGE_LIT: Plan = { x: -12.5, y: RAIL_Y - 5.2, w: 25, d: 14.4, r: 4 };
const CARRIAGE_PROBE: Plan = { x: -3.2, y: RAIL_Y - 19, w: 6.4, d: 12, r: 1.2 };

export const SWITCH_CARRIAGE_ART = {
  halo: haloOf(insetPlan(CARRIAGE_BASE, 2), 0.9, 0.2, P),
  probe: solid(CARRIAGE_PROBE, 2.2, 5.2, 3, 0.4),
  base: solid(CARRIAGE_BASE, RAIL_Z + RAIL_H - 0.8, 4.4, 5, 0.6),
  litBlock: solid(CARRIAGE_LIT, RAIL_Z + RAIL_H + 3.6, 8.2, 6, 0.9),
  litInset: planOutline(insetPlan(CARRIAGE_LIT, 2.2), RAIL_Z + RAIL_H + 11.8, P, 5),
  litDot: [at([0, RAIL_Y + 2, RAIL_Z + RAIL_H + 11.8])],
  pointer: solid({ x: -1.8, y: RAIL_Y + 12.5, w: 3.6, d: 6.5, r: 0.6 }, 1.6, 1.8, 3, 0.2),
};
