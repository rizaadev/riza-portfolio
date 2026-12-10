import { boxCorners, fitProjection, iso, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 760;
export const HEIGHT = 365;
export const AZIMUTH = 50;
export const ELEVATION = 30;

export const BASE: Plan = { x: -168, y: -68, w: 342, d: 138, r: 9 };
export const BASE_H = 10;
export const FOOT_H = 5;

// Twin rail along center for AST/Build Token Shuttle
export const RAIL_X0 = -84;
export const RAIL_X1 = 88;
export const RAIL_Y = 14;
export const RAIL_Z = 1.6;
export const RAIL_H = 4.5;
export const RAIL_D = 4;

// AST Typecheck Gate centered at x = -18
export const GATE_X = -18;
export const GATE_W = 13;
export const GATE_Y_BACK = -38;
export const GATE_Y_FRONT = 26;
export const GATE_PILLAR_D = 11;
export const GATE_H = 52;
export const GATE_REST_Z = 20;

// Bundler Drum & Output Gauge on the right
export const DRUM_CENTER: Flat = [126, -26];
export const DRUM_R = 19;
export const DRUM_Z = 2;

export const DIAL_CENTER: Flat = [132, 24];
export const DIAL_R = 16.5;
export const DIAL_Z = 3.5;
export const DIAL_H = 8.5;
export const DIAL_TOP = DIAL_Z + DIAL_H;

export const P = fitProjection(
  [
    ...boxCorners(BASE, -BASE_H - FOOT_H, 0),
    [-162, -56, 46],
    [GATE_X - 10, GATE_Y_BACK - 4, GATE_H + 16],
    [DRUM_CENTER[0] + DRUM_R + 4, DRUM_CENTER[1] - DRUM_R, 44],
    [DIAL_CENTER[0] + DIAL_R + 8, DIAL_CENTER[1] + DIAL_R, DIAL_TOP + 4],
  ],
  WIDTH,
  HEIGHT,
  { pad: 22, azimuth: AZIMUTH, elevation: ELEVATION },
);

export const at = (point: Point3): Flat => iso(point, P);

const ORIGIN = at([0, 0, 0]);
const sub = (a: Flat, b: Flat): Flat => [a[0] - b[0], a[1] - b[1]];
export const EX = sub(at([1, 0, 0]), ORIGIN);
export const EZ = sub(at([0, 0, 1]), ORIGIN);

const fine = (value: number) => Math.round(value * 100) / 100;

export const shift = (dx: number, dz = 0) =>
  `translate(${fine(EX[0] * dx + EZ[0] * dz)} ${fine(EX[1] * dx + EZ[1] * dz)})`;
