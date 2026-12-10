import { Dots, FaceText, Line, Solid, Wire } from '../../iso/react/draw';
import {
  MOBILE_BASE_ART,
  MOBILE_CHASSIS_ART,
  MOBILE_COLUMNS_ART,
  MOBILE_SCREEN_ART,
  MOBILE_TOWER_ART,
  MOBILE_WAL_ART,
} from './geometry';

export const MOBILE_BASE_LAYER = (
  <g key="mob-base">
    <path className="iso-halo" d={MOBILE_BASE_ART.halo} />
    {MOBILE_BASE_ART.feet.map((parts, idx) => (
      <g key={idx}>
        {parts.map((paths, p) => (
          <Solid key={p} paths={paths} tone={p ? 'mid' : 'lo'} crease="faint" />
        ))}
      </g>
    ))}
    <Solid paths={MOBILE_BASE_ART.slab} tone="mid" crease="faint" />
    <Line d={MOBILE_BASE_ART.groove} tone="lo" />
    <Line d={MOBILE_BASE_ART.screwRings} tone="lo" />
    <Dots points={MOBILE_BASE_ART.screws} size={0.55} tone="mid" />
    <Solid paths={MOBILE_BASE_ART.scaleStrip} tone="lo" crease="faint" />
    <Line d={MOBILE_BASE_ART.scaleBase} tone="faint" />
    <Line d={MOBILE_BASE_ART.scaleMinor} tone="lo" free />
    <Line d={MOBILE_BASE_ART.scaleMajor} tone="mid" free />
    <Dots points={MOBILE_BASE_ART.scaleScrews} size={0.45} tone="mid" />
  </g>
);

export const MOBILE_BACK_LAYER = (
  <g key="mob-columns">
    <Solid paths={MOBILE_COLUMNS_ART.cradlePad} tone="lo" crease="faint" />
    <Solid paths={MOBILE_COLUMNS_ART.colLBase} tone="lo" crease="faint" />
    <Solid paths={MOBILE_COLUMNS_ART.colLShaft} tone="mid" crease="faint" />
    <Solid paths={MOBILE_COLUMNS_ART.colLCap} tone="mid" crease="faint" />
    <Solid paths={MOBILE_COLUMNS_ART.colRBase} tone="lo" crease="faint" />
    <Solid paths={MOBILE_COLUMNS_ART.colRShaft} tone="mid" crease="faint" />
    <Solid paths={MOBILE_COLUMNS_ART.colRCap} tone="mid" crease="faint" />
  </g>
);

export const MOBILE_CHASSIS_LAYER = (
  <g key="mob-chassis">
    <Solid paths={MOBILE_CHASSIS_ART.body} tone="mid" crease="faint" />
    <Line d={MOBILE_CHASSIS_ART.innerCavity} tone="faint" />
    <Solid paths={MOBILE_CHASSIS_ART.battery} tone="lo" crease="faint" />
    <Solid paths={MOBILE_CHASSIS_ART.soc} tone="mid" crease="faint" />
    <Dots points={MOBILE_CHASSIS_ART.socPinDots} size={0.45} tone="hi" />
    <Solid paths={MOBILE_CHASSIS_ART.port} tone="mid" crease="faint" />
    <FaceText transform={MOBILE_CHASSIS_ART.label} size={2.4} tone="lo" anchor="middle">
      SOC
    </FaceText>
  </g>
);

export const MOBILE_WAL_LAYER = (
  <g key="mob-wal">
    <path className="iso-halo" d={MOBILE_WAL_ART.halo} />
    <Solid paths={MOBILE_WAL_ART.board} tone="mid" crease="faint" />
    <Line d={MOBILE_WAL_ART.boardTrace} tone="faint" />
    {MOBILE_WAL_ART.chips.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="hi" crease="faint" />
    ))}
    <Dots points={MOBILE_WAL_ART.chipDots} size={0.5} tone="hi" />
    <FaceText transform={MOBILE_WAL_ART.label} size={2.3} tone="lo" anchor="middle">
      WAL
    </FaceText>
  </g>
);

export const MOBILE_SCREEN_LAYER = (
  <g key="mob-screen">
    <path className="iso-halo" d={MOBILE_SCREEN_ART.halo} />
    <Solid paths={MOBILE_SCREEN_ART.glass} tone="hi" crease="lo" lit />
    <Line d={MOBILE_SCREEN_ART.viewport} tone="lit" />
    <Line d={MOBILE_SCREEN_ART.cardTop} tone="hi" />
    <Line d={MOBILE_SCREEN_ART.cardThumb} tone="hi" />
    <Line d={MOBILE_SCREEN_ART.thumbRingOuter} tone="lit" />
    <Line d={MOBILE_SCREEN_ART.thumbRingInner} tone="hi" />
    <Dots points={MOBILE_SCREEN_ART.thumbDot} size={0.7} tone="hi" />
    <Line d={MOBILE_SCREEN_ART.cameraPill} tone="lo" />
    <FaceText transform={MOBILE_SCREEN_ART.label} size={2.5} tone="hi" anchor="middle">
      60FPS
    </FaceText>
  </g>
);

export function MobileTowerLayer({ online }: { online: boolean }) {
  return (
    <g key="mob-tower">
      <Wire
        from={MOBILE_TOWER_ART.wireFrom}
        via={MOBILE_TOWER_ART.wireVia}
        to={MOBILE_TOWER_ART.wireTo}
        tone={online ? 'lit' : 'faint'}
        dashed={!online}
        flow={online}
        size={1.15}
      />
      <Solid paths={MOBILE_TOWER_ART.pad} tone="lo" crease="faint" />
      <Dots points={MOBILE_TOWER_ART.padScrews} size={0.45} tone="mid" />
      <Solid paths={MOBILE_TOWER_ART.tier1} tone="mid" crease="faint" />
      <Solid paths={MOBILE_TOWER_ART.collar} tone="lo" crease="none" />
      <Solid paths={MOBILE_TOWER_ART.tier2} tone="mid" crease="faint" />
      <Line d={MOBILE_TOWER_ART.knurl} tone="lo" free />
      <Line d={MOBILE_TOWER_ART.bezel} tone="lo" />
      <Line d={MOBILE_TOWER_ART.face} tone="faint" />
      <Line d={MOBILE_TOWER_ART.minor} tone="lo" free />
      <Line d={MOBILE_TOWER_ART.major} tone="mid" free />
      <FaceText transform={MOBILE_TOWER_ART.label} size={2.4} tone="lo" anchor="middle">
        SYNC
      </FaceText>
      <Dots points={MOBILE_TOWER_ART.hubDot} size={0.65} tone="hi" />
    </g>
  );
}
