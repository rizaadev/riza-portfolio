import { haloOf, slabOf, type Plan } from '../../iso/iso-kit';
import { MON_D, MON_H, MON_W, MON_X, MON_Y, MON_Z, P } from './view';

const solid = (plan: Plan, z: number, h: number, steps = 5, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);

const STAND_BASE: Plan = { x: MON_X + MON_W / 2 - 28, y: MON_Y - 6, w: 56, d: 28, r: 3.5 };
const STAND_NECK: Plan = { x: MON_X + MON_W / 2 - 8, y: MON_Y - 2, w: 16, d: 7, r: 1.5 };
const MONITOR_BODY: Plan = { x: MON_X, y: MON_Y, w: MON_W, d: MON_D, r: 3 };

// Slim Wireless Keyboard + Wireless Mouse resting in front of monitor
const KB_PLAN: Plan = { x: -72, y: 14, w: 114, d: 34, r: 3.2 };
const MOUSE_PLAN: Plan = { x: 56, y: 20, w: 20, d: 28, r: 8 };

const KB_KEYS: Plan[] = [];
for (let r = 0; r < 3; r++) {
  const cols = r === 2 ? 5 : 7;
  for (let c = 0; c < cols; c++) {
    const isSpace = r === 2 && c === 2;
    KB_KEYS.push({
      x: KB_PLAN.x + 5.5 + (r === 2 && c > 2 ? c * 15 + 24 : c * 15),
      y: KB_PLAN.y + 4.5 + r * 9.2,
      w: isSpace ? 36 : 12.6,
      d: 7.2,
      r: 1.1,
    });
  }
}

export const DESKTOP_RIG_ART = {
  halo: haloOf({ x: MON_X - 8, y: MON_Y - 6, w: MON_W + 18, d: 88, r: 10 }, 0, 2, P),
  standBase: solid(STAND_BASE, 0, 3, 5, 0.5),
  standNeck: solid(STAND_NECK, 3, MON_Z + 12, 4, 0.5),
  monitorBody: solid(MONITOR_BODY, MON_Z, MON_H, 6, 0.9),
  kbBody: solid(KB_PLAN, 0, 3.6, 5, 0.4),
  kbKeys: KB_KEYS.map((p) => solid(p, 3.6, 1.5, 3, 0.2)),
  mouse: solid(MOUSE_PLAN, 0, 4.8, 6, 1.1),
  mouseWheel: solid({ x: MOUSE_PLAN.x + 8.5, y: MOUSE_PLAN.y + 5, w: 3, d: 6.5, r: 1 }, 4.8, 1.1, 3),
};
