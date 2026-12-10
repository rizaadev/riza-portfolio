import { boxCorners, fitProjection, iso, sideMatrix, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 660;
export const HEIGHT = 345;
export const AZIMUTH = 62;
export const ELEVATION = 18;

// 1. Desktop Monitor (Left-Back)
export const DESK_X = -152;
export const DESK_Y = -28;
export const DESK_W = 160;
export const DESK_D = 7.5;
export const DESK_Z = 22;
export const DESK_H = 98;

// 2. Tablet (Center-Right)
export const TAB_X = 24;
export const TAB_Y = -4;
export const TAB_W = 78;
export const TAB_D = 6.5;
export const TAB_Z = 8;
export const TAB_H = 94;

// 3. Smartphone (Front-Right)
export const MOB_X = 114;
export const MOB_Y = 18;
export const MOB_W = 46;
export const MOB_D = 6.5;
export const MOB_Z = 6;
export const MOB_H = 84;

const SHADOW_BOX: Plan = { x: -158, y: -32, w: 326, d: 72, r: 10 };

export const P = fitProjection(
  [
    ...boxCorners(SHADOW_BOX, 0, 10),
    [DESK_X, DESK_Y, DESK_Z + DESK_H + 10],
    [TAB_X + TAB_W, TAB_Y + TAB_D, TAB_Z + TAB_H + 10],
    [MOB_X + MOB_W + 6, MOB_Y + MOB_D, MOB_Z + MOB_H + 10],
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

export const DESK_FACE = sideMatrix([DESK_X + 4, DESK_Y + DESK_D + 0.15], DESK_Z + DESK_H - 4, P, 'left');
export const DESK_FACE_W = DESK_W - 8;
export const DESK_FACE_H = DESK_H - 8;

export const TAB_FACE = sideMatrix([TAB_X + 3.5, TAB_Y + TAB_D + 0.15], TAB_Z + TAB_H - 3.5, P, 'left');
export const TAB_FACE_W = TAB_W - 7;
export const TAB_FACE_H = TAB_H - 7;

export const MOB_FACE = sideMatrix([MOB_X + 3, MOB_Y + MOB_D + 0.15], MOB_Z + MOB_H - 3, P, 'left');
export const MOB_FACE_W = MOB_W - 6;
export const MOB_FACE_H = MOB_H - 6;
