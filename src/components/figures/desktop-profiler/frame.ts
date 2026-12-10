import { insetPlan, pathOf, planOutline, slabOf, type SolidPaths } from '../../iso/iso-kit';
import { BAR_GPU, BAR_JS } from './geometry';
import type { DesktopSnapshot } from './model';
import { DIAL_CENTER, DIAL_R, DIAL_TOP, KNOB_CENTER, KNOB_TOP_Z, P, at } from './view';

export interface DesktopFrame {
  jsSolid: SolidPaths;
  jsInset: string;
  jsDotCx: number;
  jsDotCy: number;
  gpuSolid: SolidPaths;
  knobPointer: string;
  dialNeedle: string;
}

const RAD = Math.PI / 180;
const tenth = (v: number) => Math.round(v * 10) / 10;

function dialNeedlePath(normalized: number): string {
  const angle = (-130 + normalized * 260) * RAD;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const [cx, cy] = DIAL_CENTER;
  const pt = (along: number, across: number) =>
    at([cx + ux * along - uy * across, cy + uy * along + ux * across, DIAL_TOP + 0.14]);
  return pathOf([pt(DIAL_R - 3.8, 0), pt(0, 0.85), pt(-3.4, 0.36), pt(-3.4, -0.36), pt(0, -0.85)], true);
}

function knobPointerPath(deg: number): string {
  const angle = (-110 + deg) * RAD;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const [cx, cy] = KNOB_CENTER;
  const pt = (along: number, across: number) =>
    at([cx + ux * along - uy * across, cy + uy * along + ux * across, KNOB_TOP_Z + 0.12]);
  return pathOf([pt(6.6, 0), pt(0, 0.65), pt(-2, 0), pt(0, -0.65)], true);
}

export function frameDesktop(snap: DesktopSnapshot): DesktopFrame {
  const jsH = 6.5 + snap.jsLift;
  const gpuH = 5.5 + snap.gpuLift;
  const jsTop = 12.4 + jsH;
  const dot = at([BAR_JS.x + 8, BAR_JS.y + 8, jsTop]);

  return {
    jsSolid: slabOf(BAR_JS, 12.4, jsH, P, 5, 0.6),
    jsInset: planOutline(insetPlan(BAR_JS, 2.6), jsTop, P, 4),
    jsDotCx: tenth(dot[0]),
    jsDotCy: tenth(dot[1]),
    gpuSolid: slabOf(BAR_GPU, 12.4, gpuH, P, 5, 0.6),
    knobPointer: knobPointerPath(snap.knobDeg),
    dialNeedle: dialNeedlePath(snap.dialAngle),
  };
}
