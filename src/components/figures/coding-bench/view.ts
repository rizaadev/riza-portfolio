import { boxCorners, fitProjection, iso, sideMatrix, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 780;
export const HEIGHT = 390;
// Turned toward the viewer so both front monitors are wide, crisp, and super easy to read!
export const AZIMUTH = 62;
export const ELEVATION = 18;

// Sleek floating developer desk surface (NOT a test-rig slab with feet or ruler!)
export const DESK: Plan = { x: -168, y: -56, w: 336, d: 118, r: 8 };
export const DESK_H = 5;

// Primary IDE Monitor (left/center, facing front-left viewer)
export const IDE_X = -152;
export const IDE_Y = -42;
export const IDE_W = 178;
export const IDE_D = 8;
export const IDE_Z = 22;
export const IDE_H = 104;

// Companion Live Preview Monitor (right, facing front-left viewer)
export const PREVIEW_X = 40;
export const PREVIEW_Y = -36;
export const PREVIEW_W = 114;
export const PREVIEW_D = 8;
export const PREVIEW_Z = 22;
export const PREVIEW_H = 104;

export const P = fitProjection(
  [
    ...boxCorners(DESK, -DESK_H, 0),
    [IDE_X, IDE_Y, IDE_Z + IDE_H + 8],
    [PREVIEW_X + PREVIEW_W, PREVIEW_Y + PREVIEW_D, PREVIEW_Z + PREVIEW_H + 8],
    [164, 58, 12],
  ],
  WIDTH,
  HEIGHT,
  { pad: 18, azimuth: AZIMUTH, elevation: ELEVATION },
);

export const at = (point: Point3): Flat => iso(point, P);

const ORIGIN = at([0, 0, 0]);
const sub = (a: Flat, b: Flat): Flat => [a[0] - b[0], a[1] - b[1]];
export const EZ = sub(at([0, 0, 1]), ORIGIN);
const fine = (v: number) => Math.round(v * 100) / 100;

export const shiftZ = (dz: number) => `translate(${fine(EZ[0] * dz)} ${fine(EZ[1] * dz)})`;

// Exact screen-face projection matrices (maps 2D UI coords 0..W, 0..H onto the front glass of each monitor!)
export const IDE_SCREEN_MATRIX = sideMatrix([IDE_X + 4, IDE_Y + IDE_D + 0.15], IDE_Z + IDE_H - 4, P, 'left');
export const IDE_SCREEN_W = IDE_W - 8;
export const IDE_SCREEN_H = IDE_H - 8;

export const PREVIEW_SCREEN_MATRIX = sideMatrix(
  [PREVIEW_X + 4, PREVIEW_Y + PREVIEW_D + 0.15],
  PREVIEW_Z + PREVIEW_H - 4,
  P,
  'left',
);
export const PREVIEW_SCREEN_W = PREVIEW_W - 8;
export const PREVIEW_SCREEN_H = PREVIEW_H - 8;
