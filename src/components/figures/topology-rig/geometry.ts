import {
  corners,
  cylinder,
  depthOf,
  haloOf,
  insetPlan,
  knurl,
  onTop,
  pathOf,
  planOutline,
  radialTicks,
  ring,
  sideArc,
  slabOf,
  topMatrix,
  topTicks,
  type Flat,
  type Plan,
  type Point3,
} from '../../iso/iso-kit';
import {
  ARCH_H,
  ARCH_PILLAR_D,
  ARCH_W,
  ARCH_X,
  ARCH_Y_BACK,
  ARCH_Y_FRONT,
  BASE,
  BASE_H,
  CAPSULE_H,
  CAPSULE_Z,
  CLIENT_X,
  DIAL_CENTER,
  DIAL_H,
  DIAL_R,
  DIAL_TICKS_COUNT,
  DIAL_TOP,
  DIAL_Z,
  DRUM_BASE_Z,
  DRUM_CENTER,
  DRUM_R,
  FOOT_H,
  GATE_REST_Z,
  P,
  RAIL_D,
  RAIL_H,
  RAIL_X0,
  RAIL_X1,
  RAIL_Y,
  RAIL_Z,
  SHUTTLE_D,
  SHUTTLE_DECK_H,
  SHUTTLE_W,
  SHUTTLE_Z,
  at,
} from './view';

const solid = (plan: Plan, z: number, h: number, steps = 6, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 32) => cylinder(cx, cy, r, z, h, P, steps);
const seg = (a: Point3, b: Point3) => pathOf([at(a), at(b)]);
const join = (list: string[]) => list.join('');

const byDepth = (pts: Flat[]) => [...pts].sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P));

// ─── 1. BASE PLATE, FEET, SPEC PLATE & FRONT CALIBRATION RULER ─────────────
const FEET = byDepth(corners(BASE, 18));
const BASE_SCREWS = corners(BASE, 8.5);
const SPEC_PLATE: Plan = { x: BASE.x + 16, y: BASE.y + BASE.d - 20, w: 50, d: 11, r: 2 };
const RULER_STRIP: Plan = { x: -84, y: BASE.y + BASE.d - 18, w: 168, d: 8.5, r: 1.5 };
const RULER_TICKS = topTicks(-76, 76, 4, 5, RULER_STRIP.y + 1, 0.8, [2.2, 4.2], P);

export const BASE_ART = {
  halo: haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P),
  feet: FEET.map(([x, y]) => [
    cyl(x, y, 7.2, -BASE_H - FOOT_H, 1.8, 28),
    cyl(x, y, 5.4, -BASE_H - FOOT_H + 1.8, FOOT_H - 1.8, 28),
  ]),
  slab: solid(BASE, -BASE_H, BASE_H, 8, 1.6),
  groove: planOutline(insetPlan(BASE, 4.5), 0, P),
  screwRings: join(BASE_SCREWS.map(([x, y]) => ring(x, y, 2.2, 0, P, 16))),
  screws: BASE_SCREWS.map(([x, y]) => at([x, y, 0])),
  specPlate: solid(SPEC_PLATE, 0, 0.9, 4),
  specPlateLine: planOutline(insetPlan(SPEC_PLATE, 1.5), 0.9, P),
  specPlateScrews: [
    at([SPEC_PLATE.x + 3.4, SPEC_PLATE.y + SPEC_PLATE.d / 2, 0.9]),
    at([SPEC_PLATE.x + SPEC_PLATE.w - 3.4, SPEC_PLATE.y + SPEC_PLATE.d / 2, 0.9]),
  ],
  specPlateRules: join(
    [0, 1, 2].map((row) =>
      onTop(
        [
          [SPEC_PLATE.x + 8.5, SPEC_PLATE.y + 3.2 + row * 2.2],
          [SPEC_PLATE.x + (row === 1 ? 30 : 41), SPEC_PLATE.y + 3.2 + row * 2.2],
        ],
        0.9,
        P,
      ),
    ),
  ),
  rulerStrip: solid(RULER_STRIP, 0, 0.8, 4),
  rulerBase: onTop([[-76, RULER_STRIP.y + 1], [76, RULER_STRIP.y + 1]], 0.8, P),
  rulerMinor: RULER_TICKS.minor,
  rulerMajor: RULER_TICKS.major,
  rulerZero: onTop([[0, RULER_STRIP.y], [0, RULER_STRIP.y + RULER_STRIP.d]], 0.8, P),
  rulerScrews: [
    at([RULER_STRIP.x + 2.8, RULER_STRIP.y + RULER_STRIP.d / 2, 0.8]),
    at([RULER_STRIP.x + RULER_STRIP.w - 2.8, RULER_STRIP.y + RULER_STRIP.d / 2, 0.8]),
  ],
};

