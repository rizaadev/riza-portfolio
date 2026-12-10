import { clamp, spring, type Spring } from '../../iso/physics';

export interface MobileRigState {
  spread: Spring; // 0 (assembled) .. 1 (fully exploded 3-layer stack)
  syncDial: Spring; // 0 (offline) .. 1 (online sync active)
}

export interface MobileRigSnapshot {
  spread: number;
  online: boolean;
  midLift: number; // world z lift for WAL/SQLite PCB
  topLift: number; // world z lift for 60fps Display
  dialAngle: number;
  queuedOps: number;
  frameBudgetMs: number;
}

export function createMobileRigState(initialSpread = 0.72, online = true): MobileRigState {
  return {
    spread: { at: clamp(initialSpread, 0, 1), rate: 0 },
    syncDial: { at: online ? 0.84 : 0.16, rate: 0 },
  };
}

export function stepMobileRig(
  state: MobileRigState,
  targetSpread: number,
  online: boolean,
  dt: number,
  calm: boolean,
): boolean {
  const sDone = spring(state.spread, clamp(targetSpread, 0, 1), dt, 165, 20, calm);
  const dDone = spring(state.syncDial, online ? 0.84 : 0.16, dt, 150, 18, calm);
  return sDone && dDone;
}

export function snapshotMobileRig(state: MobileRigState, online: boolean): MobileRigSnapshot {
  const spread = clamp(state.spread.at, 0, 1);
  return {
    spread,
    online,
    midLift: spread * 17,
    topLift: spread * 35,
    dialAngle: clamp(state.syncDial.at, 0, 1),
    queuedOps: online ? 0 : 4,
    frameBudgetMs: online ? 8.2 : 7.6,
  };
}

export function readoutMobileRig(snap: MobileRigSnapshot, isId: boolean): string {
  const pct = Math.round(snap.spread * 100);
  const net = snap.online
    ? isId
      ? 'SYNC ONLINE'
      : 'CLOUD SYNCED'
    : isId
      ? `OFFLINE · ${snap.queuedOps} WAL`
      : `OFFLINE · ${snap.queuedOps} WAL`;
  return `3-LAYER ${pct}% · ${snap.frameBudgetMs.toFixed(1)} ms · ${net}`;
}

export function spokenMobileRig(snap: MobileRigSnapshot, isId: boolean): string {
  return isId
    ? `${readoutMobileRig(snap, true)}. Pemisahan lapisan perangkat mobile ${Math.round(snap.spread * 100)} persen.`
    : `${readoutMobileRig(snap, false)}. Mobile layer separation at ${Math.round(snap.spread * 100)} percent.`;
}
