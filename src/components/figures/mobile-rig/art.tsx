import { Solid, Wire } from '../../iso/react/draw';
import { FLOATING_CARDS_ART, PHONE_SHELL_ART } from './geometry';
import type { MobileTabId } from './model';
import {
  CHIP_FACE_H,
  CHIP_FACE_MATRIX,
  CHIP_FACE_W,
  PHONE_SCREEN_H,
  PHONE_SCREEN_MATRIX,
  PHONE_SCREEN_W,
  TOAST_FACE_H,
  TOAST_FACE_MATRIX,
  TOAST_FACE_W,
} from './view';

export const PHONE_BODY_LAYER = (
  <g key="phone-body">
    <path className="iso-halo" d={PHONE_SHELL_ART.floorHalo} />
    <Solid paths={PHONE_SHELL_ART.volBtnUp} tone="mid" crease="none" />
    <Solid paths={PHONE_SHELL_ART.volBtnDown} tone="mid" crease="none" />
    <Solid paths={PHONE_SHELL_ART.body} tone="hi" crease="lo" lit />
    <Solid paths={PHONE_SHELL_ART.powerBtn} tone="mid" crease="none" />
  </g>
);

export function PhoneScreenContent({ tab, online }: { tab: MobileTabId; online: boolean }) {
  const navItems: { id: MobileTabId; label: string }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'feed', label: 'FEED' },
    { id: 'sync', label: 'WAL' },
    { id: 'profile', label: 'USER' },
  ];

  return (
    <g transform={PHONE_SCREEN_MATRIX}>
      {/* OLED Glass Background */}
      <rect x={0} y={0} width={PHONE_SCREEN_W} height={PHONE_SCREEN_H} rx={6} fill="#060c18" stroke="#1e293b" strokeWidth={0.7} />

      {/* Top Status Bar & Dynamic Island */}
      <text x={8} y={10.5} fill="#e2e8f0" fontSize={4.8} fontFamily="monospace" fontWeight={700}>
        09:41
      </text>
      <rect x={PHONE_SCREEN_W / 2 - 12} y={5} width={24} height={6.5} rx={3.2} fill="#020617" stroke="#1e293b" strokeWidth={0.4} />
      <circle cx={PHONE_SCREEN_W / 2 + 6} cy={8.2} r={1.3} fill="#0e7490" />
      <circle cx={PHONE_SCREEN_W - 18} cy={8.5} r={1.8} fill={online ? '#34d399' : '#fb7185'} />
      <rect x={PHONE_SCREEN_W - 13} y={6.5} width={8} height={4.2} rx={1} fill="none" stroke="#94a3b8" strokeWidth={0.6} />
      <rect x={PHONE_SCREEN_W - 12} y={7.4} width={5.5} height={2.4} rx={0.4} fill="#34d399" />

      {/* App Header */}
      <text x={8} y={24} fill="#94a3b8" fontSize={3.9} fontFamily="monospace">
        FLUTTER · 60FPS
      </text>
      <text x={8} y={32} fill="#f8fafc" fontSize={6.5} fontFamily="sans-serif" fontWeight={700}>
        {tab === 'home'
          ? 'Rija Mobile'
          : tab === 'feed'
            ? 'Live Activity'
            : tab === 'sync'
              ? 'Offline Queue'
              : 'Engineer Profile'}
      </text>

      {/* Dynamic Screen Body per Tab */}
      {tab === 'home' && (
        <g>
          {/* Glowing Hero Balance / Status Card */}
          <rect x={7} y={38} width={PHONE_SCREEN_W - 14} height={42} rx={5} fill="#0c3547" stroke="#22d3ee" strokeWidth={0.65} />
          <text x={13} y={48} fill="#67e8f9" fontSize={4.2} fontFamily="monospace" fontWeight={700}>
            {online ? 'SYNCED · REALTIME' : 'OFFLINE WAL MODE'}
          </text>
          <text x={13} y={61} fill="#ffffff" fontSize={9.5} fontFamily="monospace" fontWeight={700}>
            99.96%
          </text>
          <text x={13} y={72} fill="#cbd5e1" fontSize={4.2} fontFamily="sans-serif">
            14+ Production Builds
          </text>
          <circle cx={PHONE_SCREEN_W - 18} cy={59} r={7.5} fill="#22d3ee" opacity={0.18} />
          <circle cx={PHONE_SCREEN_W - 18} cy={59} r={3.5} fill="#22d3ee" />

          {/* 2 Quick Action Tiles */}
          <rect x={7} y={85} width={33.5} height={28} rx={4} fill="#0f1b2e" stroke="#1e293b" strokeWidth={0.5} />
          <circle cx={15} cy={94} r={3.2} fill="#10b981" opacity={0.25} />
          <circle cx={15} cy={94} r={1.6} fill="#34d399" />
          <text x={11.5} y={107} fill="#e2e8f0" fontSize={4.3} fontFamily="monospace" fontWeight={700}>
            SCAN QR
          </text>

          <rect x={44.5} y={85} width={33.5} height={28} rx={4} fill="#0f1b2e" stroke="#1e293b" strokeWidth={0.5} />
          <circle cx={52.5} cy={94} r={3.2} fill="#22d3ee" opacity={0.25} />
          <circle cx={52.5} cy={94} r={1.6} fill="#22d3ee" />
          <text x={49} y={107} fill="#e2e8f0" fontSize={4.3} fontFamily="monospace" fontWeight={700}>
            UPLOAD
          </text>

          {/* Mini Sparkline Card + Touch Target */}
          <rect x={7} y={118} width={PHONE_SCREEN_W - 14} height={27} rx={4} fill="#0c1526" stroke="#1e293b" strokeWidth={0.5} />
          {[7, 12, 9, 15, 13, 18, 16].map((h, i) => (
            <rect
              key={i}
              x={13 + i * 9}
              y={141 - h}
              width={5.6}
              height={h}
              rx={1.2}
              fill={i >= 5 ? '#22d3ee' : '#1e3a5f'}
            />
          ))}
        </g>
      )}

      {tab === 'feed' && (
        <g>
          {[
            { title: 'MinIO Upload', sub: 'Presigned · 1.2MB', ok: true },
            { title: 'WA OTP Login', sub: 'Verified · 22ms', ok: true },
            { title: 'Local SQLite', sub: online ? 'Synced' : '4 Queued', ok: online },
          ].map((item, i) => (
            <g key={item.title}>
              <rect x={7} y={40 + i * 34} width={PHONE_SCREEN_W - 14} height={29} rx={4.5} fill="#0f1b2e" stroke="#1e293b" strokeWidth={0.55} />
              <circle cx={15} cy={54.5 + i * 34} r={3.5} fill={item.ok ? '#10b981' : '#f59e0b'} opacity={0.25} />
              <circle cx={15} cy={54.5 + i * 34} r={1.7} fill={item.ok ? '#34d399' : '#fbbf24'} />
              <text x={23} y={52 + i * 34} fill="#f8fafc" fontSize={5} fontFamily="sans-serif" fontWeight={700}>
                {item.title}
              </text>
              <text x={23} y={61 + i * 34} fill="#94a3b8" fontSize={4.1} fontFamily="monospace">
                {item.sub}
              </text>
            </g>
          ))}
        </g>
      )}

      {tab === 'sync' && (
        <g>
          <rect x={7} y={40} width={PHONE_SCREEN_W - 14} height={50} rx={5} fill="#0c1526" stroke={online ? '#10b981' : '#fb7185'} strokeWidth={0.7} />
          <text x={13} y={53} fill={online ? '#34d399' : '#fda4af'} fontSize={4.8} fontFamily="monospace" fontWeight={700}>
            {online ? '● CLOUD CONNECTED' : '● OFFLINE BUFFER'}
          </text>
          <text x={13} y={68} fill="#ffffff" fontSize={8.2} fontFamily="monospace" fontWeight={700}>
            {online ? '0 Pending' : '4 WAL Ops'}
          </text>
          <rect x={13} y={76} width={PHONE_SCREEN_W - 26} height={5} rx={2.5} fill="#1e293b" />
          <rect x={13} y={76} width={online ? PHONE_SCREEN_W - 26 : 36} height={5} rx={2.5} fill={online ? '#34d399' : '#fb7185'} />

          <rect x={7} y={96} width={PHONE_SCREEN_W - 14} height={46} rx={4.5} fill="#0f1b2e" stroke="#1e293b" strokeWidth={0.5} />
          <text x={13} y={109} fill="#94a3b8" fontSize={4.1} fontFamily="monospace">
            ENGINE: SQLITE WAL
          </text>
          <text x={13} y={120} fill="#e2e8f0" fontSize={4.4} fontFamily="monospace">
            RETRY: EXPONENTIAL
          </text>
          <text x={13} y={131} fill="#22d3ee" fontSize={4.4} fontFamily="monospace" fontWeight={700}>
            ZERO DATA LOSS ✓
          </text>
        </g>
      )}

      {tab === 'profile' && (
        <g>
          <circle cx={PHONE_SCREEN_W / 2} cy={62} r={16} fill="#0c3547" stroke="#22d3ee" strokeWidth={0.8} />
          <text x={PHONE_SCREEN_W / 2} y={66} textAnchor="middle" fill="#67e8f9" fontSize={9.5} fontFamily="monospace" fontWeight={700}>
            R/
          </text>
          <text x={PHONE_SCREEN_W / 2} y={90} textAnchor="middle" fill="#f8fafc" fontSize={6} fontFamily="sans-serif" fontWeight={700}>
            Rijal Umami
          </text>
          <text x={PHONE_SCREEN_W / 2} y={99} textAnchor="middle" fill="#94a3b8" fontSize={4.2} fontFamily="monospace">
            @rizaadev · Flutter/RN
          </text>
          <rect x={12} y={108} width={PHONE_SCREEN_W - 24} height={32} rx={4.5} fill="#0f1b2e" stroke="#1e293b" strokeWidth={0.5} />
          <text x={PHONE_SCREEN_W / 2} y={121} textAnchor="middle" fill="#34d399" fontSize={4.8} fontFamily="monospace" fontWeight={700}>
            BIOMETRIC READY
          </text>
          <text x={PHONE_SCREEN_W / 2} y={132} textAnchor="middle" fill="#cbd5e1" fontSize={4.2} fontFamily="monospace">
            iOS + Android AOT
          </text>
        </g>
      )}

      {/* Bottom Tab Navigation Bar */}
      <rect x={5} y={PHONE_SCREEN_H - 21} width={PHONE_SCREEN_W - 10} height={16} rx={4} fill="#0e1729" stroke="#1e293b" strokeWidth={0.5} />
      {navItems.map((item, idx) => {
        const isActive = item.id === tab;
        const cx = 14.5 + idx * 18.8;
        return (
          <g key={item.id}>
            {isActive && <rect x={cx - 7.5} y={PHONE_SCREEN_H - 18.5} width={15} height={11} rx={2.5} fill="#0c3547" />}
            <text
              x={cx}
              y={PHONE_SCREEN_H - 11.5}
              textAnchor="middle"
              fill={isActive ? '#22d3ee' : '#64748b'}
              fontSize={3.6}
              fontFamily="monospace"
              fontWeight={700}
            >
              {item.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export function FloatingMobileWidgets({ online }: { online: boolean }) {
  return (
    <g key="mobile-floating">
      <Wire
        from={FLOATING_CARDS_ART.linkToastFrom}
        to={FLOATING_CARDS_ART.linkToastTo}
        tone={online ? 'lit' : 'faint'}
        dashed={!online}
        flow={online}
        size={1.15}
      />
      <Solid paths={FLOATING_CARDS_ART.toastBody} tone="mid" crease="faint" />
      <g transform={TOAST_FACE_MATRIX}>
        <rect x={0} y={0} width={TOAST_FACE_W} height={TOAST_FACE_H} rx={2.5} fill="#0b1526" stroke={online ? '#22d3ee' : '#fb7185'} strokeWidth={0.65} />
        <circle cx={9} cy={12} r={2.8} fill={online ? '#34d399' : '#fb7185'} />
        <text x={15} y={14} fill="#f8fafc" fontSize={5.2} fontFamily="monospace" fontWeight={700}>
          {online ? 'CLOUD SYNC' : 'WAL BUFFER'}
        </text>
        <text x={7} y={24.5} fill="#94a3b8" fontSize={4.2} fontFamily="monospace">
          {online ? 'Firebase + Go API' : '4 ops queued locally'}
        </text>
        <text x={7} y={33} fill={online ? '#22d3ee' : '#fda4af'} fontSize={4.4} fontFamily="monospace" fontWeight={700}>
          {online ? '8.2 ms · ZERO DROP' : 'AUTO-SYNC ON RECONNECT'}
        </text>
      </g>

      <Wire
        from={FLOATING_CARDS_ART.linkChipFrom}
        to={FLOATING_CARDS_ART.linkChipTo}
        tone="mid"
        size={1.05}
      />
      <Solid paths={FLOATING_CARDS_ART.chipBody} tone="lo" crease="faint" />
      <g transform={CHIP_FACE_MATRIX}>
        <rect x={0} y={0} width={CHIP_FACE_W} height={CHIP_FACE_H} rx={2.5} fill="#0b1526" stroke="#334155" strokeWidth={0.55} />
        <text x={7} y={11.5} fill="#94a3b8" fontSize={3.9} fontFamily="monospace">
          RASTER BUDGET
        </text>
        <text x={7} y={22.5} fill="#34d399" fontSize={7.8} fontFamily="monospace" fontWeight={700}>
          60 FPS
        </text>
        <text x={7} y={30} fill="#cbd5e1" fontSize={3.9} fontFamily="monospace">
          Thumb-Zone Ergonomic
        </text>
      </g>
    </g>
  );
}