// ─── 2. TWIN PRECISION GUIDEWAY RAILS & END-STOPS ──────────────────────────
const BED: Plan = { x: RAIL_X0 - 4, y: -RAIL_Y - 10, w: RAIL_X1 - RAIL_X0 + 8, d: (RAIL_Y + 10) * 2, r: 3 };

function bedGrid(): string {
  const lines: string[] = [];
  for (let x = BED.x + 14; x < BED.x + BED.w - 6; x += 14) {
    lines.push(onTop([[x, BED.y + 2], [x, BED.y + BED.d - 2]], 0.8, P));
  }
  return join(lines);
}

const RAIL_PLANS: Plan[] = [-RAIL_Y, RAIL_Y].map((y) => ({
  x: RAIL_X0,
  y: y - RAIL_D / 2,
  w: RAIL_X1 - RAIL_X0,
  d: RAIL_D,
  r: 1.1,
}));

const STOP_PLANS: Plan[] = [RAIL_X0 - 5.5, RAIL_X1].map((x) => ({
  x,
  y: -RAIL_Y - 6,
  w: 5.5,
  d: (RAIL_Y + 6) * 2,
  r: 1.4,
}));

export const RAIL_ART = {
  bed: solid(BED, 0, 0.8, 4),
  bedOutline: planOutline(insetPlan(BED, 2), 0.8, P),
  bedGrid: bedGrid(),
  rails: RAIL_PLANS.map((plan) => solid(plan, RAIL_Z, RAIL_H, 4, 0.5)),
  railScrews: RAIL_PLANS.flatMap((plan) => [
    at([plan.x + 8, plan.y + plan.d / 2, RAIL_Z + RAIL_H]),
    at([0, plan.y + plan.d / 2, RAIL_Z + RAIL_H]),
    at([plan.x + plan.w - 8, plan.y + plan.d / 2, RAIL_Z + RAIL_H]),
  ]),
  stops: STOP_PLANS.map((plan) => solid(plan, 0.8, 9.2, 4, 0.6)),
  stopScrews: STOP_PLANS.flatMap((plan) => [
    at([plan.x + plan.w / 2, -RAIL_Y, 10]),
    at([plan.x + plan.w / 2, RAIL_Y, 10]),
  ]),
  tierMarkers: [-68, 0, 66].map((x) =>
    solid({ x: x - 2.5, y: RAIL_Y + 6.2, w: 5, d: 3.4, r: 0.8 }, 0.8, 1.4, 3),
  ),
};

// ─── 3. STATION 01: CLIENT WEB & MOBILE CRADLE (LEFT) ──────────────────────
const CLIENT_BASE: Plan = { x: CLIENT_X - 10, y: -36, w: 30, d: 72, r: 4 };
const CLIENT_BODY: Plan = { x: CLIENT_X - 6, y: -28, w: 22, d: 56, r: 3.5 };
const CLIENT_SCREEN: Plan = { x: CLIENT_X - 2.5, y: -23, w: 15, d: 46, r: 2 };
const WAL_HOUSING: Plan = { x: CLIENT_X + 16, y: -12, w: 12, d: 24, r: 2.5 };

