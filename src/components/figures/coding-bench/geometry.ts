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
  DRUM_CENTER,
  DRUM_R,
  DRUM_Z,
  FOOT_H,
  GATE_H,
  GATE_PILLAR_D,
  GATE_REST_Z,
  GATE_W,
  GATE_X,
  GATE_Y_BACK,
  GATE_Y_FRONT,
  P,
  RAIL_D,
  RAIL_H,
  RAIL_X0,
  RAIL_X1,
  RAIL_Y,
  RAIL_Z,
  at,
} from './view';

const solid = (plan: Plan, z: number, h: number, steps = 5, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 32) => cylinder(cx, cy, r, z, h, P, steps);
const join = (list: string[]) => list.join('');
const byDepth = (pts: Flat[]) => [...pts].sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P));

// 1. Base Plate & Calibration Phase Ruler
const FEET = byDepth(corners(BASE, 18));
const BASE_SCREWS = corners(BASE, 8.5);
const RULER_STRIP: Plan = { x: -82, y: BASE.y + BASE.d - 18, w: 170, d: 8.5, r: 1.5 };
const RULER_TICKS = topTicks(-74, 78, 4, 4, RULER_STRIP.y + 1, 0.8, [2.1, 4], P);

export const BENCH_BASE_ART = {
  halo: haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P),
  feet: FEET.map(([x, y]) => [
    cyl(x, y, 7, -BASE_H - FOOT_H, 1.8, 28),
    cyl(x, y, 5.2, -BASE_H - FOOT_H + 1.8, FOOT_H - 1.8, 28),
  ]),
  slab: solid(BASE, -BASE_H, BASE_H, 8, 1.5),
  groove: planOutline(insetPlan(BASE, 4.5), 0, P),
  screwRings: join(BASE_SCREWS.map(([x, y]) => ring(x, y, 2.2, 0, P, 16))),
  screws: BASE_SCREWS.map(([x, y]) => at([x, y, 0])),
  rulerStrip: solid(RULER_STRIP, 0, 0.8, 4),
  rulerBase: onTop([[-74, RULER_STRIP.y + 1], [78, RULER_STRIP.y + 1]], 0.8, P),
  rulerMinor: RULER_TICKS.minor,
  rulerMajor: RULER_TICKS.major,
  rulerScrews: [
    at([RULER_STRIP.x + 3, RULER_STRIP.y + RULER_STRIP.d / 2, 0.8]),
    at([RULER_STRIP.x + RULER_STRIP.w - 3, RULER_STRIP.y + RULER_STRIP.d / 2, 0.8]),
  ],
  phaseDetents: [-66, -18, 30, 70].map((x) =>
    solid({ x: x - 2.4, y: RULER_STRIP.y - 4.4, w: 4.8, d: 3.2, r: 0.7 }, 0, 1.4, 3),
  ),
};

// 2. Twin Rails & Bed
const BED: Plan = { x: RAIL_X0 - 4, y: -RAIL_Y - 8, w: RAIL_X1 - RAIL_X0 + 8, d: (RAIL_Y + 8) * 2, r: 2.5 };
const RAIL_PLANS: Plan[] = [-RAIL_Y, RAIL_Y].map((y) => ({
  x: RAIL_X0,
  y: y - RAIL_D / 2,
  w: RAIL_X1 - RAIL_X0,
  d: RAIL_D,
  r: 1,
}));
const STOPS: Plan[] = [RAIL_X0 - 5, RAIL_X1].map((x) => ({
  x,
  y: -RAIL_Y - 5,
  w: 5,
  d: (RAIL_Y + 5) * 2,
  r: 1.2,
}));

export const BENCH_RAIL_ART = {
  bed: solid(BED, 0, 0.8, 4),
  bedOutline: planOutline(insetPlan(BED, 2), 0.8, P),
  stops: STOPS.map((plan) => solid(plan, 0.8, 8.5, 4, 0.5)),
  stopScrews: STOPS.flatMap((plan) => [at([plan.x + 2.5, -RAIL_Y, 9.3]), at([plan.x + 2.5, RAIL_Y, 9.3])]),
  rails: RAIL_PLANS.map((plan) => solid(plan, RAIL_Z, RAIL_H, 4, 0.4)),
  railScrews: RAIL_PLANS.flatMap((plan) => [
    at([plan.x + 8, plan.y + plan.d / 2, RAIL_Z + RAIL_H]),
    at([0, plan.y + plan.d / 2, RAIL_Z + RAIL_H]),
    at([plan.x + plan.w - 8, plan.y + plan.d / 2, RAIL_Z + RAIL_H]),
  ]),
};

// 3. Station 01: Upright Code Editor Screen + 65% Mechanical Keyboard
const MONITOR_BASE: Plan = { x: -156, y: -56, w: 54, d: 18, r: 2.5 };
const MONITOR_SCREEN: Plan = { x: -153, y: -53, w: 48, d: 11, r: 2 };
const KB_CASE: Plan = { x: -156, y: -28, w: 62, d: 52, r: 3.5 };
const KB_PLATE: Plan = { x: -151, y: -23, w: 52, d: 42, r: 2 };

