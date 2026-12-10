import { pathOf } from '../../iso/iso-kit';
import { TOWER_TOP_Z } from './geometry';
import type { MobileRigSnapshot } from './model';
import { TOWER_CENTER, TOWER_R, at, shiftZ } from './view';

export interface MobileRigFrame {
  midTransform: string;
  topTransform: string;
  syncNeedle: string;
}

const RAD = Math.PI / 180;

function syncNeedlePath(normalized: number): string {
  const angle = (-125 + normalized * 250) * RAD;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const [cx, cy] = TOWER_CENTER;
  const pt = (along: number, across: number) =>
    at([cx + ux * along - uy * across, cy + uy * along + ux * across, TOWER_TOP_Z + 0.14]);
  return pathOf([pt(TOWER_R - 4.2, 0), pt(0, 0.8), pt(-3.2, 0.35), pt(-3.2, -0.35), pt(0, -0.8)], true);
}

export function frameMobileRig(snap: MobileRigSnapshot): MobileRigFrame {
  return {
    midTransform: shiftZ(snap.midLift),
    topTransform: shiftZ(snap.topLift),
    syncNeedle: syncNeedlePath(snap.dialAngle),
  };
}
