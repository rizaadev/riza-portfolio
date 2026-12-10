import { Solid } from '../../iso/react/draw';
import { DESKTOP_RIG_ART } from './geometry';
import type { DesktopLoadId } from './model';
import { DESK_SCREEN_H, DESK_SCREEN_MATRIX, DESK_SCREEN_W } from './view';

export const DESKTOP_HARDWARE_BACK_LAYER = (
  <g key="desk-hw-back">
    <path className="iso-halo" d={DESKTOP_RIG_ART.halo} />
    <Solid paths={DESKTOP_RIG_ART.standBase} tone="lo" crease="faint" />
    <Solid paths={DESKTOP_RIG_ART.standNeck} tone="mid" crease="faint" />
    <Solid paths={DESKTOP_RIG_ART.monitorBody} tone="hi" crease="lo" lit />
  </g>
);

export const DESKTOP_PERIPHERALS_LAYER = (
  <g key="desk-peripherals">
    <Solid paths={DESKTOP_RIG_ART.kbBody} tone="mid" crease="faint" />
    {DESKTOP_RIG_ART.kbKeys.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="lo" crease="none" />
    ))}
    <Solid paths={DESKTOP_RIG_ART.mouse} tone="mid" crease="faint" />
    <Solid paths={DESKTOP_RIG_ART.mouseWheel} tone="hi" crease="none" />
  </g>
);

