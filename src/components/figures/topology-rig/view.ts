import { boxCorners, fitProjection, iso, type Flat, type Plan, type Point3 } from '../../iso/iso-kit';

export const WIDTH = 640;
export const HEIGHT = 370;
export const AZIMUTH = 50;
export const ELEVATION = 30;

// Heavy machined optical bench base plate
export const BASE: Plan = { x: -152, y: -74, w: 312, d: 148, r: 9 };
export const BASE_H = 10;
export const FOOT_H = 5;

// Twin guideway rails running along x from Client (-104) to Core (+98)
export const RAIL_X0 = -102;
export const RAIL_X1 = 98;
export const RAIL_Y = 18; // rails sit at y = -18 and y = +18
export const RAIL_H = 5;
export const RAIL_D = 4.6;
export const RAIL_Z = 1.6;

// Payload Shuttle (the traveling lit subject)
export const SHUTTLE_W = 34;
export const SHUTTLE_D = 42;
export const SHUTTLE_Z = RAIL_Z + RAIL_H - 1;
export const SHUTTLE_DECK_H = 4.2;
export const CAPSULE_Z = SHUTTLE_Z + SHUTTLE_DECK_H;
export const CAPSULE_H = 11.5;

// Station 01: Client Device Cradle (Left)
export const CLIENT_X = -132;
export const CLIENT_WAL_X = -106; // WAL buffer plunger nose

// Station 02: Edge Gateway Arch (Center, straddling y = -36..+36)
export const ARCH_X = 0;
export const ARCH_W = 14;
export const ARCH_Y_BACK = -44;
export const ARCH_Y_FRONT = 32;
export const ARCH_PILLAR_D = 12;
export const ARCH_H = 56;
export const GATE_REST_Z = 22;

// Station 03: Core Sync Drum & Precision Dial Gauge (Right)
export const CORE_PLUNGER_X = 94;
export const DRUM_CENTER: Flat = [118, -32];
export const DRUM_R = 19;
export const DRUM_BASE_Z = 2;

export const DIAL_CENTER: Flat = [126, 20];
export const DIAL_R = 17;
export const DIAL_Z = 4;
export const DIAL_H = 8.5;
export const DIAL_TOP = DIAL_Z + DIAL_H;
export const DIAL_TICKS_COUNT = 20;

export const P = fitProjection(
  [
    ...boxCorners(BASE, -BASE_H - FOOT_H, 0),
    ...boxCorners(
      { x: ARCH_X - ARCH_W / 2 - 4, y: ARCH_Y_BACK - 4, w: ARCH_W + 8, d: ARCH_Y_FRONT + ARCH_PILLAR_D - ARCH_Y_BACK + 8, r: 0 },
      0,
      ARCH_H + 14,
    ),
    [CLIENT_X - 6, -34, 48],
    [DRUM_CENTER[0] + DRUM_R + 4, DRUM_CENTER[1] - DRUM_R, 44],
    [DIAL_CENTER[0] + DIAL_R + 8, DIAL_CENTER[1] + DIAL_R, DIAL_TOP + 4],
  ],
  WIDTH,
  HEIGHT,
  { pad: 24, azimuth: AZIMUTH, elevation: ELEVATION },
);

export const at = (point: Point3) => iso(point, P);

const ORIGIN = at([0, 0, 0]);
const sub = (a: Flat, b: Flat): Flat => [a[0] - b[0], a[1] - b[1]];
export const EX = sub(at([1, 0, 0]), ORIGIN);
export const EZ = sub(at([0, 0, 1]), ORIGIN);

const fine = (value: number) => Math.round(value * 100) / 100;

export const shift = (dx: number, dz = 0) =>
  `translate(${fine(EX[0] * dx + EZ[0] * dz)} ${fine(EX[1] * dx + EZ[1] * dz)})`;
