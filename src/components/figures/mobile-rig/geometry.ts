import { haloOf, slabOf, type Plan } from '../../iso/iso-kit';
import {
  CHIP_D,
  CHIP_H,
  CHIP_W,
  CHIP_X,
  CHIP_Y,
  CHIP_Z,
  P,
  PHONE_D,
  PHONE_H,
  PHONE_W,
  PHONE_X,
  PHONE_Y,
  PHONE_Z,
  TOAST_D,
  TOAST_H,
  TOAST_W,
  TOAST_X,
  TOAST_Y,
  TOAST_Z,
  at,
} from './view';

const solid = (plan: Plan, z: number, h: number, steps = 6, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);

const PHONE_BODY: Plan = { x: PHONE_X, y: PHONE_Y, w: PHONE_W, d: PHONE_D, r: 4.5 };
const POWER_BTN: Plan = { x: PHONE_X + PHONE_W, y: PHONE_Y + 3.5, w: 2.2, d: 4, r: 0.6 };
const VOL_BTN: Plan = { x: PHONE_X - 2.2, y: PHONE_Y + 3.5, w: 2.2, d: 4, r: 0.6 };

export const PHONE_SHELL_ART = {
  floorHalo: haloOf({ x: PHONE_X - 8, y: PHONE_Y - 12, w: PHONE_W + 20, d: 40, r: 10 }, 0, 2, P),
  powerBtn: solid(POWER_BTN, PHONE_Z + 114, 18, 3, 0.2),
  volBtnUp: solid(VOL_BTN, PHONE_Z + 124, 14, 3, 0.2),
  volBtnDown: solid(VOL_BTN, PHONE_Z + 104, 14, 3, 0.2),
  body: solid(PHONE_BODY, PHONE_Z, PHONE_H, 6, 1.0),
};

export const FLOATING_CARDS_ART = {
  toastBody: solid({ x: TOAST_X, y: TOAST_Y, w: TOAST_W, d: TOAST_D, r: 2.2 }, TOAST_Z, TOAST_H, 5, 0.6),
  chipBody: solid({ x: CHIP_X, y: CHIP_Y, w: CHIP_W, d: CHIP_D, r: 2.2 }, CHIP_Z, CHIP_H, 5, 0.6),
  linkToastFrom: at([PHONE_X + PHONE_W, PHONE_Y + PHONE_D / 2, TOAST_Z + TOAST_H / 2]),
  linkToastTo: at([TOAST_X, TOAST_Y + TOAST_D / 2, TOAST_Z + TOAST_H / 2]),
  linkChipFrom: at([PHONE_X + PHONE_W, PHONE_Y + PHONE_D / 2, CHIP_Z + CHIP_H / 2]),
  linkChipTo: at([CHIP_X, CHIP_Y + CHIP_D / 2, CHIP_Z + CHIP_H / 2]),
};
