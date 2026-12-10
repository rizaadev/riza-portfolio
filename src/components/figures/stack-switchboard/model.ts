import { clamp, spring, type Spring } from '../../iso/physics';
import type { StackLayer } from '../../../types/portfolio';

export const LAYER_X: Record<StackLayer, number> = {
  frontend: -108,
  mobile: -36,
  backend: 36,
  devops: 108,
};

export const SWITCH_MIN = -114;
export const SWITCH_MAX = 114;

export interface SwitchboardState {
  carriageX: Spring;
  probeDepth: Spring;
}

export interface SwitchboardSnapshot {
  x: number;
  layer: StackLayer;
  probeLift: number; // 0..4 vertical lock engagement when centered on a bay
  progressPct: number;
}

export function layerFromX(x: number): StackLayer {
  if (x < -72) return 'frontend';
  if (x < 0) return 'mobile';
  if (x < 72) return 'backend';
  return 'devops';
}

export function desiredProbeLift(x: number): number {
  const nearest = LAYER_X[layerFromX(x)];
  const dist = Math.abs(x - nearest);
  if (dist >= 20) return 0;
  const u = 1 - dist / 20;
  return 3.6 * u * u;
}

export function createSwitchboardState(initial: StackLayer = 'frontend'): SwitchboardState {
  const x = LAYER_X[initial];
  return {
    carriageX: { at: x, rate: 0 },
    probeDepth: { at: desiredProbeLift(x), rate: 0 },
  };
}

export function stepSwitchboard(
  state: SwitchboardState,
  targetX: number,
  dt: number,
  calm: boolean,
): boolean {
  const target = clamp(targetX, SWITCH_MIN, SWITCH_MAX);
  const cDone = spring(state.carriageX, target, dt, 195, 22, calm);
  const pDone = spring(state.probeDepth, desiredProbeLift(state.carriageX.at), dt, 240, 24, calm);
  return cDone && pDone;
}

export function snapshotSwitchboard(state: SwitchboardState): SwitchboardSnapshot {
  const x = state.carriageX.at;
  const layer = layerFromX(x);
  const norm = clamp((x - LAYER_X.frontend) / (LAYER_X.devops - LAYER_X.frontend), 0, 1);
  return {
    x,
    layer,
    probeLift: clamp(state.probeDepth.at, 0, 4),
    progressPct: Math.round(norm * 100),
  };
}

export function readoutSwitchboard(
  snap: SwitchboardSnapshot,
  activeNodeName: string,
  isId: boolean,
): string {
  const prefix =
    snap.layer === 'frontend'
      ? 'L01 FRONTEND'
      : snap.layer === 'mobile'
        ? 'L02 MOBILE'
        : snap.layer === 'backend'
          ? 'L03 BACKEND'
          : isId
            ? 'L04 RILIS'
            : 'L04 DEVOPS';
  return `${prefix} · ${activeNodeName.toUpperCase()} · ${snap.progressPct}% BUS`;
}

export function spokenSwitchboard(
  snap: SwitchboardSnapshot,
  activeNodeName: string,
  isId: boolean,
): string {
  return isId
    ? `${readoutSwitchboard(snap, activeNodeName, true)}. Lengan selektor berada pada lapisan ${snap.layer}.`
    : `${readoutSwitchboard(snap, activeNodeName, false)}. Selector carriage locked onto ${snap.layer} bay.`;
}
