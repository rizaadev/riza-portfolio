import { boxCorners, fitProjection, iso, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 540;
export const HEIGHT = 375;
export const AZIMUTH = 48;
export const ELEVATION = 30;

export const BASE: Plan = { x: -116, y: -68, w: 232, d: 136, r: 9 };
export const BASE_H = 9;
export const FOOT_H = 4.5;

// Smartphone stack centered at x = -28, y = 4
export const PHONE_X = -72;
export const PHONE_Y = -28;
export const PHONE_W = 88;
export const PHONE_D = 62;

// Cloud Sync Relay Tower on right
export const TOWER_CENTER: Flat = [72, -10];
export const TOWER_R = 19;
export const TOWER_Z = 2;

export const P = fitProjection(
  [
    ...boxCorners(BASE, -BASE_H - FOOT_H, 0),
    [PHONE_X, PHONE_Y - 16, 74],
    [PHONE_X + PHONE_W, PHONE_Y + PHONE_D, 66],
    [TOWER_CENTER[0] + TOWER_R + 4, TOWER_CENTER[1] - TOWER_R, 48],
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
