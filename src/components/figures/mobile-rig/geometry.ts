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
  slabOf,
  topMatrix,
  topTicks,
  type Flat,
  type Plan,
} from '../../iso/iso-kit';
import {
  BASE,
  BASE_H,
  FOOT_H,
  P,
  PHONE_D,
  PHONE_W,
  PHONE_X,
  PHONE_Y,
  TOWER_CENTER,
  TOWER_R,
  TOWER_Z,
  at,
} from './view';

const solid = (plan: Plan, z: number, h: number, steps = 6, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 32) => cylinder(cx, cy, r, z, h, P, steps);
const join = (list: string[]) => list.join('');
const byDepth = (pts: Flat[]) => [...pts].sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P));

// 1. Base Plate, Feet & Explode Scale
const FEET = byDepth(corners(BASE, 16));
const BASE_SCREWS = corners(BASE, 8);
const SCALE_STRIP: Plan = { x: -72, y: BASE.y + BASE.d - 18, w: 120, d: 8.5, r: 1.5 };
const SCALE_TICKS = topTicks(-64, 40, 8, 4, SCALE_STRIP.y + 1, 0.8, [2.1, 4], P);

export const MOBILE_BASE_ART = {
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
  scaleBase: onTop([[-64, SCALE_STRIP.y + 1], [40, SCALE_STRIP.y + 1]], 0.8, P),
  scaleMinor: SCALE_TICKS.minor,
  scaleMajor: SCALE_TICKS.major,
  scaleScrews: [
    at([SCALE_STRIP.x + 3, SCALE_STRIP.y + SCALE_STRIP.d / 2, 0.8]),
    at([SCALE_STRIP.x + SCALE_STRIP.w - 3, SCALE_STRIP.y + SCALE_STRIP.d / 2, 0.8]),
  ],
};

// 2. Twin Rear Guide Columns (behind phone stack for clean painter's order)
const COL_BACK_L: Plan = { x: PHONE_X + 10, y: PHONE_Y - 14, w: 8, d: 8, r: 1.5 };
const COL_BACK_R: Plan = { x: PHONE_X + PHONE_W - 18, y: PHONE_Y - 14, w: 8, d: 8, r: 1.5 };

export const MOBILE_COLUMNS_ART = {
  cradlePad: solid({ x: PHONE_X - 6, y: PHONE_Y - 6, w: PHONE_W + 12, d: PHONE_D + 12, r: 8 }, 0, 2.8, 6, 0.5),
  colLBase: solid(insetPlan(COL_BACK_L, -2), 0, 3, 4, 0.4),
  colLShaft: solid(COL_BACK_L, 3, 56, 4, 0.6),
  colLCap: solid(insetPlan(COL_BACK_L, -1), 59, 3, 4, 0.4),
  colRBase: solid(insetPlan(COL_BACK_R, -2), 0, 3, 4, 0.4),
  colRShaft: solid(COL_BACK_R, 3, 56, 4, 0.6),
  colRCap: solid(insetPlan(COL_BACK_R, -1), 59, 3, 4, 0.4),
};

// 3. Layer 1 (Bottom): Smartphone Aluminum Chassis + SoC & Battery
const CHASSIS: Plan = { x: PHONE_X, y: PHONE_Y, w: PHONE_W, d: PHONE_D, r: 10 };
const BATTERY: Plan = { x: PHONE_X + 10, y: PHONE_Y + 9, w: 40, d: 44, r: 2.5 };
const SOC: Plan = { x: PHONE_X + 56, y: PHONE_Y + 14, w: 22, d: 34, r: 2 };

export const MOBILE_CHASSIS_ART = {
  body: solid(CHASSIS, 3.2, 8, 8, 1.1),
  innerCavity: planOutline(insetPlan(CHASSIS, 4.5), 11.2, P, 8),
  battery: solid(BATTERY, 11.2, 2.6, 4, 0.4),
  soc: solid(SOC, 11.2, 3.4, 4, 0.5),
  socPinDots: [
    at([SOC.x + 4, SOC.y + 6, 14.6]),
    at([SOC.x + 18, SOC.y + 6, 14.6]),
    at([SOC.x + 4, SOC.y + 28, 14.6]),
    at([SOC.x + 18, SOC.y + 28, 14.6]),
  ],
  port: solid({ x: PHONE_X + PHONE_W - 1, y: PHONE_Y + PHONE_D / 2 - 6, w: 5.5, d: 12, r: 1.4 }, 4.5, 4.5, 3, 0.3),
  label: topMatrix([BATTERY.x + 20, BATTERY.y + 22], 13.8, P, 'x'),
};

// 4. Layer 2 (Middle, exploded by midLift): Local Cache & Offline WAL Queue PCB
const PCB: Plan = { x: PHONE_X + 5, y: PHONE_Y + 5, w: PHONE_W - 10, d: PHONE_D - 10, r: 6 };
const WAL_CHIPS: Plan[] = [0, 1, 2].map((i) => ({
  x: PCB.x + 9 + i * 21,
  y: PCB.y + 10,
  w: 16,
  d: 32,
  r: 1.8,
}));

