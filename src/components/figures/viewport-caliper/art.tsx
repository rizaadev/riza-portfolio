import { Solid, Wire } from '../../iso/react/draw';
import { MULTI_DEVICE_ART } from './geometry';
import type { CapabilityId } from './model';
import {
  DESK_FACE,
  DESK_FACE_H,
  DESK_FACE_W,
  MOB_FACE,
  MOB_FACE_H,
  MOB_FACE_W,
  TAB_FACE,
  TAB_FACE_H,
  TAB_FACE_W,
} from './view';

export function MultiDeviceScene({
  activePillar,
  deskRef,
  tabRef,
  mobRef,
}: {
  activePillar: CapabilityId;
  deskRef: (n: SVGGElement | null) => void;
  tabRef: (n: SVGGElement | null) => void;
  mobRef: (n: SVGGElement | null) => void;
}) {
  const isWeb = activePillar === 'web';
  const isSys = activePillar === 'systems';
  const isMob = activePillar === 'mobile';

  return (
    <g key="multi-device-scene">
      {/* Ground shadows */}
      <path className="iso-halo" d={MULTI_DEVICE_ART.deskHalo} />
      <path className="iso-halo" d={MULTI_DEVICE_ART.tabHalo} />
      <path className="iso-halo" d={MULTI_DEVICE_ART.mobHalo} />

      {/* 1. Desktop Workstation Monitor (Web Full-Stack) */}
      <g ref={deskRef}>
        <Solid paths={MULTI_DEVICE_ART.deskFoot} tone="lo" crease="faint" />
        <Solid paths={MULTI_DEVICE_ART.deskNeck} tone="mid" crease="faint" />
        <Solid paths={MULTI_DEVICE_ART.deskBody} tone={isWeb ? 'hi' : 'mid'} crease="faint" lit={isWeb} />
        <g transform={DESK_FACE}>
          <rect x={0} y={0} width={DESK_FACE_W} height={DESK_FACE_H} rx={2.5} fill="#0f172a" stroke={isWeb ? '#0e7490' : '#64748b'} strokeWidth={0.8} />
          <rect x={0} y={0} width={DESK_FACE_W} height={11} rx={2.5} fill="#1e293b" />
          <circle cx={6} cy={5.5} r={1.6} fill="#fb7185" />
          <circle cx={11.5} cy={5.5} r={1.6} fill="#fbbf24" />
          <circle cx={17} cy={5.5} r={1.6} fill="#34d399" />
          <text x={25} y={7.2} fill="#e2e8f0" fontSize={4.2} fontFamily="monospace" fontWeight={700}>
            DESKTOP · 1440px · 3-COL
          </text>
          {/* Sidebar + 3 synchronized columns */}
          <rect x={0} y={11} width={28} height={DESK_FACE_H - 11} fill="#131f33" />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={33 + i * 38.5}
              y={17}
              width={34.5}
              height={26}
              rx={2.2}
              fill={isWeb && i === 0 ? '#0e7490' : '#1e293b'}
            />
          ))}
          <rect x={33} y={48} width={112} height={35} rx={2.5} fill="#162236" />
          {[10, 16, 13, 22, 19, 26, 23].map((h, i) => (
            <rect key={i} x={40 + i * 14.2} y={78 - h} width={9.5} height={h} rx={1.2} fill={isWeb && i >= 5 ? '#22d3ee' : '#334155'} />
          ))}
        </g>
      </g>

      {/* Sync Wire: Desktop -> Tablet */}
      <Wire
        from={MULTI_DEVICE_ART.wireDeskToTabFrom}
        to={MULTI_DEVICE_ART.wireDeskToTabTo}
        tone="lit"
        flow
        size={1.2}
      />

      {/* 2. Adaptive Tablet (UI Systems & Design Tokens) */}
      <g ref={tabRef}>
        <Solid paths={MULTI_DEVICE_ART.tabBody} tone={isSys ? 'hi' : 'mid'} crease="faint" lit={isSys} />
        <g transform={TAB_FACE}>
          <rect x={0} y={0} width={TAB_FACE_W} height={TAB_FACE_H} rx={3} fill="#0f172a" stroke={isSys ? '#0e7490' : '#64748b'} strokeWidth={0.8} />
          <text x={6} y={9.5} fill="#67e8f9" fontSize={4.1} fontFamily="monospace" fontWeight={700}>
            TABLET · 840px
          </text>
          <rect x={6} y={14} width={TAB_FACE_W - 12} height={18} rx={2.2} fill={isSys ? '#0e7490' : '#1e293b'} />
          <text x={10} y={24.5} fill="#f8fafc" fontSize={4.5} fontFamily="monospace" fontWeight={700}>
            TOKEN GRID
          </text>
          {/* 2-column responsive layout */}
          <rect x={6} y={37} width={27.5} height={43} rx={2.2} fill="#1e293b" />
          <rect x={37.5} y={37} width={27.5} height={43} rx={2.2} fill="#162236" />
          <circle cx={51} cy={58} r={7} fill={isSys ? '#22d3ee' : '#334155'} opacity={0.35} />
          <circle cx={51} cy={58} r={3.2} fill={isSys ? '#22d3ee' : '#64748b'} />
        </g>
      </g>

      {/* Sync Wire: Tablet -> Mobile */}
      <Wire
        from={MULTI_DEVICE_ART.wireTabToMobFrom}
        to={MULTI_DEVICE_ART.wireTabToMobTo}
        tone="lit"
        flow
        size={1.2}
      />

      {/* 3. Standing Smartphone (Cross-Platform Mobile) */}
      <g ref={mobRef}>
        <Solid paths={MULTI_DEVICE_ART.mobBody} tone={isMob ? 'hi' : 'mid'} crease="faint" lit={isMob} />
        <g transform={MOB_FACE}>
          <rect x={0} y={0} width={MOB_FACE_W} height={MOB_FACE_H} rx={3.5} fill="#0f172a" stroke={isMob ? '#0e7490' : '#64748b'} strokeWidth={0.8} />
          <rect x={MOB_FACE_W / 2 - 7} y={3.5} width={14} height={3} rx={1.5} fill="#334155" />
          <rect x={4.5} y={11} width={MOB_FACE_W - 9} height={22} rx={2.5} fill={isMob ? '#0e7490' : '#1e293b'} />
          <text x={MOB_FACE_W / 2} y={24} textAnchor="middle" fill="#ffffff" fontSize={4.3} fontFamily="monospace" fontWeight={700}>
            390px
          </text>
          <rect x={4.5} y={37} width={MOB_FACE_W - 9} height={14} rx={2} fill="#1e293b" />
          <rect x={4.5} y={54} width={MOB_FACE_W - 9} height={12} rx={2} fill="#162236" />
          {/* Thumb-zone bottom bar */}
          <rect x={4.5} y={MOB_FACE_H - 9} width={MOB_FACE_W - 9} height={5} rx={1.5} fill={isMob ? '#22d3ee' : '#334155'} />
        </g>
      </g>
    </g>
  );
}
