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
  BEAM_D,
  BEAM_H,
  BEAM_X0,
  BEAM_X1,
  BEAM_Y,
  BEAM_Z,
  DIAL_CENTER,
  DIAL_H,
  DIAL_R,
  DIAL_TOP,
  DIAL_Z,
  FOOT_H,
  P,
  SCREEN_D,
  SCREEN_LEFT_X,
  SCREEN_Y,
  at,
} from './view';

const solid = (plan: Plan, z: number, h: number, steps = 6, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 32) => cylinder(cx, cy, r, z, h, P, steps);
const join = (list: string[]) => list.join('');
const byDepth = (pts: Flat[]) => [...pts].sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P));

// 1. Base Plate, Feet & Front Breakpoint Scale
const FEET = byDepth(corners(BASE, 17));
const BASE_SCREWS = corners(BASE, 8);
const RULER_STRIP: Plan = { x: -84, y: BASE.y + BASE.d - 18, w: 174, d: 9, r: 1.6 };
const RULER_TICKS = topTicks(-72, 78, 6, 4, RULER_STRIP.y + 1.2, 0.9, [2.2, 4.4], P);

export const BASE_ART = {
  halo: haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P),
  feet: FEET.map(([x, y]) => [
    cyl(x, y, 6.8, -BASE_H - FOOT_H, 1.8, 28),
    cyl(x, y, 5.2, -BASE_H - FOOT_H + 1.8, FOOT_H - 1.8, 28),
  ]),
  slab: solid(BASE, -BASE_H, BASE_H, 8, 1.5),
  groove: planOutline(insetPlan(BASE, 4.5), 0, P),
  screwRings: join(BASE_SCREWS.map(([x, y]) => ring(x, y, 2.1, 0, P, 16))),
  screws: BASE_SCREWS.map(([x, y]) => at([x, y, 0])),
  rulerStrip: solid(RULER_STRIP, 0, 0.9, 4),
  rulerBase: onTop([[-72, RULER_STRIP.y + 1.2], [78, RULER_STRIP.y + 1.2]], 0.9, P),
  rulerMinor: RULER_TICKS.minor,
  rulerMajor: RULER_TICKS.major,
  rulerScrews: [
    at([RULER_STRIP.x + 3.2, RULER_STRIP.y + RULER_STRIP.d / 2, 0.9]),
    at([RULER_STRIP.x + RULER_STRIP.w - 3.2, RULER_STRIP.y + RULER_STRIP.d / 2, 0.9]),
  ],
  // Breakpoint markers along the front scale (390px / 840px / 1440px)
  detents: [-22, 24, 82].map((x) =>
    solid({ x: x - 2.4, y: RULER_STRIP.y - 4.4, w: 4.8, d: 3.2, r: 0.7 }, 0, 1.6, 3),
  ),
};

// 2. Caliper Precision Beam, Front Guide & Fixed Left Jaw
const BEAM_PLAN: Plan = { x: BEAM_X0, y: BEAM_Y, w: BEAM_X1 - BEAM_X0, d: BEAM_D, r: 2 };
const FRONT_RAIL: Plan = { x: BEAM_X0, y: SCREEN_Y + SCREEN_D + 5, w: BEAM_X1 - BEAM_X0, d: 4.5, r: 1 };
const BED_RECESS: Plan = { x: SCREEN_LEFT_X - 2, y: SCREEN_Y - 4, w: 170, d: SCREEN_D + 8, r: 3 };
const BEAM_TICKS = topTicks(-84, 84, 8, 3, BEAM_Y + BEAM_D - 1.2, BEAM_Z + BEAM_H, [-2.4, -4.6], P);

const FIXED_JAW_HEAD: Plan = { x: SCREEN_LEFT_X - 24, y: BEAM_Y - 2, w: 24, d: BEAM_D + 4, r: 2.5 };
const FIXED_JAW_ARM: Plan = { x: SCREEN_LEFT_X - 16, y: SCREEN_Y - 8, w: 16, d: SCREEN_D + 18, r: 2.5 };
const END_BLOCK_R: Plan = { x: BEAM_X1 - 6, y: BEAM_Y - 2, w: 12, d: BEAM_D + 4, r: 2 };

