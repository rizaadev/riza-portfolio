import { haloOf, slabOf, type Plan } from '../../iso/iso-kit';
import {
  DESK_D,
  DESK_H,
  DESK_W,
  DESK_X,
  DESK_Y,
  DESK_Z,
  MOB_D,
  MOB_H,
  MOB_W,
  MOB_X,
  MOB_Y,
  MOB_Z,
  P,
  TAB_D,
  TAB_H,
  TAB_W,
  TAB_X,
  TAB_Y,
  TAB_Z,
  at,
} from './view';

const solid = (plan: Plan, z: number, h: number, steps = 5, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);

const DESK_FOOT: Plan = { x: DESK_X + DESK_W / 2 - 22, y: DESK_Y - 6, w: 44, d: 24, r: 3 };
const DESK_NECK: Plan = { x: DESK_X + DESK_W / 2 - 6, y: DESK_Y - 2, w: 12, d: 6.5, r: 1.4 };

export const MULTI_DEVICE_ART = {
  deskHalo: haloOf({ x: DESK_X - 4, y: DESK_Y - 8, w: DESK_W + 8, d: 34, r: 8 }, 0, 2, P),
  tabHalo: haloOf({ x: TAB_X - 4, y: TAB_Y - 6, w: TAB_W + 8, d: 24, r: 6 }, 0, 2, P),
  mobHalo: haloOf({ x: MOB_X - 4, y: MOB_Y - 6, w: MOB_W + 8, d: 22, r: 5 }, 0, 2, P),
  deskFoot: solid(DESK_FOOT, 0, 2.8, 5, 0.4),
  deskNeck: solid(DESK_NECK, 2.8, DESK_Z + 10, 4, 0.4),
  deskBody: solid({ x: DESK_X, y: DESK_Y, w: DESK_W, d: DESK_D, r: 2.5 }, DESK_Z, DESK_H, 6, 0.8),
  tabBody: solid({ x: TAB_X, y: TAB_Y, w: TAB_W, d: TAB_D, r: 3.2 }, TAB_Z, TAB_H, 6, 0.7),
  mobBody: solid({ x: MOB_X, y: MOB_Y, w: MOB_W, d: MOB_D, r: 3 }, MOB_Z, MOB_H, 6, 0.7),
  wireDeskToTabFrom: at([DESK_X + DESK_W, DESK_Y + 4, DESK_Z + 38]),
  wireDeskToTabTo: at([TAB_X, TAB_Y + 3, TAB_Z + 48]),
  wireTabToMobFrom: at([TAB_X + TAB_W, TAB_Y + 3, TAB_Z + 38]),
  wireTabToMobTo: at([MOB_X, MOB_Y + 3, MOB_Z + 44]),
};