export function DesktopScreenApp({
  mode,
  cursorRef,
  initialCursorTransform,
}: {
  mode: DesktopLoadId;
  cursorRef: (node: SVGGElement | null) => void;
  initialCursorTransform: string;
}) {
  const sidebarItems: { id: DesktopLoadId; label: string }[] = [
    { id: 'idle', label: 'Dashboard' },
    { id: 'scroll', label: 'Analytics' },
    { id: 'stress', label: 'DevTools' },
  ];

  return (
    <g transform={DESK_SCREEN_MATRIX}>
      {/* Desktop Display Glass */}
      <rect x={0} y={0} width={DESK_SCREEN_W} height={DESK_SCREEN_H} rx={2.8} fill="#060c18" stroke="#1e293b" strokeWidth={0.75} />

      {/* Browser Chrome */}
      <rect x={0} y={0} width={DESK_SCREEN_W} height={12} rx={2.8} fill="#0e1729" />
      <circle cx={6.5} cy={6} r={1.8} fill="#fb7185" />
      <circle cx={12.5} cy={6} r={1.8} fill="#fbbf24" />
      <circle cx={18.5} cy={6} r={1.8} fill="#34d399" />
      <rect x={28} y={2.4} width={104} height={7.2} rx={1.8} fill="#070f1d" stroke="#1e293b" strokeWidth={0.4} />
      <text x={33} y={7.4} fill="#94a3b8" fontSize={4.2} fontFamily="monospace">
        https://platform.spmb.rija.dev
      </text>
      <rect x={DESK_SCREEN_W - 42} y={2.4} width={36} height={7.2} rx={1.8} fill="#083344" stroke="#22d3ee" strokeWidth={0.4} />
      <text x={DESK_SCREEN_W - 24} y={7.4} textAnchor="middle" fill="#67e8f9" fontSize={4.1} fontFamily="monospace" fontWeight={700}>
        60FPS OK
      </text>

      {/* App Sidebar */}
      <rect x={0} y={12} width={40} height={DESK_SCREEN_H - 12} fill="#0a1222" />
      <rect x={39.6} y={12} width={0.6} height={DESK_SCREEN_H - 12} fill="#1e293b" />
      <text x={5} y={22} fill="#22d3ee" fontSize={4.8} fontFamily="monospace" fontWeight={700}>
        rija.dev
      </text>
      {sidebarItems.map((item, idx) => {
        const active = item.id === mode;
        return (
          <g key={item.id}>
            {active && <rect x={3} y={28 + idx * 12} width={33} height={9.5} rx={1.8} fill="#0c3547" stroke="#22d3ee" strokeWidth={0.35} />}
            <text
              x={6.5}
              y={34.2 + idx * 12}
              fill={active ? '#67e8f9' : '#64748b'}
              fontSize={4.2}
              fontFamily="monospace"
              fontWeight={active ? 700 : 400}
            >
              {item.label}
            </text>
          </g>
        );
      })}

      {/* Main Content Area by Mode */}
      {mode === 'idle' && (
        <g>
          {/* 3 KPI Stat Cards */}
          {[
            { k: 'TENANTS', v: '1,420', c: '#22d3ee' },
            { k: 'API P95', v: '18 ms', c: '#34d399' },
            { k: 'UPTIME', v: '99.96%', c: '#38bdf8' },
          ].map((stat, i) => (
            <g key={stat.k}>
              <rect x={46 + i * 44} y={18} width={40} height={24} rx={2.5} fill="#0f1b2e" stroke="#1e293b" strokeWidth={0.5} />
              <text x={50 + i * 44} y={26} fill="#94a3b8" fontSize={3.6} fontFamily="monospace">
                {stat.k}
              </text>
              <text x={50 + i * 44} y={36.5} fill={stat.c} fontSize={6.2} fontFamily="monospace" fontWeight={700}>
                {stat.v}
              </text>
            </g>
          ))}

          {/* Live Throughput Bar Chart */}
          <rect x={46} y={47} width={128} height={52} rx={2.8} fill="#0b1424" stroke="#1e293b" strokeWidth={0.5} />
          <text x={52} y={55.5} fill="#cbd5e1" fontSize={4.2} fontFamily="monospace" fontWeight={700}>
            LIVE EDGE REQUESTS / SEC
          </text>
          {[14, 22, 18, 28, 24, 34, 30, 36, 29, 32].map((h, i) => (
            <rect
              key={i}
              x={52 + i * 11.6}
              y={94 - h}
              width={7.6}
              height={h}
              rx={1.2}
              fill={i === 7 ? '#22d3ee' : i === 9 ? '#34d399' : '#1e3a5f'}
            />
          ))}
        </g>
      )}

      {mode === 'scroll' && (
        <g>
          <rect x={46} y={18} width={128} height={28} rx={2.5} fill="#0c3547" stroke="#22d3ee" strokeWidth={0.5} />
          <text x={52} y={28} fill="#67e8f9" fontSize={4.2} fontFamily="monospace" fontWeight={700}>
            CORE WEB VITALS · LIGHTHOUSE
          </text>
          <text x={52} y={39.5} fill="#ffffff" fontSize={8.2} fontFamily="monospace" fontWeight={700}>
            LCP 0.8s · CLS 0.00 · 99/100
          </text>

          {/* Regional Edge Latency Bars */}
          <rect x={46} y={51} width={128} height={48} rx={2.8} fill="#0b1424" stroke="#1e293b" strokeWidth={0.5} />
          {[
            { edge: 'SIN (Singapore)', ms: '18 ms', w: 96, col: '#34d399' },
            { edge: 'CGK (Jakarta)', ms: '22 ms', w: 84, col: '#22d3ee' },
            { edge: 'NRT (Tokyo)', ms: '39 ms', w: 66, col: '#38bdf8' },
          ].map((row, idx) => (
            <g key={row.edge}>
              <text x={52} y={62 + idx * 14} fill="#cbd5e1" fontSize={4.1} fontFamily="monospace">
                {row.edge}
              </text>
              <text x={168} y={62 + idx * 14} textAnchor="end" fill={row.col} fontSize={4.2} fontFamily="monospace" fontWeight={700}>
                {row.ms}
              </text>
              <rect x={52} y={64.5 + idx * 14} width={116} height={3.6} rx={1.5} fill="#1e293b" />
              <rect x={52} y={64.5 + idx * 14} width={row.w} height={3.6} rx={1.5} fill={row.col} />
            </g>
          ))}
        </g>
      )}

      {mode === 'stress' && (
        <g>
          {/* Split Live App + Chrome DevTools 60fps Flame Profiler */}
          <rect x={46} y={18} width={58} height={81} rx={2.5} fill="#0f1b2e" stroke="#1e293b" strokeWidth={0.5} />
          <text x={51} y={27} fill="#94a3b8" fontSize={3.9} fontFamily="monospace" fontWeight={700}>
            APP VIEWPORT
          </text>
          <rect x={51} y={32} width={48} height={18} rx={2} fill="#083344" stroke="#22d3ee" strokeWidth={0.4} />
          <rect x={51} y={54} width={22} height={18} rx={2} fill="#17253d" />
          <rect x={77} y={54} width={22} height={18} rx={2} fill="#17253d" />
          <rect x={51} y={77} width={48} height={16} rx={2} fill="#17253d" />

          <rect x={109} y={18} width={65} height={81} rx={2.5} fill="#050914" stroke="#22d3ee" strokeWidth={0.55} />
          <text x={114} y={27} fill="#22d3ee" fontSize={3.9} fontFamily="monospace" fontWeight={700}>
            DEVTOOLS · 16.6ms
          </text>
          {/* 16.6ms green budget ceiling bar */}
          <rect x={114} y={40} width={55} height={0.8} fill="#34d399" opacity={0.7} />
          {[14, 18, 16, 22, 19, 25, 21, 17].map((h, i) => (
            <rect
              key={i}
              x={115 + i * 6.7}
              y={74 - h}
              width={4.6}
              height={h}
              rx={0.9}
              fill={h > 23 ? '#fbbf24' : '#34d399'}
            />
          ))}
          <text x={114} y={84} fill="#34d399" fontSize={4.2} fontFamily="monospace" fontWeight={700}>
            GPU COMPOSITOR
          </text>
          <text x={114} y={92} fill="#94a3b8" fontSize={3.8} fontFamily="monospace">
            0 DROPPED FRAMES
          </text>
        </g>
      )}

      {/* Animated Desktop Pointer Cursor */}
      <g ref={cursorRef} transform={initialCursorTransform}>
        <polygon points="0,0 0,9.5 2.7,7.2 4.8,11 6.4,10.2 4.3,6.4 7.6,6.1" fill="#ffffff" stroke="#070b12" strokeWidth={0.7} />
      </g>
    </g>
  );
}
