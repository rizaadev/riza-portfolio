import { pathOf, type Flat } from '../../iso/iso-kit';
import { EDGE_DIAL_RADIUS, EDGE_DIAL_TOP_Z } from './geometry';
import type { RigSnapshot } from './model';
import {
  ARCH_X,
  AZIMUTH,
  CLIENT_WAL_X,
  CORE_PLUNGER_X,
  DIAL_CENTER,
  DIAL_R,
  DIAL_TOP,
  ELEVATION,
  RAIL_Z,
  at,
  shift,
} from './view';

export interface RigFrame {
  shuttleTransform: string;
  gateTransform: string;
  clientCapTransform: string;
  coreCapTransform: string;
  clientCoil: string;
  coreCoil: string;
  dialNeedle: string;
  edgeDialPointer: string;
}

const RAD = Math.PI / 180;
const SIN_A = Math.sin(AZIMUTH * RAD);
const COS_E = Math.cos(ELEVATION * RAD);
const SIN_E = Math.sin(ELEVATION * RAD);

function springCoil(fromX: number, toX: number, y: number, z: number, radius: number, turns: number): string {
  const count = turns * 14;
  const pts: Flat[] = [at([fromX, y, z])];
  for (let i = 1; i < count; i++) {
    const share = i / count;
    const taper = Math.min(1, share * 6, (1 - share) * 6);
    const angle = share * turns * Math.PI * 2;
    const cy = Math.cos(angle);
    const cz = Math.sin(angle);
    const boost = cy * SIN_A * COS_E + cz * SIN_E >= -0.35 ? 1 : 0.96;
    pts.push(at([fromX + (toX - fromX) * share, y + radius * taper * cy * boost, z + radius * taper * cz * boost]));
  }
  pts.push(at([toX, y, z]));
  return pathOf(pts);
}

function dialNeedlePath(normalized: number): string {
  // Sweep from -130 deg (left) to +130 deg (right)
  const angle = (-130 + normalized * 260) * RAD;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const [cx, cy] = DIAL_CENTER;
  const pt = (along: number, across: number) =>
    at([cx + ux * along - uy * across, cy + uy * along + ux * across, DIAL_TOP + 0.12]);
  return pathOf([pt(DIAL_R - 3.6, 0), pt(0, 0.8), pt(-3.2, 0.36), pt(-3.2, -0.36), pt(0, -0.8)], true);
}

function edgeDialPointerPath(deg: number): string {
  const angle = (-45 + deg) * RAD;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const pt = (along: number, across: number) =>
    at([ARCH_X + ux * along - uy * across, uy * along + ux * across, EDGE_DIAL_TOP_Z + 0.1]);
  return pathOf([pt(EDGE_DIAL_RADIUS - 0.8, 0), pt(0, 0.55), pt(-1.6, 0), pt(0, -0.55)], true);
}

export function frameOf(snap: RigSnapshot): RigFrame {
  const clientOffset = -snap.clientCompress * 6;
  const coreOffset = snap.coreCompress * 6.5;
  const clientSpringEnd = -91 + clientOffset;
  const coreSpringStart = 87.2 + coreOffset;

  return {
    shuttleTransform: shift(snap.x, 0),
    gateTransform: shift(0, snap.gateLift),
    clientCapTransform: shift(clientOffset, 0),
    coreCapTransform: shift(coreOffset, 0),
    clientCoil: springCoil(CLIENT_WAL_X, clientSpringEnd, 0, RAIL_Z + 5.5, 3.2, 5),
    coreCoil: springCoil(coreSpringStart, CORE_PLUNGER_X + 5, 0, RAIL_Z + 5.5, 3.2, 5),
    dialNeedle: dialNeedlePath(snap.dialAngle),
    edgeDialPointer: edgeDialPointerPath(snap.edgeDialDeg),
  };
}
