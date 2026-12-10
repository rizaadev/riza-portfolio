import { clamp, spring, type Spring } from '../../iso/physics';

export type DesktopLoadId = 'idle' | 'scroll' | 'stress';

export const DESKTOP_MODES: readonly DesktopLoadId[] = ['idle', 'scroll', 'stress'];

export const LOAD_LEVELS: Record<DesktopLoadId, number> = {
  idle: 0.18,
  scroll: 0.52,
  stress: 0.86,
};

export interface DesktopState {
  load: Spring;
  cursorX: Spring;
  cursorY: Spring;
}

export interface DesktopSnapshot {
  load: number;
  mode: DesktopLoadId;
  frameMs: number;
  headroomMs: number;
  cursorX: number;
  cursorY: number;
}

export function loadModeFromValue(load: number): DesktopLoadId {
  if (load < 0.35) return 'idle';
  if (load < 0.7) return 'scroll';
  return 'stress';
}

function targetCursor(mode: DesktopLoadId): [number, number] {
  if (mode === 'idle') return [114, 48];
  if (mode === 'scroll') return [92, 62];
  return [138, 68];
}

export function createDesktopState(initial: DesktopLoadId = 'idle'): DesktopState {
  const [cx, cy] = targetCursor(initial);
  return {
    load: { at: LOAD_LEVELS[initial], rate: 0 },
    cursorX: { at: cx, rate: 0 },
    cursorY: { at: cy, rate: 0 },
  };
}

export function stepDesktop(
  state: DesktopState,
  targetLoad: number,
  dt: number,
  calm: boolean,
): boolean {
  const target = clamp(targetLoad, 0.08, 0.94);
  const mode = loadModeFromValue(target);
  const [tx, ty] = targetCursor(mode);
  const lDone = spring(state.load, target, dt, 165, 20, calm);
  const xDone = spring(state.cursorX, tx, dt, 140, 18, calm);
  const yDone = spring(state.cursorY, ty, dt, 140, 18, calm);
  return lDone && xDone && yDone;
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
    cursorX: state.cursorX.at,
    cursorY: state.cursorY.at,
  };
}

export function readoutDesktop(snap: DesktopSnapshot, isId: boolean): string {
  const viewName =
    snap.mode === 'idle'
      ? 'DASHBOARD'
      : snap.mode === 'scroll'
        ? isId
          ? 'ANALITIK'
          : 'ANALYTICS'
        : 'DEVTOOLS';
  return `DESKTOP ${viewName} · ${snap.frameMs.toFixed(1)} ms · 60FPS`;
}

export function spokenDesktop(snap: DesktopSnapshot, isId: boolean): string {
  return isId
    ? `Simulasi desktop aktif: ${readoutDesktop(snap, true)}.`
    : `Desktop simulation active: ${readoutDesktop(snap, false)}.`;
}