export const CLIENT_ART = {
  plinth: solid(CLIENT_BASE, 0, 4.5, 5, 0.6),
  plinthScrews: corners(CLIENT_BASE, 4).map(([x, y]) => at([x, y, 4.5])),
  bodyLower: solid(CLIENT_BODY, 4.5, 16, 6, 0.9),
  bodyUpper: solid(insetPlan(CLIENT_BODY, 1.2), 20.5, 13, 6, 0.8),
  screenBezel: solid(CLIENT_SCREEN, 33.5, 2.2, 4, 0.4),
  screenInset: planOutline(insetPlan(CLIENT_SCREEN, 2.2), 35.7, P),
  screenLines: join([0, 1, 2, 3].map((i) => onTop([[CLIENT_SCREEN.x + 3.5, CLIENT_SCREEN.y + 8 + i * 7], [CLIENT_SCREEN.x + 11.5, CLIENT_SCREEN.y + 8 + i * 7]], 35.7, P))),
  statusDots: [-16, -9, -2].map((y) => at([CLIENT_X + 14.5, y, 33.5])),
  knob: cyl(CLIENT_X + 12, 22, 3.6, 33.5, 3.8, 24),
  knobKnurl: knurl(CLIENT_X + 12, 22, 3.6, 33.5, 37.3, 24, P),
  knobDot: [at([CLIENT_X + 12, 22, 37.3])],
  walHousing: solid(WAL_HOUSING, 1.5, 11.5, 4, 0.6),
  walScrews: [
    at([WAL_HOUSING.x + 4, WAL_HOUSING.y + 4, 13]),
    at([WAL_HOUSING.x + 4, WAL_HOUSING.y + WAL_HOUSING.d - 4, 13]),
  ],
  walCap: solid({ x: -91, y: -4.2, w: 3.2, d: 8.4, r: 1.2 }, RAIL_Z + 1.5, 8, 3, 0.3),
  walCapSeat: [at([-91, 0, RAIL_Z + 5.5])],
  label: topMatrix([CLIENT_X + 5, 14], 35.7, P, 'x'),
};

// ─── 4. STATION 02: EDGE GATEWAY ARCH (SPLIT BACK / GATE / FRONT) ──────────
const BACK_PILLAR: Plan = { x: ARCH_X - ARCH_W / 2, y: ARCH_Y_BACK, w: ARCH_W, d: ARCH_PILLAR_D, r: 2 };
const FRONT_PILLAR: Plan = { x: ARCH_X - ARCH_W / 2, y: ARCH_Y_FRONT, w: ARCH_W, d: ARCH_PILLAR_D, r: 2 };
const BRIDGE: Plan = {
  x: ARCH_X - ARCH_W / 2 - 2,
  y: ARCH_Y_BACK - 2,
  w: ARCH_W + 4,
  d: ARCH_Y_FRONT + ARCH_PILLAR_D - ARCH_Y_BACK + 4,
  r: 2.5,
};
const GATE_BLADE: Plan = {
  x: ARCH_X - 3.6,
  y: ARCH_Y_BACK + ARCH_PILLAR_D + 1.5,
  w: 7.2,
  d: ARCH_Y_FRONT - (ARCH_Y_BACK + ARCH_PILLAR_D) - 3,
  r: 1.4,
};
const EDGE_DIAL_R = 8.5;
const EDGE_DIAL_Z = ARCH_H + 8;

export const EDGE_BACK_ART = {
  foot: solid(insetPlan(BACK_PILLAR, -3), 0, 2.8, 4, 0.4),
  footScrews: [
    at([BACK_PILLAR.x - 1, BACK_PILLAR.y + 2, 2.8]),
    at([BACK_PILLAR.x + BACK_PILLAR.w + 1, BACK_PILLAR.y + 2, 2.8]),
  ],
  pillarLower: solid(BACK_PILLAR, 2.8, 21.2, 4, 0.5),
  pillarBand: solid(insetPlan(BACK_PILLAR, -1.0), 24, 4.2, 4, 0.4),
  pillarUpper: solid(BACK_PILLAR, 28.2, ARCH_H - 28.2, 4, 0.7),
  guidePin: cyl(ARCH_X, ARCH_Y_BACK + ARCH_PILLAR_D + 0.5, 1.5, 14, ARCH_H - 16, 16),
};

