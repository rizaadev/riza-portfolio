import { boxCorners, fitProjection, iso, sideMatrix, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 540;
export const HEIGHT = 390;
export const AZIMUTH = 60;
export const ELEVATION = 16;

// Hero Upright Smartphone standing vertically, facing viewer!
export const PHONE_X = -52;
export const PHONE_Y = -8;
export const PHONE_W = 94;
export const PHONE_D = 11;
export const PHONE_Z = 14;
export const PHONE_H = 180;

// Floating 3D Notification Card hovering beside the smartphone
export const TOAST_X = 56;
export const TOAST_Y = 2;
export const TOAST_W = 86;
export const TOAST_D = 6;
export const TOAST_Z = 114;
export const TOAST_H = 44;

// Floating 3D Metric Chip hovering lower-right
export const CHIP_X = 54;
export const CHIP_Y = 8;
export const CHIP_W = 78;
export const CHIP_D = 5.5;
export const CHIP_Z = 42;
export const CHIP_H = 38;

const PHONE_PLAN: Plan = { x: PHONE_X, y: PHONE_Y, w: PHONE_W, d: PHONE_D, r: 5 };

export const P = fitProjection(
  [
    ...boxCorners(PHONE_PLAN, 0, PHONE_Z + PHONE_H + 8),
    [TOAST_X + TOAST_W + 6, TOAST_Y + TOAST_D, TOAST_Z + TOAST_H + 14],
    [PHONE_X - 18, PHONE_Y + 26, 0],
    [CHIP_X + CHIP_W + 6, CHIP_Y + CHIP_D, CHIP_Z],
  ],
  WIDTH,
  HEIGHT,
  { pad: 20, azimuth: AZIMUTH, elevation: ELEVATION },
);

export const at = (point: Point3): Flat => iso(point, P);

const ORIGIN = at([0, 0, 0]);
const sub = (a: Flat, b: Flat): Flat => [a[0] - b[0], a[1] - b[1]];
export const EZ = sub(at([0, 0, 1]), ORIGIN);
const fine = (v: number) => Math.round(v * 100) / 100;

export const shiftZ = (dz: number) => `translate(${fine(EZ[0] * dz)} ${fine(EZ[1] * dz)})`;

export const PHONE_SCREEN_MATRIX = sideMatrix(
  [PHONE_X + 4.5, PHONE_Y + PHONE_D + 0.18],
  PHONE_Z + PHONE_H - 4.5,
  P,
  'left',
);
export const PHONE_SCREEN_W = PHONE_W - 9;
export const PHONE_SCREEN_H = PHONE_H - 9;

export const TOAST_FACE_MATRIX = sideMatrix(
  [TOAST_X + 2.5, TOAST_Y + TOAST_D + 0.15],
  TOAST_Z + TOAST_H - 2.5,
  P,
  'left',
);
export const TOAST_FACE_W = TOAST_W - 5;
export const TOAST_FACE_H = TOAST_H - 5;

export const CHIP_FACE_MATRIX = sideMatrix(
  [CHIP_X + 2.5, CHIP_Y + CHIP_D + 0.15],
  CHIP_Z + CHIP_H - 2.5,
  P,
  'left',
);
export const CHIP_FACE_W = CHIP_W - 5;
export const CHIP_FACE_H = CHIP_H - 5;
