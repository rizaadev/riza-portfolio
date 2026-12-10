import { Solid, Wire } from '../../iso/react/draw';
import type { StackLayer } from '../../../types/portfolio';
import { CLOUD_ARCH_ART } from './geometry';
import { EDGE_FACE, MOB_FACE, RACK_FACE, WEB_FACE } from './view';

interface CloudInfraSceneProps {
  activeLayer: StackLayer;
  refs: {
    frontend: (n: SVGGElement | null) => void;
    mobile: (n: SVGGElement | null) => void;
    backend: (n: SVGGElement | null) => void;
    devops: (n: SVGGElement | null) => void;
  };
}

export function CloudInfraScene({ activeLayer, refs }: CloudInfraSceneProps) {
  const isWeb = activeLayer === 'frontend';
  const isMob = activeLayer === 'mobile';
  const isApi = activeLayer === 'backend';
  const isOps = activeLayer === 'devops';

  return (
    <g key="cloud-infra-scene">
      {/* Ground floating shadows */}
      {CLOUD_ARCH_ART.halos.map((d, i) => (
        <path key={i} className="iso-halo" d={d} />
      ))}

      {/* Fiber-optic data links between islands */}
      {CLOUD_ARCH_ART.links.map((l, i) => (
        <Wire key={i} from={l.from} to={l.to} tone="lit" flow size={1.25} />
      ))}

      {/* Island 01: Frontend Web Browser & CDN */}
      <g ref={refs.frontend}>
        <Solid paths={CLOUD_ARCH_ART.platforms[0]} tone={isWeb ? 'hi' : 'lo'} crease="faint" lit={isWeb} />
        <Solid paths={CLOUD_ARCH_ART.webStand} tone="lo" crease="faint" />
        <Solid paths={CLOUD_ARCH_ART.webScreen} tone={isWeb ? 'hi' : 'mid'} crease="faint" lit={isWeb} />
        <g transform={WEB_FACE}>
          <rect x={0} y={0} width={56} height={59} rx={2.2} fill="#060c18" stroke={isWeb ? '#22d3ee' : '#334155'} strokeWidth={0.75} />
          <rect x={0} y={0} width={56} height={9} rx={2} fill="#0e1729" />
          <circle cx={5} cy={4.5} r={1.4} fill="#fb7185" />
          <circle cx={9.5} cy={4.5} r={1.4} fill="#fbbf24" />
          <circle cx={14} cy={4.5} r={1.4} fill="#34d399" />
          <text x={20} y={6} fill="#67e8f9" fontSize={3.8} fontFamily="monospace" fontWeight={700}>
            L01 WEB
          </text>
          <rect x={5} y={13} width={46} height={14} rx={2} fill={isWeb ? '#0c3547' : '#111d32'} />
          <text x={28} y={22} textAnchor="middle" fill="#f8fafc" fontSize={4.8} fontFamily="monospace" fontWeight={700}>
            REACT 19
          </text>
          <rect x={5} y={31} width={21} height={22} rx={2} fill="#111d32" />
          <rect x={30} y={31} width={21} height={22} rx={2} fill="#111d32" />
          <rect x={9} y={37} width={13} height={3} rx={1} fill="#22d3ee" opacity={0.8} />
          <rect x={34} y={37} width={13} height={3} rx={1} fill="#34d399" opacity={0.8} />
        </g>
      </g>

      {/* Island 02: Mobile Client Cluster (Flutter / RN) */}
      <g ref={refs.mobile}>
        <Solid paths={CLOUD_ARCH_ART.platforms[1]} tone={isMob ? 'hi' : 'lo'} crease="faint" lit={isMob} />
        <Solid paths={CLOUD_ARCH_ART.mobBackPhone} tone="lo" crease="faint" />
        <Solid paths={CLOUD_ARCH_ART.mobFrontPhone} tone={isMob ? 'hi' : 'mid'} crease="faint" lit={isMob} />
        <g transform={MOB_FACE}>
          <rect x={0} y={0} width={28} height={60} rx={3} fill="#060c18" stroke={isMob ? '#22d3ee' : '#334155'} strokeWidth={0.75} />
          <rect x={9} y={3} width={10} height={2.4} rx={1.2} fill="#334155" />
          <rect x={3.5} y={10} width={21} height={18} rx={2.2} fill={isMob ? '#0c3547' : '#111d32'} />
          <text x={14} y={20.5} textAnchor="middle" fill="#67e8f9" fontSize={4.1} fontFamily="monospace" fontWeight={700}>
            L02
          </text>
          <rect x={3.5} y={32} width={21} height={10} rx={1.8} fill="#111d32" />
          <rect x={3.5} y={45} width={21} height={10} rx={1.8} fill="#10b981" opacity={0.35} />
          <text x={14} y={51.5} textAnchor="middle" fill="#34d399" fontSize={3.8} fontFamily="monospace" fontWeight={700}>
            60FPS
          </text>
        </g>
      </g>

      {/* Island 03: 4U Go API Server Rack + 3-Tier PostgreSQL Database */}
      <g ref={refs.backend}>
        <Solid paths={CLOUD_ARCH_ART.platforms[2]} tone={isApi ? 'hi' : 'lo'} crease="faint" lit={isApi} />
        <Solid paths={CLOUD_ARCH_ART.dbTier1} tone="mid" crease="faint" />
        <Solid paths={CLOUD_ARCH_ART.dbTier2} tone="mid" crease="faint" />
        <Solid paths={CLOUD_ARCH_ART.dbTier3} tone={isApi ? 'hi' : 'mid'} crease="faint" lit={isApi} />
        <Solid paths={CLOUD_ARCH_ART.rackBody} tone={isApi ? 'hi' : 'mid'} crease="faint" lit={isApi} />
        <g transform={RACK_FACE}>
          <rect x={0} y={0} width={40} height={74} rx={2} fill="#050a14" stroke={isApi ? '#22d3ee' : '#334155'} strokeWidth={0.75} />
          <text x={20} y={9} textAnchor="middle" fill="#67e8f9" fontSize={4.2} fontFamily="monospace" fontWeight={700}>
            L03 GO API
          </text>
          {/* 4 Server Blade Units (1U each) with glowing LED indicators */}
          {[0, 1, 2, 3].map((u) => (
            <g key={u}>
              <rect x={3.5} y={13 + u * 14.5} width={33} height={11.5} rx={1.5} fill="#0f1b2e" stroke="#1e293b" strokeWidth={0.5} />
              <circle cx={8} cy={18.8 + u * 14.5} r={1.7} fill={u < 3 ? '#34d399' : '#22d3ee'} />
              <circle cx={13} cy={18.8 + u * 14.5} r={1.3} fill="#22d3ee" opacity={0.75} />
              <rect x={18} y={17.2 + u * 14.5} width={15} height={3.2} rx={0.8} fill="#1e293b" />
            </g>
          ))}
        </g>
      </g>

      {/* Island 04: Cloudflare Global Edge & CI/CD Delivery Tower */}
      <g ref={refs.devops}>
        <Solid paths={CLOUD_ARCH_ART.platforms[3]} tone={isOps ? 'hi' : 'lo'} crease="faint" lit={isOps} />
        <Solid paths={CLOUD_ARCH_ART.edgeTower} tone={isOps ? 'hi' : 'mid'} crease="faint" lit={isOps} />
        <Solid paths={CLOUD_ARCH_ART.edgeAntennaL} tone="mid" crease="none" />
        <Solid paths={CLOUD_ARCH_ART.edgeAntennaR} tone="mid" crease="none" />
        <Solid paths={CLOUD_ARCH_ART.edgeBeacon} tone="hi" crease="lo" lit />
        <g transform={EDGE_FACE}>
          <rect x={0} y={0} width={44} height={62} rx={2.2} fill="#060c18" stroke={isOps ? '#22d3ee' : '#334155'} strokeWidth={0.75} />
          <text x={22} y={10.5} textAnchor="middle" fill="#67e8f9" fontSize={4.2} fontFamily="monospace" fontWeight={700}>
            L04 EDGE
          </text>
          <rect x={5} y={15} width={34} height={14} rx={2} fill="#052e2b" stroke="#10b981" strokeWidth={0.5} />
          <text x={22} y={24} textAnchor="middle" fill="#34d399" fontSize={4.8} fontFamily="monospace" fontWeight={700}>
            200 LIVE
          </text>
          <text x={22} y={39} textAnchor="middle" fill="#cbd5e1" fontSize={4} fontFamily="monospace">
            CF WORKERS
          </text>
          <text x={22} y={48} textAnchor="middle" fill="#94a3b8" fontSize={3.8} fontFamily="monospace">
            CI/CD PASS ✓
          </text>
          <rect x={6} y={53} width={32} height={4} rx={1.5} fill="#22d3ee" opacity={0.85} />
        </g>
      </g>
    </g>
  );
}
