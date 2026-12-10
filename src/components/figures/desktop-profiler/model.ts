import { clamp, spring, type Spring } from '../../iso/physics';

export type DesktopLoadId = 'idle' | 'scroll' | 'stress';

export const LOAD_LEVELS: Record<DesktopLoadId, number> = {
  idle: 0.18,
  scroll: 0.52,
  stress: 0.86,
};

export interface DesktopState {
  load: Spring; // 0..1 workload intensity
  needle: Spring;
}

export interface DesktopSnapshot {
  load: number;
  mode: DesktopLoadId;
  frameMs: number; // 3.4 .. 14.6 ms (always safely under 16.6ms 60fps ceiling)
  headroomMs: number;
  jsLift: number; // vertical travel of JS bar
  gpuLift: number; // vertical travel of GPU bar
  knobDeg: number;
  dialAngle: number;
}

export function loadModeFromValue(load: number): DesktopLoadId {
  if (load < 0.35) return 'idle';
  if (load < 0.7) return 'scroll';
  return 'stress';
}

export function createDesktopState(initial: DesktopLoadId = 'scroll'): DesktopState {
  const v = LOAD_LEVELS[initial];
  return {
    load: { at: v, rate: 0 },
    needle: { at: clamp(0.14 + v * 0.72, 0.1, 0.9), rate: 0 },
  };
}

export function stepDesktop(
  state: DesktopState,
  targetLoad: number,
  dt: number,
  calm: boolean,
): boolean {
  const target = clamp(targetLoad, 0.08, 0.94);
  const lDone = spring(state.load, target, dt, 175, 21, calm);
  const nDone = spring(state.needle, clamp(0.14 + state.load.at * 0.72, 0.1, 0.92), dt, 145, 17, calm);
  return lDone && nDone;
}

export function snapshotDesktop(state: DesktopState): DesktopSnapshot {
  const load = clamp(state.load.at, 0.05, 0.98);
  const mode = loadModeFromValue(load);
  const frameMs = Math.round((2.6 + load * 12.8) * 10) / 10;
  const headroomMs = Math.max(1.2, Math.round((16.6 - frameMs) * 10) / 10);
  return {
    load,
    mode,
    frameMs,
    headroomMs,
    jsLift: load * 15,
    gpuLift: (0.2 + load * 0.8) * 11,
    knobDeg: load * 210,
    dialAngle: clamp(state.needle.at, 0, 1),
  };
}

export function readoutDesktop(snap: DesktopSnapshot, isId: boolean): string {
  const tag =
    snap.mode === 'idle'
      ? 'IDLE'
      : snap.mode === 'scroll'
        ? 'SCROLL'
        : isId
          ? 'BEBAN PUNCAK'
          : 'PEAK LOAD';
  return `${tag} · ${snap.frameMs.toFixed(1)} ms / 16.6 ms · 60FPS`;
}

export function spokenDesktop(snap: DesktopSnapshot, isId: boolean): string {
  return isId
    ? `${readoutDesktop(snap, true)}. Sisa anggaran frame ${snap.headroomMs.toFixed(1)} milidetik.`
    : `${readoutDesktop(snap, false)}. Frame headroom ${snap.headroomMs.toFixed(1)} milliseconds.`;
}
