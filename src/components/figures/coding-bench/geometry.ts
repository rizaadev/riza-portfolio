import {
  cylinder,
  haloOf,
  insetPlan,
  planOutline,
  ring,
  slabOf,
  type Plan,
} from '../../iso/iso-kit';
import {
  DESK,
  DESK_H,
  IDE_D,
  IDE_H,
  IDE_W,
  IDE_X,
  IDE_Y,
  IDE_Z,
  P,
  PREVIEW_D,
  PREVIEW_H,
  PREVIEW_W,
  PREVIEW_X,
  PREVIEW_Y,
  PREVIEW_Z,
  at,
} from './view';

const solid = (plan: Plan, z: number, h: number, steps = 5, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 28) => cylinder(cx, cy, r, z, h, P, steps);

// 1. Minimal Developer Desk Surface & Felt Desk Mat
const DESK_MAT: Plan = { x: -146, y: -14, w: 288, d: 64, r: 5 };

export const DESK_ART = {
  halo: haloOf(DESK, -DESK_H - 3, DESK_H, P),
  slab: solid(DESK, -DESK_H, DESK_H, 6, 1.2),
  mat: solid(DESK_MAT, 0, 0.7, 5),
  matEdge: planOutline(insetPlan(DESK_MAT, 1.8), 0.7, P),
};

// 2. Primary IDE Monitor + Slim Stand
const IDE_FOOT: Plan = { x: IDE_X + IDE_W / 2 - 22, y: IDE_Y - 4, w: 44, d: 24, r: 3 };
const IDE_NECK: Plan = { x: IDE_X + IDE_W / 2 - 6, y: IDE_Y - 1, w: 12, d: 7, r: 1.5 };
const IDE_BODY: Plan = { x: IDE_X, y: IDE_Y, w: IDE_W, d: IDE_D, r: 2.5 };

// 3. Companion Live Preview Monitor + Stand
const PREV_FOOT: Plan = { x: PREVIEW_X + PREVIEW_W / 2 - 18, y: PREVIEW_Y - 4, w: 36, d: 22, r: 3 };
const PREV_NECK: Plan = { x: PREVIEW_X + PREVIEW_W / 2 - 5, y: PREVIEW_Y - 1, w: 10, d: 7, r: 1.5 };
const PREV_BODY: Plan = { x: PREVIEW_X, y: PREVIEW_Y, w: PREVIEW_W, d: PREVIEW_D, r: 2.5 };

export const MONITORS_ART = {
  ideFoot: solid(IDE_FOOT, 0, 2.6, 5, 0.4),
  ideNeck: solid(IDE_NECK, 2.6, IDE_Z + 8, 4, 0.4),
  ideBody: solid(IDE_BODY, IDE_Z, IDE_H, 5, 0.8),
  prevFoot: solid(PREV_FOOT, 0, 2.6, 5, 0.4),
  prevNeck: solid(PREV_NECK, 2.6, PREVIEW_Z + 8, 4, 0.4),
  prevBody: solid(PREV_BODY, PREVIEW_Z, PREVIEW_H, 5, 0.8),
  // Data sync cable linking IDE Monitor -> Live Preview Monitor
  syncFrom: at([IDE_X + IDE_W, IDE_Y + 4, IDE_Z + 44]),
  syncTo: at([PREVIEW_X, PREVIEW_Y + 4, PREVIEW_Z + 44]),
};

// 4. Low-Profile Mechanical Keyboard, Ergonomic Mouse & Coffee Mug on Desk Mat
const KB_CASE: Plan = { x: -118, y: 2, w: 126, d: 40, r: 3.5 };
const MOUSE_BODY: Plan = { x: 24, y: 12, w: 20, d: 30, r: 8 };

const KEY_ROWS: { plan: Plan; active: boolean }[] = [];
for (let row = 0; row < 3; row++) {
  const cols = row === 2 ? 6 : 8;
  for (let col = 0; col < cols; col++) {
    const isSpace = row === 2 && col === 2;
    if (row === 2 && (col === 3 || col === 4)) continue;
    const w = isSpace ? 40 : 12.5;
    const xOffset = row === 2 && col === 5 ? 92 : col * 14.5;
    KEY_ROWS.push({
      plan: {
        x: KB_CASE.x + 6 + xOffset,
        y: KB_CASE.y + 5 + row * 10.8,
        w,
        d: 8.6,
        r: 1.2,
      },
      active: (row === 1 && (col === 2 || col === 5)) || isSpace,
    });
  }
}

export const PERIPHERALS_ART = {
  kbCase: solid(KB_CASE, 0.7, 4.2, 5, 0.5),
  staticKeys: KEY_ROWS.filter((k) => !k.active).map((k) => solid(k.plan, 4.9, 2.2, 3, 0.3)),
  activeKeys: KEY_ROWS.filter((k) => k.active).map((k) => solid(k.plan, 4.9, 2.2, 3, 0.3)),
  mouse: solid(MOUSE_BODY, 0.7, 5.2, 6, 1.2),
  mouseWheel: solid({ x: MOUSE_BODY.x + 8.5, y: MOUSE_BODY.y + 5, w: 3, d: 7, r: 1 }, 5.9, 1.2, 3),
  // Developer Coffee Mug on far right of desk
  coaster: cyl(112, 26, 15, 0.7, 1.2, 32),
  mug: cyl(112, 26, 11.5, 1.9, 18, 32),
  mugCoffee: ring(112, 26, 9.2, 19.9, P, 28),
};