export const EDGE_GATE_ART = {
  blade: solid(GATE_BLADE, GATE_REST_Z, 12, 4, 0.6),
  bladeRim: planOutline(insetPlan(GATE_BLADE, 1.6), GATE_REST_Z + 12, P),
  sensorPins: [-16, 0, 16].map((y) => at([ARCH_X, y, GATE_REST_Z + 12])),
  topBar: solid({ x: ARCH_X - 5, y: GATE_BLADE.y + 6, w: 10, d: GATE_BLADE.d - 12, r: 1.5 }, GATE_REST_Z + 12, 3.2, 4, 0.4),
};

export const EDGE_FRONT_ART = {
  foot: solid(insetPlan(FRONT_PILLAR, -3), 0, 2.8, 4, 0.4),
  footScrews: [
    at([FRONT_PILLAR.x - 1, FRONT_PILLAR.y + FRONT_PILLAR.d - 2, 2.8]),
    at([FRONT_PILLAR.x + FRONT_PILLAR.w + 1, FRONT_PILLAR.y + FRONT_PILLAR.d - 2, 2.8]),
  ],
  pillarLower: solid(FRONT_PILLAR, 2.8, 21.2, 4, 0.5),
  pillarBand: solid(insetPlan(FRONT_PILLAR, -1.0), 24, 4.2, 4, 0.4),
  pillarUpper: solid(FRONT_PILLAR, 28.2, ARCH_H - 28.2, 4, 0.7),
  bridge: solid(BRIDGE, ARCH_H, 8, 5, 0.9),
  bridgeGroove: planOutline(insetPlan(BRIDGE, 2.4), ARCH_H + 8, P),
  bridgeScrews: [
    at([BRIDGE.x + 3.5, BRIDGE.y + 4, ARCH_H + 8]),
    at([BRIDGE.x + BRIDGE.w - 3.5, BRIDGE.y + 4, ARCH_H + 8]),
    at([BRIDGE.x + 3.5, BRIDGE.y + BRIDGE.d - 4, ARCH_H + 8]),
    at([BRIDGE.x + BRIDGE.w - 3.5, BRIDGE.y + BRIDGE.d - 4, ARCH_H + 8]),
  ],
  dialBase: cyl(ARCH_X, 0, EDGE_DIAL_R + 2, EDGE_DIAL_Z, 2.2, 32),
  dialBody: cyl(ARCH_X, 0, EDGE_DIAL_R, EDGE_DIAL_Z + 2.2, 5.2, 36),
  dialKnurl: knurl(ARCH_X, 0, EDGE_DIAL_R, EDGE_DIAL_Z + 2.2, EDGE_DIAL_Z + 7.4, 36, P),
  dialRing: ring(ARCH_X, 0, EDGE_DIAL_R - 1.5, EDGE_DIAL_Z + 7.4, P, 32),
  dialHub: [at([ARCH_X, 0, EDGE_DIAL_Z + 7.4])],
  label: topMatrix([ARCH_X, ARCH_Y_FRONT + 5.5], ARCH_H + 8, P, 'x'),
};

export const EDGE_DIAL_TOP_Z = EDGE_DIAL_Z + 7.4;
export const EDGE_DIAL_RADIUS = EDGE_DIAL_R - 2;

