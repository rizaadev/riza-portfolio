import { clamp, spring, type Spring } from '../../iso/physics';

export type MobileTabId = 'home' | 'feed' | 'sync' | 'profile';

export const MOBILE_TABS: readonly MobileTabId[] = ['home', 'feed', 'sync', 'profile'];

export interface MobileRigState {
  floatPhase: Spring; // gentle floating lift for 3D notification card
  ripple: Spring; // 0..1 touch feedback pulse
  spread: Spring; // kept compatible for unit tests (0..1 hover/inspect depth)
}

export interface MobileRigSnapshot {
  tab: MobileTabId;
  online: boolean;
  cardLift: number;
  rippleScale: number;
  spread: number;
  topLift: number;
  queuedOps: number;
  frameBudgetMs: number;
}

export function createMobileRigState(initialSpread = 0.72, online = true): MobileRigState {
  return {
    floatPhase: { at: online ? 1 : 0.35, rate: 0 },
    ripple: { at: 0.4, rate: 0 },
    spread: { at: clamp(initialSpread, 0, 1), rate: 0 },
  };
}

export function stepMobileRig(
  state: MobileRigState,
  targetSpread: number,
  online: boolean,
  dt: number,
  calm: boolean,
): boolean {
  const sDone = spring(state.spread, clamp(targetSpread, 0, 1), dt, 155, 20, calm);
  const fDone = spring(state.floatPhase, online ? 1 : 0.25, dt, 130, 16, calm);
  const rDone = spring(state.ripple, 1, dt, 120, 14, calm);
  return sDone && fDone && rDone;
}

export function snapshotMobileRig(
  state: MobileRigState,
  online: boolean,
  tab: MobileTabId = 'home',
): MobileRigSnapshot {
  const spread = clamp(state.spread.at, 0, 1);
  return {
    tab,
    online,
    cardLift: clamp(state.floatPhase.at, 0, 1.2) * 8,
    rippleScale: clamp(state.ripple.at, 0.2, 1),
    spread,
    topLift: spread * 35,
    queuedOps: online ? 0 : 4,
    frameBudgetMs: online ? 8.2 : 7.6,
  };
}

export function readoutMobileRig(snap: MobileRigSnapshot, isId: boolean): string {
  const tabName =
    snap.tab === 'home'
      ? isId
        ? 'BERANDA'
        : 'HOME'
      : snap.tab === 'feed'
        ? isId
          ? 'AKTIVITAS'
          : 'ACTIVITY'
        : snap.tab === 'sync'
          ? 'WAL SYNC'
          : isId
            ? 'PROFIL'
            : 'PROFILE';
  const net = snap.online
    ? isId
      ? 'SYNC ONLINE'
      : 'CLOUD SYNCED'
    : `OFFLINE · ${snap.queuedOps} WAL`;
  return `MOBILE ${tabName} · 60FPS · ${net}`;
}

export function spokenMobileRig(snap: MobileRigSnapshot, isId: boolean): string {
  return isId
    ? `Simulasi aplikasi mobile aktif: ${readoutMobileRig(snap, true)}.`
    : `Live mobile app simulation: ${readoutMobileRig(snap, false)}.`;
}
