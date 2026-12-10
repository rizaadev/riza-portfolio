import { clamp, spring, type Spring } from '../../iso/physics';

export type CodingPhaseId = 'edit' | 'verify' | 'bundle' | 'deploy';

export interface CodeLineSpec {
  indent: number;
  tokens: { text: string; color: string }[];
}

export interface CodingScenario {
  id: CodingPhaseId;
  file: string;
  langBadge: string;
  terminalCmd: string;
  terminalOut: string;
  previewTitle: string;
  previewBadge: string;
  previewStatus: string;
  lines: CodeLineSpec[];
}

export const CODING_SCENARIOS: Record<CodingPhaseId, CodingScenario> = {
  edit: {
    id: 'edit',
    file: 'tenant.go',
    langBadge: 'GO 1.24',
    terminalCmd: '$ go test ./internal/tenant/...',
    terminalOut: 'PASS  ok  tenant/isolation  14ms',
    previewTitle: 'GET /api/v1/tenants',
    previewBadge: '200 OK · 18ms',
    previewStatus: 'RLS Isolated',
    lines: [
      { indent: 0, tokens: [{ text: 'func ', color: '#c084fc' }, { text: 'ResolveTenant', color: '#38bdf8' }, { text: '(ctx Context) {', color: '#cbd5e1' }] },
      { indent: 1, tokens: [{ text: 'slug ', color: '#f8fafc' }, { text: ':= ', color: '#94a3b8' }, { text: 'HostSlug(ctx)', color: '#22d3ee' }] },
      { indent: 1, tokens: [{ text: 'tx ', color: '#f8fafc' }, { text: ':= ', color: '#94a3b8' }, { text: 'pgx.WithRLS(slug)', color: '#34d399' }] },
      { indent: 1, tokens: [{ text: 'return ', color: '#c084fc' }, { text: 'tx.QueryActive()', color: '#fbbf24' }] },
      { indent: 0, tokens: [{ text: '}', color: '#cbd5e1' }] },
    ],
  },
  verify: {
    id: 'verify',
    file: 'App.tsx',
    langBadge: 'REACT 19',
    terminalCmd: '$ tsc -b && vitest run',
    terminalOut: '✓ 23 passed (23) · 0 type errors',
    previewTitle: 'Live UI Preview',
    previewBadge: 'HMR · 60fps',
    previewStatus: 'Type-Safe',
    lines: [
      { indent: 0, tokens: [{ text: 'export function ', color: '#c084fc' }, { text: 'Dashboard', color: '#38bdf8' }, { text: '() {', color: '#cbd5e1' }] },
      { indent: 1, tokens: [{ text: 'const ', color: '#c084fc' }, { text: 'data = ', color: '#f8fafc' }, { text: 'useTenantQuery()', color: '#22d3ee' }] },
      { indent: 1, tokens: [{ text: 'return ', color: '#c084fc' }, { text: '<MetricsGrid ', color: '#34d399' }, { text: 'live={data}', color: '#fbbf24' }, { text: ' />', color: '#34d399' }] },
      { indent: 0, tokens: [{ text: '}', color: '#cbd5e1' }] },
    ],
  },
  bundle: {
    id: 'bundle',
    file: 'sync_bloc.dart',
    langBadge: 'FLUTTER',
    terminalCmd: '$ flutter test && flutter build',
    terminalOut: '✓ AOT release · 60fps raster OK',
    previewTitle: 'Mobile Preview',
    previewBadge: 'iOS · Android',
    previewStatus: 'Offline WAL',
    lines: [
      { indent: 0, tokens: [{ text: 'class ', color: '#c084fc' }, { text: 'SyncBloc ', color: '#38bdf8' }, { text: 'extends Bloc {', color: '#cbd5e1' }] },
      { indent: 1, tokens: [{ text: 'Future ', color: '#22d3ee' }, { text: 'enqueue(Mutation m) {', color: '#f8fafc' }] },
      { indent: 2, tokens: [{ text: 'await ', color: '#c084fc' }, { text: 'walDb.write(m);', color: '#34d399' }] },
      { indent: 2, tokens: [{ text: 'emit(', color: '#fbbf24' }, { text: 'SyncState.synced()', color: '#38bdf8' }, { text: ');', color: '#fbbf24' }] },
      { indent: 1, tokens: [{ text: '}', color: '#cbd5e1' }] },
    ],
  },
  deploy: {
    id: 'deploy',
    file: 'worker.ts',
    langBadge: 'EDGE',
    terminalCmd: '$ vite build && cf deploy',
    terminalOut: '✓ Live · 76 kB gzip · 18ms SIN',
    previewTitle: 'rija.dev Edge',
    previewBadge: 'HTTP 200',
    previewStatus: 'Deployed',
    lines: [
      { indent: 0, tokens: [{ text: 'export default ', color: '#c084fc' }, { text: '{', color: '#cbd5e1' }] },
      { indent: 1, tokens: [{ text: 'async ', color: '#c084fc' }, { text: 'fetch(req, env) {', color: '#38bdf8' }] },
      { indent: 2, tokens: [{ text: 'const ', color: '#c084fc' }, { text: 'res = ', color: '#f8fafc' }, { text: 'env.ASSETS.fetch(req)', color: '#22d3ee' }] },
      { indent: 2, tokens: [{ text: 'return ', color: '#c084fc' }, { text: 'injectDynamicOG(res)', color: '#34d399' }] },
      { indent: 1, tokens: [{ text: '}', color: '#cbd5e1' }] },
    ],
  },
};