// ─── 5. TRAVELING LIT SUBJECT: PAYLOAD SHUTTLE (AT REST x = 0) ─────────────
const SHUTTLE_DECK: Plan = { x: -SHUTTLE_W / 2, y: -SHUTTLE_D / 2, w: SHUTTLE_W, d: SHUTTLE_D, r: 3.5 };
const SHUTTLE_CAPSULE: Plan = { x: -SHUTTLE_W / 2 + 4.5, y: -SHUTTLE_D / 2 + 5, w: SHUTTLE_W - 9, d: SHUTTLE_D - 10, r: 6.5 };
const BUSHINGS: Plan[] = [-1, 1].flatMap((sx) =>
  [-RAIL_Y, RAIL_Y].map((y) => ({
    x: sx < 0 ? -SHUTTLE_W / 2 - 2 : SHUTTLE_W / 2 - 6.5,
    y: y - 4.2,
    w: 8.5,
    d: 8.4,
    r: 1.6,
  })),
);

export const SHUTTLE_ART = {
  halo: haloOf(insetPlan(SHUTTLE_DECK, 2), 0.9, 0.2, P),
  bushingsBack: BUSHINGS.filter((b) => b.y < 0).map((b) => solid(b, RAIL_Z - 0.5, RAIL_H + 3.2, 3, 0.4)),
  bushingsFront: BUSHINGS.filter((b) => b.y > 0).map((b) => solid(b, RAIL_Z - 0.5, RAIL_H + 3.2, 3, 0.4)),
  bushingScrews: BUSHINGS.map((b) => at([b.x + b.w / 2, b.y + b.d / 2, RAIL_Z + RAIL_H + 2.7])),
  deck: solid(SHUTTLE_DECK, SHUTTLE_Z, SHUTTLE_DECK_H, 5, 0.7),
  deckGroove: planOutline(insetPlan(SHUTTLE_DECK, 2.4), CAPSULE_Z, P),
  capsule: solid(SHUTTLE_CAPSULE, CAPSULE_Z, CAPSULE_H, 8, 1.2),
  capsuleInset: planOutline(insetPlan(SHUTTLE_CAPSULE, 3), CAPSULE_Z + CAPSULE_H, P, 8),
  capsuleCore: ring(0, 0, 4.2, CAPSULE_Z + CAPSULE_H, P, 24),
  capsuleCoreDot: [at([0, 0, CAPSULE_Z + CAPSULE_H])],
  pointer: solid({ x: -2.2, y: SHUTTLE_DECK.y + SHUTTLE_DECK.d, w: 4.4, d: 33, r: 0.8 }, 1.6, 2.0, 3, 0.3),
  pointerTip: seg([0, SHUTTLE_DECK.y + SHUTTLE_DECK.d + 33, 3.6], [0, SHUTTLE_DECK.y + SHUTTLE_DECK.d + 33, 0.9]),
};

// ─── 6. STATION 03: CORE 3-PLATTER STORAGE DRUM & ANALOG DIAL GAUGE ────────
const [DRX, DRY] = DRUM_CENTER;
const DRUM_PAD: Plan = { x: DRX - DRUM_R - 4, y: DRY - DRUM_R - 4, w: (DRUM_R + 4) * 2, d: (DRUM_R + 4) * 2, r: 4 };

function drumBolts(): Flat[] {
  const pts: Flat[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    pts.push(at([DRX + Math.cos(a) * (DRUM_R - 4.2), DRY + Math.sin(a) * (DRUM_R - 4.2), DRUM_BASE_Z + 33]));
  }
  return pts;
}

