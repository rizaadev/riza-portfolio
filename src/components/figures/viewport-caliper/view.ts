import { boxCorners, fitProjection, iso, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 640;
export const HEIGHT = 345;
export const AZIMUTH = 50;
export const ELEVATION = 30;

export const BASE: Plan = { x: -146, y: -68, w: 296, d: 136, r: 9 };
export const BASE_H = 9.5;
export const FOOT_H = 4.5;

// Caliper main precision beam along the back
export const BEAM_X0 = -104;
export const BEAM_X1 = 104;
export const BEAM_Y = -44;
export const BEAM_D = 14;
export const BEAM_Z = 2;
export const BEAM_H = 9;

// Fixed left jaw inner face sits at SCREEN_LEFT_X
export const SCREEN_LEFT_X = -82;
export const SCREEN_Y = -20;
export const SCREEN_D = 54;
export const SCREEN_Z = 4;
export const SCREEN_H = 11;

// Right analog 60Hz cadence dial
export const DIAL_CENTER: Flat = [122, 18];
export const DIAL_R = 16;
export const DIAL_Z = 3.5;
export const DIAL_H = 8;
export const DIAL_TOP = DIAL_Z + DIAL_H;

export const P = fitProjection(
  [
    ...boxCorners(BASE, -BASE_H - FOOT_H, 0),
    [-108, -50, 36],
    [108, -50, 34],
    [DIAL_CENTER[0] + DIAL_R + 6, DIAL_CENTER[1] + DIAL_R + 4, DIAL_TOP + 4],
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
