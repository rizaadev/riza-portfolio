export interface Spring {
  at: number;
  rate: number;
}

function spring(state: Spring, target: number, dt: number, stiffness: number, damping: number, calm = false) {
  const drag = calm ? 2 * Math.sqrt(stiffness) : damping;
  const steps = Math.max(Math.ceil(dt * 240), 1);
  const slice = dt / steps;
  for (let step = 0; step < steps; step++) {
    state.rate += (target - state.at) * stiffness * slice - state.rate * drag * slice;
    state.at += state.rate * slice;
  }
  if (Math.abs(target - state.at) < 5e-4 && Math.abs(state.rate) < 5e-4) {
    state.at = target;
    state.rate = 0;
  }
  return state.at === target && state.rate === 0;
}

export type TierId = 'client' | 'edge' | 'core';

export const TIER_POSITIONS: Record<TierId, number> = {
  client: -68,
  edge: 0,
  core: 66,
};

export const TRACK_MIN = -74;
export const TRACK_MAX = 72;

export interface RigState {
  shuttle: Spring;
  gateLift: Spring;
  needle: Spring;
}

export interface RigSnapshot {
  x: number;
  tier: TierId;
  gateLift: number; // 0..16 world units vertical shutter opening at Edge Arch
  clientCompress: number; // 0..1 WAL spring compression at Tier 01
  coreCompress: number; // 0..1 Core plunger compression at Tier 03
  dialAngle: number; // 0..1 normalized sweep of the analog dial gauge
  latencyMs: number; // true modeled latency reading (ms)
  syncPct: number; // true modeled sync integrity (%)
  edgeDialDeg: number; // rotation angle of the Edge rotary cache dial
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function tierFromX(x: number): TierId {
  if (x < -34) return 'client';
  if (x > 33) return 'core';
  return 'edge';
}

export function createRigState(initialTier: TierId = 'edge'): RigState {
  const x = TIER_POSITIONS[initialTier];
  return {
    shuttle: { at: x, rate: 0 },
    gateLift: { at: desiredGateLift(x), rate: 0 },
    needle: { at: desiredNeedle(x), rate: 0 },
  };
}

export function desiredGateLift(x: number): number {
  // Smooth Gaussian-like bell curve peaking at 15 units when shuttle passes x = 0 (Edge Arch)
  const dist = Math.abs(x - TIER_POSITIONS.edge);
  if (dist >= 38) return 0;
  const u = 1 - dist / 38;
  return 15 * u * u * (3 - 2 * u);
}

export function desiredNeedle(x: number): number {
  // Normalized 0..1 dial sweep representing real-time P95 latency profile across tiers
  // Client local cold-start (~142ms) -> Edge PoP (~22ms) -> Core pgx sync (~18ms)
  const t = clamp((x - TIER_POSITIONS.client) / (TIER_POSITIONS.core - TIER_POSITIONS.client), 0, 1);
  // Peaks slightly during Edge validation, settles tightly at Core
  return clamp(0.18 + t * 0.68 + Math.sin(t * Math.PI) * 0.12, 0.1, 0.94);
}

export function stepRig(state: RigState, targetX: number, dt: number, calm: boolean): boolean {
  const clampedTarget = clamp(targetX, TRACK_MIN, TRACK_MAX);
  const sDone = spring(state.shuttle, clampedTarget, dt, 195, 22, calm);
  const gDone = spring(state.gateLift, desiredGateLift(state.shuttle.at), dt, 240, 24, calm);
  const nDone = spring(state.needle, desiredNeedle(state.shuttle.at), dt, 140, 16, calm);
  return sDone && gDone && nDone;
}

export function snapshotOf(state: RigState): RigSnapshot {
  const x = state.shuttle.at;
  const tier = tierFromX(x);

  // Client WAL buffer engages when shuttle docks near x = -68
  const clientCompress = clamp((TIER_POSITIONS.client + 16 - x) / 22, 0, 1);

  // Core plunger engages when shuttle docks near x = +66
  const coreCompress = clamp((x - (TIER_POSITIONS.core - 16)) / 22, 0, 1);

  // True modeled latency from position
  const norm = clamp((x - TIER_POSITIONS.client) / (TIER_POSITIONS.core - TIER_POSITIONS.client), 0, 1);
  const latencyMs =
    norm < 0.5
      ? 142 - (norm / 0.5) * 120 // 142ms client cold -> 22ms edge P95
      : 22 - ((norm - 0.5) / 0.5) * 4; // 22ms edge -> 18ms core pgx

  const syncPct = 99.84 + norm * 0.12;
  const edgeDialDeg = (state.gateLift.at / 15) * 120;

  return {
    x,
    tier,
    gateLift: clamp(state.gateLift.at, 0, 16),
    clientCompress,
    coreCompress,
    dialAngle: clamp(state.needle.at, 0, 1),
    latencyMs: Math.round(latencyMs * 10) / 10,
    syncPct: Math.round(syncPct * 100) / 100,
    edgeDialDeg,
  };
}

export function readoutOf(snap: RigSnapshot, isId: boolean): string {
  const tierTag =
    snap.tier === 'client'
      ? isId
        ? 'T01 KLIEN'
        : 'T01 CLIENT'
      : snap.tier === 'edge'
        ? 'T02 EDGE'
        : isId
          ? 'T03 INTI'
          : 'T03 CORE';
  const gateState =
    snap.gateLift > 4
      ? isId
        ? 'ZOD TERBUKA'
        : 'ZOD VERIFIED'
      : snap.coreCompress > 0.3
        ? `${snap.syncPct.toFixed(2)}% SYNC`
        : isId
          ? 'WAL SIAP'
          : 'WAL READY';
  return `${tierTag} · ${snap.latencyMs.toFixed(1)} ms · ${gateState}`;
}

export function spokenOf(snap: RigSnapshot, isId: boolean): string {
  if (isId) {
    return `${readoutOf(snap, true)}. Posisi paket ${Math.round(snap.x)} unit pada rel.`;
  }
  return `${readoutOf(snap, false)}. Shuttle at ${Math.round(snap.x)} units along guideway.`;
}