export const CORE_DRUM_ART = {
  pad: solid(DRUM_PAD, 0, DRUM_BASE_Z, 4, 0.5),
  padScrews: corners(DRUM_PAD, 3.6).map(([x, y]) => at([x, y, DRUM_BASE_Z])),
  platter1: cyl(DRX, DRY, DRUM_R, DRUM_BASE_Z, 9.5, 44),
  collar1: cyl(DRX, DRY, DRUM_R - 2.4, DRUM_BASE_Z + 9.5, 2.2, 36),
  platter2: cyl(DRX, DRY, DRUM_R, DRUM_BASE_Z + 11.7, 9.5, 44),
  collar2: cyl(DRX, DRY, DRUM_R - 2.4, DRUM_BASE_Z + 21.2, 2.2, 36),
  platter3: cyl(DRX, DRY, DRUM_R, DRUM_BASE_Z + 23.4, 9.6, 44),
  topRing: ring(DRX, DRY, DRUM_R - 2.4, DRUM_BASE_Z + 33, P, 40),
  innerHub: cyl(DRX, DRY, 6.2, DRUM_BASE_Z + 33, 3.2, 28),
  hubKnurl: knurl(DRX, DRY, 6.2, DRUM_BASE_Z + 33, DRUM_BASE_Z + 36.2, 28, P),
  bolts: drumBolts(),
  plungerBlock: solid({ x: 98, y: -7.5, w: 10, d: 15, r: 2 }, 0.8, 11, 4, 0.5),
  plungerScrews: [at([103, -4, 11.8]), at([103, 4, 11.8])],
  plungerCap: solid({ x: 84, y: -4.2, w: 3.2, d: 8.4, r: 1.2 }, RAIL_Z + 1.5, 8, 3, 0.3),
  plungerCapSeat: [at([87.2, 0, RAIL_Z + 5.5])],
  conduitFrom: at([DRX, DRY + DRUM_R, DRUM_BASE_Z + 5]),
  conduitVia: [at([DRX, 4, DRUM_BASE_Z + 5]), at([DIAL_CENTER[0], 4, DIAL_Z + 2])],
  conduitTo: at([DIAL_CENTER[0], DIAL_CENTER[1] - DIAL_R, DIAL_Z + 2]),
};

const [DX, DY] = DIAL_CENTER;
const DIAL_STAND: Plan = { x: DX - 16, y: DY - 15, w: 32, d: 30, r: 3.5 };
const DIAL_TICKS = radialTicks(DX, DY, DIAL_R - 2.4, DIAL_TICKS_COUNT, 5, DIAL_TOP, [1.6, 3.1], P);
const LIMIT_ANGLE = (15 / DIAL_TICKS_COUNT) * Math.PI * 2;
const R_LIMIT = DIAL_R - 1.4;

export const DIAL_ART = {
  stand: solid(DIAL_STAND, 0, DIAL_Z, 4, 0.6),
  standScrews: corners(DIAL_STAND, 3.4).map(([x, y]) => at([x, y, DIAL_Z])),
  sleeve: solid({ x: 106, y: DY - 2.8, w: DX - DIAL_R - 105.4, d: 5.6, r: 1.2 }, DIAL_Z + 1.5, 4.6, 3),
  puck: cyl(DX, DY, DIAL_R, DIAL_Z, DIAL_H, 56),
  band: sideArc(DX, DY, DIAL_R, DIAL_Z + DIAL_H - 3, P, 40),
  knurl: knurl(DX, DY, DIAL_R, DIAL_Z + DIAL_H - 3, DIAL_Z + DIAL_H, 52, P),
  bezel: ring(DX, DY, DIAL_R - 1, DIAL_TOP, P, 56),
  face: ring(DX, DY, DIAL_R - 2.4, DIAL_TOP, P, 56),
  minor: DIAL_TICKS.minor,
  major: DIAL_TICKS.major,
  limitDots: [-1, 1].map((side) =>
    at([DX + Math.sin(side * LIMIT_ANGLE) * R_LIMIT, DY - Math.cos(side * LIMIT_ANGLE) * R_LIMIT, DIAL_TOP]),
  ),
  crown: solid({ x: DX + DIAL_R - 0.6, y: DY - 2.4, w: 4.2, d: 4.8, r: 1.1 }, DIAL_Z + 2, 4.2, 3),
  crownCap: solid({ x: DX + DIAL_R + 3.4, y: DY - 3.2, w: 2.6, d: 6.4, r: 1.2 }, DIAL_Z + 1.2, 5.8, 3),
  label: topMatrix([DX, DY + 5.8], DIAL_TOP, P, 'x'),
  hubDot: [at([DX, DY, DIAL_TOP + 0.15])],
};