export const CALIPER_STATIC_ART = {
  bed: solid(BED_RECESS, 0, 1.1, 4),
  bedOutline: planOutline(insetPlan(BED_RECESS, 2.2), 1.1, P),
  beam: solid(BEAM_PLAN, BEAM_Z, BEAM_H, 5, 0.7),
  beamBase: onTop([[-84, BEAM_Y + BEAM_D - 1.2], [84, BEAM_Y + BEAM_D - 1.2]], BEAM_Z + BEAM_H, P),
  beamMinor: BEAM_TICKS.minor,
  beamMajor: BEAM_TICKS.major,
  frontRail: solid(FRONT_RAIL, 1.2, 4.2, 4, 0.4),
  frontRailScrews: [-90, 0, 90].map((x) => at([x, FRONT_RAIL.y + FRONT_RAIL.d / 2, 5.4])),
  endBlockR: solid(END_BLOCK_R, 1, BEAM_H + 5, 4, 0.5),
  endBlockScrews: [at([BEAM_X1, BEAM_Y + 3, BEAM_H + 6]), at([BEAM_X1, BEAM_Y + BEAM_D - 3, BEAM_H + 6])],
  fixedHead: solid(FIXED_JAW_HEAD, 1, BEAM_H + 10, 5, 0.8),
  fixedArm: solid(FIXED_JAW_ARM, 1.2, 16.5, 5, 0.8),
  fixedArmGroove: planOutline(insetPlan(FIXED_JAW_ARM, 2.4), 17.7, P),
  fixedScrews: [
    at([FIXED_JAW_HEAD.x + 5, FIXED_JAW_HEAD.y + 5, BEAM_H + 11]),
    at([FIXED_JAW_HEAD.x + FIXED_JAW_HEAD.w - 5, FIXED_JAW_HEAD.y + 5, BEAM_H + 11]),
  ],
  lockKnobBase: cyl(SCREEN_LEFT_X - 12, BEAM_Y + BEAM_D / 2, 5.2, BEAM_H + 11, 2.4, 28),
  lockKnob: cyl(SCREEN_LEFT_X - 12, BEAM_Y + BEAM_D / 2, 4.2, BEAM_H + 13.4, 5.5, 28),
  lockKnurl: knurl(SCREEN_LEFT_X - 12, BEAM_Y + BEAM_D / 2, 4.2, BEAM_H + 13.4, BEAM_H + 18.9, 24, P),
  lockDot: [at([SCREEN_LEFT_X - 12, BEAM_Y + BEAM_D / 2, BEAM_H + 18.9])],
  fixedLabel: topMatrix([SCREEN_LEFT_X - 8, SCREEN_Y + 26], 17.7, P, 'x'),
};

// 3. Moving Lit Right Jaw Carriage (defined at jawX = 0, shifted by jawX)
const CARRIAGE_HEAD: Plan = { x: 0, y: BEAM_Y - 3, w: 22, d: BEAM_D + 6, r: 2.5 };
const CARRIAGE_ARM: Plan = { x: 0, y: SCREEN_Y - 6, w: 14, d: SCREEN_D + 16, r: 2.4 };
const CARRIAGE_LIT_CAP: Plan = { x: 2.5, y: SCREEN_Y + 4, w: 9, d: SCREEN_D - 8, r: 2.2 };
const CARRIAGE_POINTER: Plan = { x: -1.8, y: SCREEN_Y + SCREEN_D + 10, w: 3.6, d: 15, r: 0.7 };

export const JAW_MOVING_ART = {
  head: solid(CARRIAGE_HEAD, 1.5, BEAM_H + 11, 5, 0.8),
  headScrews: [
    at([5, BEAM_Y + 2, BEAM_H + 12.5]),
    at([17, BEAM_Y + 2, BEAM_H + 12.5]),
  ],
  arm: solid(CARRIAGE_ARM, 1.5, 15.5, 5, 0.7),
  litBlock: solid(CARRIAGE_LIT_CAP, 17, 6.2, 6, 0.8),
  litInset: planOutline(insetPlan(CARRIAGE_LIT_CAP, 1.8), 23.2, P),
  litDot: [at([7, SCREEN_Y + SCREEN_D / 2, 23.2])],
  wheelBase: cyl(11, BEAM_Y + BEAM_D / 2, 5.4, BEAM_H + 12.5, 2.2, 28),
  wheel: cyl(11, BEAM_Y + BEAM_D / 2, 4.4, BEAM_H + 14.7, 4.8, 28),
  wheelKnurl: knurl(11, BEAM_Y + BEAM_D / 2, 4.4, BEAM_H + 14.7, BEAM_H + 19.5, 24, P),
  wheelDot: [at([11, BEAM_Y + BEAM_D / 2, BEAM_H + 19.5])],
  pointer: solid(CARRIAGE_POINTER, 1.5, 2.2, 3, 0.3),
};

// 4. Right-Side 60Hz Frame-Rate Analog Dial
const [DX, DY] = DIAL_CENTER;
const DIAL_STAND: Plan = { x: DX - 15, y: DY - 14, w: 30, d: 28, r: 3.2 };
const DIAL_TICKS = radialTicks(DX, DY, DIAL_R - 2.3, 20, 5, DIAL_TOP, [1.5, 3], P);

export const DIAL_ART = {
  stand: solid(DIAL_STAND, 0, DIAL_Z, 4, 0.5),
  standScrews: corners(DIAL_STAND, 3.2).map(([x, y]) => at([x, y, DIAL_Z])),
  puck: cyl(DX, DY, DIAL_R, DIAL_Z, DIAL_H, 52),
  band: sideArc(DX, DY, DIAL_R, DIAL_Z + DIAL_H - 2.8, P, 36),
  knurl: knurl(DX, DY, DIAL_R, DIAL_Z + DIAL_H - 2.8, DIAL_Z + DIAL_H, 48, P),
  bezel: ring(DX, DY, DIAL_R - 1, DIAL_TOP, P, 52),
  face: ring(DX, DY, DIAL_R - 2.3, DIAL_TOP, P, 52),
  minor: DIAL_TICKS.minor,
  major: DIAL_TICKS.major,
  crown: solid({ x: DX + DIAL_R - 0.6, y: DY - 2.2, w: 4, d: 4.4, r: 1 }, DIAL_Z + 1.8, 4, 3),
  label: topMatrix([DX, DY + 5.5], DIAL_TOP, P, 'x'),
  hubDot: [at([DX, DY, DIAL_TOP + 0.15])],
  wireFrom: at([BEAM_X1 + 6, BEAM_Y + BEAM_D, 5]),
  wireVia: [at([DX, BEAM_Y + BEAM_D, 5])],
  wireTo: at([DX, DY - DIAL_R, DIAL_Z + 2]),
};
