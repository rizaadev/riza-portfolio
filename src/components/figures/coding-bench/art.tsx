import { Line, Solid, Wire } from '../../iso/react/draw';
import { DESK_ART, MONITORS_ART, PERIPHERALS_ART } from './geometry';
import { CODING_SCENARIOS, type CodingPhaseId } from './model';
import {
  IDE_SCREEN_H,
  IDE_SCREEN_MATRIX,
  IDE_SCREEN_W,
  PREVIEW_SCREEN_H,
  PREVIEW_SCREEN_MATRIX,
  PREVIEW_SCREEN_W,
} from './view';

export const CODING_DESK_LAYER = (
  <g key="coding-desk">
    <path className="iso-halo" d={DESK_ART.halo} />
    <Solid paths={DESK_ART.slab} tone="mid" crease="faint" />
    <Solid paths={DESK_ART.mat} tone="lo" crease="none" flat />
    <Line d={DESK_ART.matEdge} tone="faint" />
  </g>
);

export const CODING_MONITORS_SHELL_LAYER = (
  <g key="coding-monitors-shell">
    <Solid paths={MONITORS_ART.ideFoot} tone="lo" crease="faint" />
    <Solid paths={MONITORS_ART.ideNeck} tone="mid" crease="faint" />
    <Solid paths={MONITORS_ART.prevFoot} tone="lo" crease="faint" />
    <Solid paths={MONITORS_ART.prevNeck} tone="mid" crease="faint" />
    <Wire from={MONITORS_ART.syncFrom} to={MONITORS_ART.syncTo} tone="lit" flow size={1.2} />
    <Solid paths={MONITORS_ART.ideBody} tone="mid" crease="faint" />
    <Solid paths={MONITORS_ART.prevBody} tone="mid" crease="faint" />
  </g>
);

export const CODING_PERIPHERALS_STATIC_LAYER = (
  <g key="coding-peripherals">
    <Solid paths={PERIPHERALS_ART.kbCase} tone="mid" crease="faint" />
    {PERIPHERALS_ART.staticKeys.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="lo" crease="faint" />
    ))}
    <Solid paths={PERIPHERALS_ART.mouse} tone="mid" crease="faint" />
    <Solid paths={PERIPHERALS_ART.mouseWheel} tone="hi" crease="none" />
    <Solid paths={PERIPHERALS_ART.coaster} tone="lo" crease="faint" />
    <Solid paths={PERIPHERALS_ART.mug} tone="mid" crease="faint" />
    <Line d={PERIPHERALS_ART.mugCoffee} tone="lo" />
  </g>
);

export const CODING_ACTIVE_KEYS_LAYER = (
  <g key="coding-active-keys">
    {PERIPHERALS_ART.activeKeys.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="hi" crease="lo" lit />
    ))}
  </g>
);

interface LiveScreensProps {
  phase: CodingPhaseId;
  visibleLines: number;
  previewReady: boolean;
}