export const PHASE_ORDER: readonly CodingPhaseId[] = ['edit', 'verify', 'bundle', 'deploy'];

export const PHASE_X: Record<CodingPhaseId, number> = {
  edit: -66,
  verify: -18,
  bundle: 30,
  deploy: 70,
};

export interface BenchState {
  typingProgress: Spring; // 0..1 reveal across current scenario lines
  keyPulse: Spring; // 0..1 mechanical key depression pulse
  previewPop: Spring; // 0..1 live preview pop-in when compile finishes
}

export interface BenchSnapshot {
  phase: CodingPhaseId;
  progress: number;
  visibleLines: number;
  keyDepress: number;
  previewReady: boolean;
  previewLift: number;
  bundleKb: number;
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

export function createBenchState(_initial: CodingPhaseId = 'verify'): BenchState {
  return {
    typingProgress: { at: 0.92, rate: 0 },
    keyPulse: { at: 0, rate: 0 },
    previewPop: { at: 1, rate: 0 },
  };
}

export function stepBench(
  state: BenchState,
  targetProgress: number,
  dt: number,
  calm: boolean,
): boolean {
  const target = clamp(targetProgress, 0, 1);
  const tDone = spring(state.typingProgress, target, dt, 34, 11, calm);
  const typingActive = Math.abs(target - state.typingProgress.at) > 0.04;
  const kTarget = typingActive ? 1 : 0;
  const kDone = spring(state.keyPulse, kTarget, dt, 240, 20, calm);
  const pTarget = state.typingProgress.at > 0.72 ? 1 : 0.15;
  const pDone = spring(state.previewPop, pTarget, dt, 160, 18, calm);
  return tDone && kDone && pDone;
}

export function snapshotBench(state: BenchState, phase: CodingPhaseId = 'verify'): BenchSnapshot {
  const progress = clamp(state.typingProgress.at, 0, 1);
  const scenario = CODING_SCENARIOS[phase];
  const visibleLines = Math.max(1, Math.min(scenario.lines.length, Math.ceil(progress * scenario.lines.length)));
  const previewReady = progress > 0.72;
  const bundleKb = phase === 'deploy' ? 76 : phase === 'bundle' ? 142 : phase === 'verify' ? 210 : 340;
  return {
    phase,
    progress,
    visibleLines,
    keyDepress: clamp(state.keyPulse.at, 0, 1) * 1.8,
    previewReady,
    previewLift: clamp(state.previewPop.at, 0, 1) * 3.5,
    bundleKb,
    testsPassed: 23,
  };
}

export function readoutBench(snap: BenchSnapshot, isId: boolean): string {
  const sc = CODING_SCENARIOS[snap.phase];
  if (snap.phase === 'deploy') {
    return isId ? `${sc.file} · 76 kB GZIP · LIVE EDGE` : `${sc.file} · 76 kB GZIP · LIVE EDGE`;
  }
  return isId
    ? `${sc.file} · ${sc.langBadge} · ${snap.previewReady ? 'PREVIEW SIAP' : 'MENGETIK...'}`
    : `${sc.file} · ${sc.langBadge} · ${snap.previewReady ? 'HOT-RELOAD READY' : 'TYPING...'}`;
}

export function spokenBench(snap: BenchSnapshot, isId: boolean): string {
  return isId
    ? `Simulasi coding aktif: ${readoutBench(snap, true)}.`
    : `Live coding simulation: ${readoutBench(snap, false)}.`;
}
