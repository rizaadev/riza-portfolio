import { pathOf } from '../../iso/iso-kit';
import { DRUM_TOP_Z } from './geometry';
import type { BenchSnapshot } from './model';
import { DIAL_CENTER, DIAL_R, DIAL_TOP, DRUM_CENTER, at, shift } from './view';

export interface BenchFrame {
  packetTransform: string;
  gateTransform: string;
  keyTransform: string;
  drumPointer: string;
  dialNeedle: string;
}

const RAD = Math.PI / 180;

function dialNeedlePath(normalized: number): string {
  const angle = (-130 + normalized * 260) * RAD;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const [cx, cy] = DIAL_CENTER;
  const pt = (along: number, across: number) =>
    at([cx + ux * along - uy * across, cy + uy * along + ux * across, DIAL_TOP + 0.12]);
  return pathOf([pt(DIAL_R - 3.4, 0), pt(0, 0.78), pt(-3, 0.34), pt(-3, -0.34), pt(0, -0.78)], true);
}

function drumPointerPath(deg: number): string {
  const angle = (-90 + deg) * RAD;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const [cx, cy] = DRUM_CENTER;
  const pt = (along: number, across: number) =>
    at([cx + ux * along - uy * across, cy + uy * along + ux * across, DRUM_TOP_Z + 0.12]);
  return pathOf([pt(5.2, 0), pt(0, 0.6), pt(-1.6, 0), pt(0, -0.6)], true);
}

export function frameBench(snap: BenchSnapshot): BenchFrame {
  return {
    packetTransform: shift(snap.x, 0),
    gateTransform: shift(0, snap.gateLift),
    keyTransform: shift(0, -snap.keyDepress),
    drumPointer: drumPointerPath(snap.bundleSpinDeg),
    dialNeedle: dialNeedlePath(snap.dialAngle),
  };
}
