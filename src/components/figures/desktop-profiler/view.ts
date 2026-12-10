import { boxCorners, fitProjection, iso, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 540;
export const HEIGHT = 375;
export const AZIMUTH = 48;
export const ELEVATION = 30;

export const BASE: Plan = { x: -116, y: -68, w: 232, d: 136, r: 9 };
export const BASE_H = 9;
export const FOOT_H = 4.5;

export const KNOB_CENTER: Flat = [8, 8];
export const KNOB_TOP_Z = 18.8;

export const DIAL_CENTER: Flat = [74, 16];
export const DIAL_R = 19;
export const DIAL_Z = 3.5;
export const DIAL_H = 9;
export const DIAL_TOP = DIAL_Z + DIAL_H;

export const P = fitProjection(
  [
    ...boxCorners(BASE, -BASE_H - FOOT_H, 0),
    [-92, -56, 62],
    [48, -56, 62],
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

export const shiftZ = (dz: number) => `translate(${fine(EZ[0] * dz)} ${fine(EZ[1] * dz)})`;