// 12 sculpted keycaps (3 rows x 4 cols) — indices 5 & 10 move dynamically when typing!
const KEY_PLANS: { plan: Plan; animated: boolean }[] = [];
for (let row = 0; row < 3; row++) {
  for (let col = 0; col < 4; col++) {
    const isSpace = row === 2 && col === 1;
    if (row === 2 && col === 2) continue;
    KEY_PLANS.push({
      plan: {
        x: KB_PLATE.x + 3 + col * 11.8,
        y: KB_PLATE.y + 3.5 + row * 12.2,
        w: isSpace ? 21.8 : 10,
        d: 9.8,
        r: 1.4,
      },
      animated: (row === 1 && col === 1) || isSpace,
    });
  }
}

export const KEYBOARD_ART = {
  monitorPlinth: solid(MONITOR_BASE, 0, 5, 4, 0.5),
  monitorBody: solid(MONITOR_SCREEN, 5, 32, 5, 0.8),
  monitorTopRim: planOutline(insetPlan(MONITOR_SCREEN, 2), 37, P),
  monitorLabel: topMatrix([-129, -47.5], 37, P, 'x'),
  kbCase: solid(KB_CASE, 0, 8.5, 5, 0.9),
  kbPlate: solid(KB_PLATE, 8.5, 1.4, 4),
  staticKeys: KEY_PLANS.filter((k) => !k.animated).map((k) => solid(k.plan, 9.9, 4.4, 3, 0.4)),
  activeKeys: KEY_PLANS.filter((k) => k.animated).map((k) => solid(k.plan, 9.9, 4.4, 3, 0.4)),
  knobBase: cyl(-100, -18, 4.4, 8.5, 2.2, 24),
  knob: cyl(-100, -18, 3.6, 10.7, 4.2, 24),
  knobKnurl: knurl(-100, -18, 3.6, 10.7, 14.9, 20, P),
  knobDot: [at([-100, -18, 14.9])],
  kbScrews: corners(KB_CASE, 3.5).map(([x, y]) => at([x, y, 8.5])),
  kbLabel: topMatrix([-125, 22], 8.5, P, 'x'),
};

// 4. Station 02: AST & Typecheck Gate (Split Back / Gate / Front in painter's order)
const BACK_P: Plan = { x: GATE_X - GATE_W / 2, y: GATE_Y_BACK, w: GATE_W, d: GATE_PILLAR_D, r: 1.8 };
const FRONT_P: Plan = { x: GATE_X - GATE_W / 2, y: GATE_Y_FRONT, w: GATE_W, d: GATE_PILLAR_D, r: 1.8 };
const BRIDGE: Plan = {
  x: GATE_X - GATE_W / 2 - 2,
  y: GATE_Y_BACK - 2,
  w: GATE_W + 4,
  d: GATE_Y_FRONT + GATE_PILLAR_D - GATE_Y_BACK + 4,
  r: 2.2,
};
const GATE_BLADE: Plan = {
  x: GATE_X - 3.4,
  y: GATE_Y_BACK + GATE_PILLAR_D + 1.5,
  w: 6.8,
  d: GATE_Y_FRONT - (GATE_Y_BACK + GATE_PILLAR_D) - 3,
  r: 1.2,
};

export const GATE_BACK_ART = {
  foot: solid(insetPlan(BACK_P, -2.6), 0, 2.6, 4, 0.4),
  pillarLower: solid(BACK_P, 2.6, 19.4, 4, 0.5),
  pillarBand: solid(insetPlan(BACK_P, -0.9), 22, 4, 4, 0.4),
  pillarUpper: solid(BACK_P, 26, GATE_H - 26, 4, 0.6),
};

export const GATE_SHUTTER_ART = {
  blade: solid(GATE_BLADE, GATE_REST_Z, 11, 4, 0.5),
  bladeRim: planOutline(insetPlan(GATE_BLADE, 1.5), GATE_REST_Z + 11, P),
  pins: [-14, 0, 14].map((y) => at([GATE_X, y, GATE_REST_Z + 11])),
};

export const GATE_FRONT_ART = {
  foot: solid(insetPlan(FRONT_P, -2.6), 0, 2.6, 4, 0.4),
  pillarLower: solid(FRONT_P, 2.6, 19.4, 4, 0.5),
  pillarBand: solid(insetPlan(FRONT_P, -0.9), 22, 4, 4, 0.4),
  pillarUpper: solid(FRONT_P, 26, GATE_H - 26, 4, 0.6),
  bridge: solid(BRIDGE, GATE_H, 7.5, 5, 0.8),
  bridgeGroove: planOutline(insetPlan(BRIDGE, 2.2), GATE_H + 7.5, P),
  beaconBase: cyl(GATE_X, -6, 7.2, GATE_H + 7.5, 2.2, 28),
  beaconCap: cyl(GATE_X, -6, 5.6, GATE_H + 9.7, 4.4, 28),
  beaconKnurl: knurl(GATE_X, -6, 5.6, GATE_H + 9.7, GATE_H + 14.1, 24, P),
  beaconDot: [at([GATE_X, -6, GATE_H + 14.1])],
  label: topMatrix([GATE_X, GATE_Y_FRONT + 5.5], GATE_H + 7.5, P, 'x'),
};

