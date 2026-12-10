import { clamp, spring, type Spring } from '../../iso/physics';

export type CodingPhaseId = 'edit' | 'verify' | 'bundle' | 'deploy';

export const PHASE_X: Record<CodingPhaseId, number> = {
  edit: -66,
  verify: -18,
  bundle: 30,
  deploy: 70,
};

export const BENCH_MIN = -72;
export const BENCH_MAX = 74;

export interface BenchState {
  packetX: Spring;
  gateLift: Spring;
  keyPress: Spring;
  needle: Spring;
}

export interface BenchSnapshot {
  x: number;
  phase: CodingPhaseId;
  gateLift: number; // 0..14 world units
  keyDepress: number; // 0..2.2 world units
  bundleSpinDeg: number;
  dialAngle: number; // 0..1
  bundleKb: number; // modeled gzip size (412 -> 76 kB)
  testsPassed: number;
}

export function phaseFromX(x: number): CodingPhaseId {
  if (x < -42) return 'edit';
  if (x < 6) return 'verify';
  if (x < 50) return 'bundle';
  return 'deploy';
}

export function desiredBenchGate(x: number): number {
  const dist = Math.abs(x - PHASE_X.verify);
  if (dist >= 34) return 0;
  const u = 1 - dist / 34;
  return 14 * u * u * (3 - 2 * u);
}

export function desiredKeyDepress(x: number): number {
  const dist = Math.abs(x - PHASE_X.edit);
  if (dist >= 26) return 0;
  const u = 1 - dist / 26;
  return 2.1 * u * u;
}

export function desiredBenchNeedle(x: number): number {
  const norm = clamp((x - PHASE_X.edit) / (PHASE_X.deploy - PHASE_X.edit), 0, 1);
  return clamp(0.14 + norm * 0.74, 0.1, 0.92);
}

export function createBenchState(initial: CodingPhaseId = 'verify'): BenchState {
  const x = PHASE_X[initial];
  return {
    packetX: { at: x, rate: 0 },
    gateLift: { at: desiredBenchGate(x), rate: 0 },
    keyPress: { at: desiredKeyDepress(x), rate: 0 },
    needle: { at: desiredBenchNeedle(x), rate: 0 },
  };
}

export function stepBench(
  state: BenchState,
  targetX: number,
  dt: number,
  calm: boolean,
): boolean {
  const target = clamp(targetX, BENCH_MIN, BENCH_MAX);
  const pDone = spring(state.packetX, target, dt, 185, 22, calm);
  const gDone = spring(state.gateLift, desiredBenchGate(state.packetX.at), dt, 230, 24, calm);
  const kDone = spring(state.keyPress, desiredKeyDepress(state.packetX.at), dt, 280, 24, calm);
  const nDone = spring(state.needle, desiredBenchNeedle(state.packetX.at), dt, 145, 17, calm);
  return pDone && gDone && kDone && nDone;
}

export function snapshotBench(state: BenchState): BenchSnapshot {
  const x = state.packetX.at;
  const phase = phaseFromX(x);
  const norm = clamp((x - PHASE_X.edit) / (PHASE_X.deploy - PHASE_X.edit), 0, 1);
  const bundleKb = Math.round(412 - norm * 336); // 412 kB raw -> 76 kB gzipped
  const testsPassed = norm < 0.2 ? 0 : Math.min(17, Math.round(((norm - 0.15) / 0.35) * 17));
  return {
    x,
    phase,
    gateLift: clamp(state.gateLift.at, 0, 15),
    keyDepress: clamp(state.keyPress.at, 0, 2.4),
    bundleSpinDeg: norm * 220,
    dialAngle: clamp(state.needle.at, 0, 1),
    bundleKb,
    testsPassed,
  };
}

export function readoutBench(snap: BenchSnapshot, isId: boolean): string {
  switch (snap.phase) {
    case 'edit':
      return isId ? '01 KODE · TS + GO STRICT' : '01 CODE · TS + GO STRICT';
    case 'verify':
      return isId
        ? `02 UJI · ${Math.max(1, snap.testsPassed)}/17 VITEST LULUS`
        : `02 TEST · ${Math.max(1, snap.testsPassed)}/17 VITEST PASS`;
    case 'bundle':
      return isId
        ? `03 BUNDLE · ${snap.bundleKb} kB TREE-SHAKEN`
        : `03 BUNDLE · ${snap.bundleKb} kB TREE-SHAKEN`;
    case 'deploy':
      return isId ? '04 EDGE · 76 kB GZIP LIVE' : '04 EDGE · 76 kB GZIP LIVE';
  }
}

export function spokenBench(snap: BenchSnapshot, isId: boolean): string {
  return isId
    ? `${readoutBench(snap, true)}. Posisi token ${Math.round(snap.x)} pada jalur kompilasi.`
    : `${readoutBench(snap, false)}. Token at ${Math.round(snap.x)} along compiler bench.`;
}
