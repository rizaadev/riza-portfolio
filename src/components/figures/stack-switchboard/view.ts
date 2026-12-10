import { boxCorners, fitProjection, iso, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 760;
export const HEIGHT = 315;
export const AZIMUTH = 50;
export const ELEVATION = 30;

export const BASE: Plan = { x: -166, y: -58, w: 332, d: 118, r: 9 };
export const BASE_H = 9.5;
export const FOOT_H = 4.5;

export const RAIL_X0 = -132;
export const RAIL_X1 = 132;
export const RAIL_Y = 30;
export const RAIL_Z = 1.6;
export const RAIL_H = 4.2;

export const P = fitProjection(
  [
    ...boxCorners(BASE, -BASE_H - FOOT_H, 0),
    [-142, -46, 36],
    [142, -46, 38],
    [136, 48, 22],
  ],
  WIDTH,
  HEIGHT,
  { pad: 20, azimuth: AZIMUTH, elevation: ELEVATION },
);

export const at = (point: Point3): Flat => iso(point, P);

const ORIGIN = at([0, 0, 0]);
const sub = (a: Flat, b: Flat): Flat => [a[0] - b[0], a[1] - b[1]];
export const EX = sub(at([1, 0, 0]), ORIGIN);
export const EZ = sub(at([0, 0, 1]), ORIGIN);

const fine = (value: number) => Math.round(value * 100) / 100;

export const shift = (dx: number, dz = 0) =>
  `translate(${fine(EX[0] * dx + EZ[0] * dz)} ${fine(EX[1] * dx + EZ[1] * dz)})`;