// 5. Traveling Lit Cyan AST/Build Token Shuttle (at x = 0)
const SHUTTLE_DECK: Plan = { x: -16, y: -17, w: 32, d: 34, r: 3 };
const SHUTTLE_CAP: Plan = { x: -12, y: -12.5, w: 24, d: 25, r: 5.5 };
const BUSHINGS: Plan[] = [-1, 1].flatMap((sx) =>
  [-RAIL_Y, RAIL_Y].map((y) => ({
    x: sx < 0 ? -18 : 10,
    y: y - 3.6,
    w: 8,
    d: 7.2,
    r: 1.4,
  })),
);

export const PACKET_ART = {
  halo: haloOf(insetPlan(SHUTTLE_DECK, 2), 0.9, 0.2, P),
  bushingsBack: BUSHINGS.filter((b) => b.y < 0).map((b) => solid(b, RAIL_Z - 0.4, RAIL_H + 2.8, 3, 0.4)),
  bushingsFront: BUSHINGS.filter((b) => b.y > 0).map((b) => solid(b, RAIL_Z - 0.4, RAIL_H + 2.8, 3, 0.4)),
  deck: solid(SHUTTLE_DECK, RAIL_Z + RAIL_H - 0.8, 3.8, 4, 0.6),
  capsule: solid(SHUTTLE_CAP, RAIL_Z + RAIL_H + 3, 10.5, 7, 1.1),
  capsuleInset: planOutline(insetPlan(SHUTTLE_CAP, 2.8), RAIL_Z + RAIL_H + 13.5, P, 6),
  capsuleRing: ring(0, 0, 3.6, RAIL_Z + RAIL_H + 13.5, P, 24),
  capsuleDot: [at([0, 0, RAIL_Z + RAIL_H + 13.5])],
  pointer: solid({ x: -2, y: 17, w: 4, d: 30, r: 0.7 }, 1.6, 1.8, 3, 0.3),
};

// 6. Bundler Drum & Output Gzip Gauge (Right)
const [DRX, DRY] = DRUM_CENTER;
const DRUM_PAD: Plan = { x: DRX - DRUM_R - 4, y: DRY - DRUM_R - 4, w: (DRUM_R + 4) * 2, d: (DRUM_R + 4) * 2, r: 4 };
const [DX, DY] = DIAL_CENTER;
const DIAL_STAND: Plan = { x: DX - 15.5, y: DY - 14.5, w: 31, d: 29, r: 3.2 };
const DIAL_TICKS = radialTicks(DX, DY, DIAL_R - 2.3, 20, 5, DIAL_TOP, [1.5, 3], P);

export const BUNDLER_ART = {
  pad: solid(DRUM_PAD, 0, DRUM_Z, 4, 0.5),
  padScrews: corners(DRUM_PAD, 3.4).map(([x, y]) => at([x, y, DRUM_Z])),
  tier1: cyl(DRX, DRY, DRUM_R, DRUM_Z, 9.5, 44),
  collar1: cyl(DRX, DRY, DRUM_R - 2.2, DRUM_Z + 9.5, 2, 36),
  tier2: cyl(DRX, DRY, DRUM_R, DRUM_Z + 11.5, 9.5, 44),
  collar2: cyl(DRX, DRY, DRUM_R - 2.2, DRUM_Z + 21, 2, 36),
  tier3: cyl(DRX, DRY, DRUM_R, DRUM_Z + 23, 9.5, 44),
  topRing: ring(DRX, DRY, DRUM_R - 2.4, DRUM_Z + 32.5, P, 40),
  hub: cyl(DRX, DRY, 6.2, DRUM_Z + 32.5, 3.4, 28),
  hubKnurl: knurl(DRX, DRY, 6.2, DRUM_Z + 32.5, DRUM_Z + 35.9, 28, P),
  hubDot: [at([DRX, DRY, DRUM_Z + 35.9])],
  conduitFrom: at([DRX, DRY + DRUM_R, DRUM_Z + 5]),
  conduitVia: [at([DRX, 4, DRUM_Z + 5]), at([DX, 4, DIAL_Z + 2])],
  conduitTo: at([DX, DY - DIAL_R, DIAL_Z + 2]),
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
  hubDialDot: [at([DX, DY, DIAL_TOP + 0.15])],
};
export const DRUM_TOP_Z = DRUM_Z + 35.9;
