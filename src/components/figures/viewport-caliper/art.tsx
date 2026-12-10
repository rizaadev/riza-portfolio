import { Dots, FaceText, Line, Solid, Wire } from '../../iso/react/draw';
import { BASE_ART, CALIPER_STATIC_ART, DIAL_ART, JAW_MOVING_ART } from './geometry';

export const CALIPER_BASE_LAYER = (
  <g key="caliper-base">
    <path className="iso-halo" d={BASE_ART.halo} />
    {BASE_ART.feet.map((parts, idx) => (
      <g key={idx}>
        {parts.map((paths, p) => (
          <Solid key={p} paths={paths} tone={p ? 'mid' : 'lo'} crease="faint" />
        ))}
      </g>
    ))}
    <Solid paths={BASE_ART.slab} tone="mid" crease="faint" />
    <Line d={BASE_ART.groove} tone="lo" />
    <Line d={BASE_ART.screwRings} tone="lo" />
    <Dots points={BASE_ART.screws} size={0.55} tone="mid" />
    <Solid paths={BASE_ART.rulerStrip} tone="lo" crease="faint" />
    <Line d={BASE_ART.rulerBase} tone="faint" />
    <Line d={BASE_ART.rulerMinor} tone="lo" free />
    <Line d={BASE_ART.rulerMajor} tone="mid" free />
    <Dots points={BASE_ART.rulerScrews} size={0.45} tone="mid" />
    {BASE_ART.detents.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="lo" crease="none" />
    ))}
  </g>
);

export const CALIPER_BACK_LAYER = (
  <g key="caliper-back">
    <Solid paths={CALIPER_STATIC_ART.bed} tone="lo" crease="none" flat />
    <Line d={CALIPER_STATIC_ART.bedOutline} tone="faint" />
    <Solid paths={CALIPER_STATIC_ART.beam} tone="mid" crease="faint" />
    <Line d={CALIPER_STATIC_ART.beamBase} tone="faint" />
    <Line d={CALIPER_STATIC_ART.beamMinor} tone="lo" free />
    <Line d={CALIPER_STATIC_ART.beamMajor} tone="mid" free />
    <Solid paths={CALIPER_STATIC_ART.endBlockR} tone="mid" crease="faint" />
    <Dots points={CALIPER_STATIC_ART.endBlockScrews} size={0.45} tone="mid" />
    <Solid paths={CALIPER_STATIC_ART.fixedHead} tone="mid" crease="faint" />
    <Dots points={CALIPER_STATIC_ART.fixedScrews} size={0.45} tone="mid" />
    <Solid paths={CALIPER_STATIC_ART.lockKnobBase} tone="lo" crease="faint" />
    <Solid paths={CALIPER_STATIC_ART.lockKnob} tone="mid" crease="faint" />
    <Line d={CALIPER_STATIC_ART.lockKnurl} tone="lo" free />
    <Dots points={CALIPER_STATIC_ART.lockDot} size={0.45} tone="hi" />
    <Solid paths={CALIPER_STATIC_ART.fixedArm} tone="mid" crease="faint" />
    <Line d={CALIPER_STATIC_ART.fixedArmGroove} tone="faint" />
    <FaceText transform={CALIPER_STATIC_ART.fixedLabel} size={2.4} tone="lo" anchor="middle">
      0 px
    </FaceText>
  </g>
);

export const CALIPER_FRONT_RAIL_LAYER = (
  <g key="caliper-front-rail">
    <Solid paths={CALIPER_STATIC_ART.frontRail} tone="mid" crease="faint" />
    <Dots points={CALIPER_STATIC_ART.frontRailScrews} size={0.42} tone="mid" />
  </g>
);

export const JAW_MOVING_LAYER = (
  <g key="caliper-jaw">
    <Solid paths={JAW_MOVING_ART.head} tone="mid" crease="faint" />
    <Dots points={JAW_MOVING_ART.headScrews} size={0.45} tone="mid" />
    <Solid paths={JAW_MOVING_ART.wheelBase} tone="lo" crease="faint" />
    <Solid paths={JAW_MOVING_ART.wheel} tone="mid" crease="faint" />
    <Line d={JAW_MOVING_ART.wheelKnurl} tone="lo" free />
    <Dots points={JAW_MOVING_ART.wheelDot} size={0.45} tone="hi" />
    <Solid paths={JAW_MOVING_ART.arm} tone="mid" crease="faint" />
    <Solid paths={JAW_MOVING_ART.litBlock} tone="hi" crease="lo" lit />
    <Line d={JAW_MOVING_ART.litInset} tone="lit" />
    <Dots points={JAW_MOVING_ART.litDot} size={0.65} tone="hi" />
    <Solid paths={JAW_MOVING_ART.pointer} tone="mid" crease="faint" />
  </g>
);

export const CALIPER_DIAL_LAYER = (
  <g key="caliper-dial">
    <Wire
      from={DIAL_ART.wireFrom}
      via={DIAL_ART.wireVia}
      to={DIAL_ART.wireTo}
      tone="mid"
      size={1.05}
    />
    <Solid paths={DIAL_ART.stand} tone="lo" crease="faint" />
    <Dots points={DIAL_ART.standScrews} size={0.45} tone="mid" />
    <Solid paths={DIAL_ART.puck} tone="mid" crease="faint" />
    <Line d={DIAL_ART.band} tone="faint" free />
    <Line d={DIAL_ART.knurl} tone="faint" free />
    <Line d={DIAL_ART.bezel} tone="lo" />
    <Line d={DIAL_ART.face} tone="faint" />
    <Line d={DIAL_ART.minor} tone="lo" free />
    <Line d={DIAL_ART.major} tone="mid" free />
    <FaceText transform={DIAL_ART.label} size={2.5} tone="lo" anchor="middle">
      60Hz
    </FaceText>
    <Solid paths={DIAL_ART.crown} tone="mid" crease="faint" />
    <Dots points={DIAL_ART.hubDot} size={0.65} tone="hi" />
  </g>
);
