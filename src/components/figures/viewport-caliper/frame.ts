import { insetPlan, pathOf, planOutline, slabOf, type Plan, type SolidPaths } from '../../iso/iso-kit';
import type { CaliperSnapshot } from './model';
import {
  DIAL_CENTER,
  DIAL_R,
  DIAL_TOP,
  P,
  SCREEN_D,
  SCREEN_H,
  SCREEN_LEFT_X,
  SCREEN_Y,
  SCREEN_Z,
  at,
  shift,
} from './view';

export interface CaliperFrame {
  jawTransform: string;
  deviceBody: SolidPaths;
  screenInset: string;
  columnCards: string;
  dialNeedle: string;
}

const RAD = Math.PI / 180;

function dialNeedlePath(normalized: number): string {
  const angle = (-125 + normalized * 250) * RAD;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const [cx, cy] = DIAL_CENTER;
  const pt = (along: number, across: number) =>
    at([cx + ux * along - uy * across, cy + uy * along + ux * across, DIAL_TOP + 0.12]);
  return pathOf([pt(DIAL_R - 3.4, 0), pt(0, 0.75), pt(-3, 0.34), pt(-3, -0.34), pt(0, -0.75)], true);
}

export function frameCaliper(snap: CaliperSnapshot): CaliperFrame {
  const frameW = Math.max(46, snap.jawX - SCREEN_LEFT_X);
  const devicePlan: Plan = {
    x: SCREEN_LEFT_X + 0.8,
    y: SCREEN_Y,
    w: frameW - 1.6,
    d: SCREEN_D,
    r: snap.pillar === 'mobile' ? 6 : 3.2,
  };
  const topZ = SCREEN_Z + SCREEN_H;
  const inner = insetPlan(devicePlan, 3.6);

  // Build clean closed column module outlines on top of the elastic device screen
  const cols = snap.columns;
  const gap = 3.2;
  const padX = 4.2;
  const padY = 4.4;
  const usableW = Math.max(12, inner.w - padX * 2 - gap * (cols - 1));
  const colW = usableW / cols;
  const colD = Math.max(12, inner.d - padY * 2 - 7);

  const cardPaths: string[] = [];
  // Top header bar outline inside viewport
  cardPaths.push(
    planOutline(
      { x: inner.x + padX, y: inner.y + padY, w: inner.w - padX * 2, d: 5, r: 1 },
      topZ,
      P,
      4,
    ),
  );
  // Responsive column blocks
  for (let i = 0; i < cols; i++) {
    cardPaths.push(
      planOutline(
        {
          x: inner.x + padX + i * (colW + gap),
          y: inner.y + padY + 7.5,
          w: colW,
          d: colD,
          r: 1.4,
        },
        topZ,
        P,
        4,
      ),
    );
  }

  return {
    jawTransform: shift(snap.jawX, 0),
    deviceBody: slabOf(devicePlan, SCREEN_Z, SCREEN_H, P, 6, 0.9),
    screenInset: planOutline(inner, topZ, P, 6),
    columnCards: cardPaths.join(''),
    dialNeedle: dialNeedlePath(snap.dialAngle),
  };
}