export function CodingLiveScreens({ phase, visibleLines, previewReady }: LiveScreensProps) {
  const sc = CODING_SCENARIOS[phase];
  const files = ['tenant.go', 'App.tsx', 'sync_bloc.dart', 'worker.ts'];

  return (
    <g key="coding-screens">
      {/* 1. Primary IDE Screen projected onto front monitor glass */}
      <g transform={IDE_SCREEN_MATRIX}>
        <rect x={0} y={0} width={IDE_SCREEN_W} height={IDE_SCREEN_H} rx={2.5} fill="#060c18" stroke="#1e293b" strokeWidth={0.7} />

        {/* IDE Titlebar + Traffic lights */}
        <rect x={0} y={0} width={IDE_SCREEN_W} height={11} rx={2.5} fill="#0e1729" />
        <circle cx={6.5} cy={5.5} r={1.8} fill="#fb7185" />
        <circle cx={12.5} cy={5.5} r={1.8} fill="#fbbf24" />
        <circle cx={18.5} cy={5.5} r={1.8} fill="#34d399" />
        <rect x={28} y={2} width={54} height={7} rx={1.5} fill="#17253d" />
        <text x={33} y={7.2} fill="#22d3ee" fontSize={4.6} fontFamily="monospace" fontWeight={700}>
          {sc.file}
        </text>
        <rect x={IDE_SCREEN_W - 36} y={2.2} width={31} height={6.6} rx={1.5} fill="#083344" stroke="#22d3ee" strokeWidth={0.35} />
        <text x={IDE_SCREEN_W - 20.5} y={7} textAnchor="middle" fill="#67e8f9" fontSize={4.1} fontFamily="monospace" fontWeight={700}>
          {sc.langBadge}
        </text>

        {/* Left File Explorer */}
        <rect x={0} y={11} width={35} height={IDE_SCREEN_H - 11} fill="#0a1222" />
        <rect x={34.5} y={11} width={0.6} height={IDE_SCREEN_H - 11} fill="#1e293b" />
        <text x={4} y={19} fill="#64748b" fontSize={3.6} fontFamily="monospace" fontWeight={700}>
          EXPLORER
        </text>
        {files.map((fname, idx) => {
          const isCur = fname === sc.file;
          return (
            <g key={fname}>
              {isCur && <rect x={1.5} y={22 + idx * 10} width={31.5} height={8.5} rx={1.2} fill="#0c3547" />}
              <text
                x={4.5}
                y={27.8 + idx * 10}
                fill={isCur ? '#67e8f9' : '#64748b'}
                fontSize={3.8}
                fontFamily="monospace"
                fontWeight={isCur ? 700 : 400}
              >
                {fname}
              </text>
            </g>
          );
        })}

        {/* Code Editor Area with real colored syntax lines */}
        {sc.lines.slice(0, visibleLines).map((line, idx) => {
          const y = 23 + idx * 9.8;
          let cursorX = 46 + line.indent * 7;
          return (
            <g key={idx}>
              <text x={39} y={y} fill="#475569" fontSize={4.2} fontFamily="monospace">
                {idx + 1}
              </text>
              {line.tokens.map((tok, tIdx) => {
                const startX = cursorX;
                cursorX += tok.text.length * 2.95;
                return (
                  <text key={tIdx} x={startX} y={y} fill={tok.color} fontSize={4.7} fontFamily="monospace" fontWeight={600}>
                    {tok.text}
                  </text>
                );
              })}
              {/* Glowing typing caret at the end of the active line */}
              {idx === visibleLines - 1 && (
                <rect x={cursorX + 1} y={y - 4.2} width={2.2} height={5.6} rx={0.4} fill="#22d3ee" />
              )}
            </g>
          );
        })}

        {/* Integrated Terminal Pane at bottom of IDE */}
        <rect x={35} y={69} width={IDE_SCREEN_W - 35} height={IDE_SCREEN_H - 69} fill="#040812" />
        <rect x={35} y={69} width={IDE_SCREEN_W - 35} height={0.7} fill="#1e293b" />
        <text x={40} y={76} fill="#64748b" fontSize={3.6} fontFamily="monospace" fontWeight={700}>
          TERMINAL
        </text>
        <text x={40} y={83.5} fill="#cbd5e1" fontSize={4.3} fontFamily="monospace">
          {sc.terminalCmd}
        </text>
        <text x={40} y={91} fill={previewReady ? '#34d399' : '#fbbf24'} fontSize={4.4} fontFamily="monospace" fontWeight={700}>
          {previewReady ? sc.terminalOut : '⟳ compiling & running checks...'}
        </text>
      </g>

      {/* 2. Companion Live Preview Monitor projected onto right monitor glass */}
      <g transform={PREVIEW_SCREEN_MATRIX}>
        <rect x={0} y={0} width={PREVIEW_SCREEN_W} height={PREVIEW_SCREEN_H} rx={2.5} fill="#070f1d" stroke={previewReady ? '#22d3ee' : '#1e293b'} strokeWidth={0.85} />

        {/* Preview Browser Top Bar */}
        <rect x={0} y={0} width={PREVIEW_SCREEN_W} height={11} rx={2.5} fill="#0e1729" />
        <circle cx={6} cy={5.5} r={1.6} fill="#22d3ee" />
        <text x={11} y={7.2} fill="#e2e8f0" fontSize={4.5} fontFamily="monospace" fontWeight={700}>
          {sc.previewTitle}
        </text>

        {/* Live Status Banner */}
        <rect x={6} y={16} width={PREVIEW_SCREEN_W - 12} height={14} rx={2.5} fill="#0c3547" stroke="#22d3ee" strokeWidth={0.45} />
        <text x={11} y={24.5} fill="#67e8f9" fontSize={4.8} fontFamily="monospace" fontWeight={700}>
          {sc.previewBadge}
        </text>
        <circle cx={PREVIEW_SCREEN_W - 13} cy={23} r={2.3} fill={previewReady ? '#34d399' : '#fbbf24'} />

        {/* Live Rendered Component Mockup inside Preview Monitor */}
        {phase === 'bundle' ? (
          /* Mobile App Widget Preview when coding Flutter */
          <g>
            <rect x={26} y={35} width={54} height={54} rx={6} fill="#0f1b2e" stroke="#334155" strokeWidth={0.7} />
            <rect x={44} y={38} width={18} height={2.5} rx={1.2} fill="#334155" />
            <rect x={31} y={45} width={44} height={16} rx={2.5} fill="#083344" stroke="#22d3ee" strokeWidth={0.4} />
            <text x={53} y={55} textAnchor="middle" fill="#67e8f9" fontSize={4.4} fontFamily="monospace" fontWeight={700}>
              60FPS WAL
            </text>
            <rect x={31} y={65} width={20} height={12} rx={2} fill="#17253d" />
            <rect x={55} y={65} width={20} height={12} rx={2} fill="#17253d" />
            <rect x={31} y={81} width={44} height={4.5} rx={1.5} fill="#10b981" opacity={0.85} />
          </g>
        ) : (
          /* Web / API / Edge Live Dashboard Cards */
          <g>
            <rect x={6} y={35} width={44} height={22} rx={2.5} fill="#111d32" stroke="#1e293b" strokeWidth={0.5} />
            <text x={10} y={43} fill="#94a3b8" fontSize={3.7} fontFamily="monospace">
              STATUS
            </text>
            <text x={10} y={51.5} fill="#34d399" fontSize={5.2} fontFamily="monospace" fontWeight={700}>
              {sc.previewStatus}
            </text>

            <rect x={55} y={35} width={45} height={22} rx={2.5} fill="#111d32" stroke="#1e293b" strokeWidth={0.5} />
            <text x={59} y={43} fill="#94a3b8" fontSize={3.7} fontFamily="monospace">
              LATENCY
            </text>
            <text x={59} y={51.5} fill="#22d3ee" fontSize={5.2} fontFamily="monospace" fontWeight={700}>
              {phase === 'deploy' ? '18 ms' : '22 ms'}
            </text>

            {/* Mini Live Bar Chart inside Preview */}
            <rect x={6} y={62} width={PREVIEW_SCREEN_W - 12} height={28} rx={2.5} fill="#0c1526" stroke="#1e293b" strokeWidth={0.5} />
            {[10, 16, 12, 20, 17, 23, 19].map((h, i) => (
              <rect
                key={i}
                x={12 + i * 12.2}
                y={86 - (previewReady ? h : h * 0.45)}
                width={8}
                height={previewReady ? h : h * 0.45}
                rx={1.2}
                fill={i === 5 ? '#22d3ee' : i === 6 ? '#34d399' : '#1e3a5f'}
              />
            ))}
          </g>
        )}
      </g>
    </g>
  );
}
