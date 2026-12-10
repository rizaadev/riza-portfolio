import { boxCorners, fitProjection, iso, sideMatrix, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 540;
export const HEIGHT = 390;
export const AZIMUTH = 62;
export const ELEVATION = 18;

// Pro Display Monitor facing the viewer!
export const MON_X = -94;
export const MON_Y = -28;
export const MON_W = 190;
export const MON_D = 8;
export const MON_Z = 28;
export const MON_H = 116;

const DESK_SHADOW: Plan = { x: -102, y: -32, w: 206, d: 86, r: 8 };

export const P = fitProjection(
  [
    ...boxCorners(DESK_SHADOW, 0, 8),
    [MON_X, MON_Y, MON_Z + MON_H + 8],
    [MON_X + MON_W + 6, MON_Y + MON_D, MON_Z + MON_H + 8],
    [MON_X + MON_W + 10, 56, 8],
  ],
  WIDTH,
  HEIGHT,
  { pad: 18, azimuth: AZIMUTH, elevation: ELEVATION },
);

export const at = (point: Point3): Flat => iso(point, P);

export const DESK_SCREEN_MATRIX = sideMatrix(
  [MON_X + 4.5, MON_Y + MON_D + 0.16],
  MON_Z + MON_H - 4.5,
  P,
  'left',
);
export const DESK_SCREEN_W = MON_W - 9;
export const DESK_SCREEN_H = MON_H - 9;
