import { clamp, spring, type Spring } from '../../iso/physics';

export type CapabilityId = 'web' | 'mobile' | 'systems';

export const PILLAR_WIDTHS: Record<CapabilityId, number> = {
  mobile: 390,
  systems: 840,
  web: 1440,
};

export const WIDTH_MIN = 360;
export const WIDTH_MAX = 1480;

export interface CaliperState {
  widthPx: Spring;
  needle: Spring;
}

export interface CaliperSnapshot {
  widthPx: number;
  pillar: CapabilityId;
  norm: number; // 0..1 along caliper range
  jawX: number; // world x position of moving right jaw
  columns: 1 | 2 | 3;
  fps: number;
  dialAngle: number;
}

export function pillarFromWidth(widthPx: number): CapabilityId {
  if (widthPx < 620) return 'mobile';
  if (widthPx < 1140) return 'systems';
  return 'web';
}

export function createCaliperState(initial: CapabilityId = 'web'): CaliperState {
  const w = PILLAR_WIDTHS[initial];
  return {
    widthPx: { at: w, rate: 0 },
    needle: { at: desiredCaliperNeedle(w), rate: 0 },
  };
}

export function desiredCaliperNeedle(widthPx: number): number {
  const norm = clamp((widthPx - WIDTH_MIN) / (WIDTH_MAX - WIDTH_MIN), 0, 1);
  // Subtle ergonomic micro-deflection around locked 60Hz sweet spot
  return clamp(0.68 + Math.sin(norm * Math.PI) * 0.14 + norm * 0.08, 0.2, 0.92);
}

export function stepCaliper(
  state: CaliperState,
  targetWidth: number,
  dt: number,
  calm: boolean,
): boolean {
  const target = clamp(targetWidth, WIDTH_MIN, WIDTH_MAX);
  const wDone = spring(state.widthPx, target, dt, 185, 22, calm);
  const nDone = spring(state.needle, desiredCaliperNeedle(state.widthPx.at), dt, 150, 18, calm);
  return wDone && nDone;
}

export function snapshotCaliper(state: CaliperState): CaliperSnapshot {
  const widthPx = clamp(state.widthPx.at, WIDTH_MIN, WIDTH_MAX);
  const norm = clamp((widthPx - 390) / (1440 - 390), 0, 1);
  const pillar = pillarFromWidth(widthPx);
  // World jaw coordinate slides from x = -22 (Mobile 390px) to x = +82 (Desktop 1440px)
  const jawX = -22 + norm * 104;
  const columns: 1 | 2 | 3 = pillar === 'mobile' ? 1 : pillar === 'systems' ? 2 : 3;
  return {
    widthPx: Math.round(widthPx),
    pillar,
    norm,
    jawX,
    columns,
    fps: 60,
    dialAngle: clamp(state.needle.at, 0, 1),
  };
}

export function readoutCaliper(snap: CaliperSnapshot, isId: boolean): string {
  const mode =
    snap.pillar === 'mobile'
      ? 'MOBILE'
      : snap.pillar === 'systems'
        ? isId
          ? 'ADAPTIF'
          : 'ADAPTIVE'
        : 'DESKTOP';
  const grid =
    snap.columns === 1
      ? isId
        ? '1-KOL · ZONA JEMPOL'
        : '1-COL · THUMB ZONE'
      : snap.columns === 2
        ? isId
          ? '2-KOL · TOKEN GRID'
          : '2-COL · TOKEN GRID'
        : isId
          ? '3-KOL · 60FPS'
          : '3-COL · 60FPS';
  return `${mode} · ${snap.widthPx} px · ${grid}`;
}

export function spokenCaliper(snap: CaliperSnapshot, isId: boolean): string {
  if (isId) {
    return `${readoutCaliper(snap, true)}. Lebar viewport ${snap.widthPx} piksel.`;
  }
  return `${readoutCaliper(snap, false)}. Viewport width ${snap.widthPx} pixels.`;
}
