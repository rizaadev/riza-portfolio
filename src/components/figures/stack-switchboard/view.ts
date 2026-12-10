import { boxCorners, fitProjection, iso, sideMatrix, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 780;
export const HEIGHT = 330;
export const AZIMUTH = 60;
export const ELEVATION = 20;

export const ISLAND_X = {
  frontend: -144,
  mobile: -48,
  backend: 46,
  devops: 146,
} as const;

const BOUNDS_FLOOR: Plan = { x: -182, y: -44, w: 368, d: 90, r: 8 };

export const P = fitProjection(
  [
    ...boxCorners(BOUNDS_FLOOR, 0, 12),
    [-176, -24, 96],
    [46, -28, 108],
    [176, 36, 98],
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

// Front-facing screen & rack projection matrices
export const WEB_FACE = sideMatrix([ISLAND_X.frontend - 28, 6.15], 76, P, 'left');
export const MOB_FACE = sideMatrix([ISLAND_X.mobile - 14, 10.15], 76, P, 'left');
export const RACK_FACE = sideMatrix([ISLAND_X.backend - 24, 12.15], 88, P, 'left');
export const EDGE_FACE = sideMatrix([ISLAND_X.devops - 22, 8.15], 76, P, 'left');