export const MOBILE_WAL_ART = {
  halo: haloOf(insetPlan(PCB, 2), 14, 0.2, P),
  board: solid(PCB, 15, 3.4, 6, 0.5),
  boardTrace: planOutline(insetPlan(PCB, 3), 18.4, P, 6),
  chips: WAL_CHIPS.map((c) => solid(c, 18.4, 3.8, 4, 0.5)),
  chipDots: WAL_CHIPS.map((c) => at([c.x + c.w / 2, c.y + c.d / 2, 22.2])),
  label: topMatrix([PCB.x + PCB.w / 2, PCB.y + PCB.d - 5.5], 18.4, P, 'x'),
};

// 5. Layer 3 (Top, exploded by topLift — ONE LIT CYAN SUBJECT): 60fps Flutter/RN Display
const SCREEN: Plan = { x: PHONE_X + 1.5, y: PHONE_Y + 1.5, w: PHONE_W - 3, d: PHONE_D - 3, r: 9 };
const VIEWPORT = insetPlan(SCREEN, 4.5);

export const MOBILE_SCREEN_ART = {
  halo: haloOf(insetPlan(SCREEN, 3), 21, 0.2, P),
  glass: solid(SCREEN, 23, 4.2, 8, 0.9),
  viewport: planOutline(VIEWPORT, 27.2, P, 8),
  cardTop: planOutline({ x: VIEWPORT.x + 5, y: VIEWPORT.y + 5, w: 30, d: VIEWPORT.d - 10, r: 2.5 }, 27.2, P, 5),
  cardThumb: planOutline({ x: VIEWPORT.x + 41, y: VIEWPORT.y + 5, w: VIEWPORT.w - 46, d: VIEWPORT.d - 10, r: 2.5 }, 27.2, P, 5),
  thumbRingOuter: ring(VIEWPORT.x + VIEWPORT.w - 17, VIEWPORT.y + VIEWPORT.d / 2, 11, 27.2, P, 32),
  thumbRingInner: ring(VIEWPORT.x + VIEWPORT.w - 17, VIEWPORT.y + VIEWPORT.d / 2, 5, 27.2, P, 24),
  thumbDot: [at([VIEWPORT.x + VIEWPORT.w - 17, VIEWPORT.y + VIEWPORT.d / 2, 27.2])],
  cameraPill: planOutline({ x: VIEWPORT.x + 2, y: VIEWPORT.y + VIEWPORT.d / 2 - 7, w: 2.4, d: 14, r: 1 }, 27.2, P, 4),
  label: topMatrix([VIEWPORT.x + 20, VIEWPORT.y + VIEWPORT.d / 2], 27.2, P, 'x'),
};

// 6. Right Side: Cloud Sync Relay Tower & Sync Dial
const [TX, TY] = TOWER_CENTER;
const TOWER_PAD: Plan = { x: TX - TOWER_R - 4, y: TY - TOWER_R - 4, w: (TOWER_R + 4) * 2, d: (TOWER_R + 4) * 2, r: 4 };
export const TOWER_TOP_Z = TOWER_Z + 28.5;
const TOWER_TICKS = radialTicks(TX, TY, TOWER_R - 3, 16, 4, TOWER_TOP_Z, [1.6, 3.2], P);

export const MOBILE_TOWER_ART = {
  pad: solid(TOWER_PAD, 0, TOWER_Z, 4, 0.5),
  padScrews: corners(TOWER_PAD, 3.4).map(([x, y]) => at([x, y, TOWER_Z])),
  tier1: cyl(TX, TY, TOWER_R, TOWER_Z, 12, 44),
  collar: cyl(TX, TY, TOWER_R - 2.4, TOWER_Z + 12, 2.5, 36),
  tier2: cyl(TX, TY, TOWER_R, TOWER_Z + 14.5, 14, 44),
  knurl: knurl(TX, TY, TOWER_R, TOWER_Z + 24.5, TOWER_TOP_Z, 44, P),
  bezel: ring(TX, TY, TOWER_R - 1.2, TOWER_TOP_Z, P, 44),
  face: ring(TX, TY, TOWER_R - 3, TOWER_TOP_Z, P, 44),
  minor: TOWER_TICKS.minor,
  major: TOWER_TICKS.major,
  hubDot: [at([TX, TY, TOWER_TOP_Z + 0.15])],
  label: topMatrix([TX, TY + 6], TOWER_TOP_Z, P, 'x'),
  wireFrom: at([PHONE_X + PHONE_W + 4.5, PHONE_Y + PHONE_D / 2, 6.5]),
  wireVia: [at([TX, PHONE_Y + PHONE_D / 2, 6.5])],
  wireTo: at([TX, TY + TOWER_R, TOWER_Z + 6.5]),
};
