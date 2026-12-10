import { Dots, FaceText, Line, Solid, Wire } from '../../iso/react/draw';
import {
  BENCH_BASE_ART,
  BENCH_RAIL_ART,
  BUNDLER_ART,
  GATE_BACK_ART,
  GATE_FRONT_ART,
  GATE_SHUTTER_ART,
  KEYBOARD_ART,
  PACKET_ART,
} from './geometry';

export const BENCH_BASE_LAYER = (
  <g key="bench-base">
    <path className="iso-halo" d={BENCH_BASE_ART.halo} />
    {BENCH_BASE_ART.feet.map((parts, idx) => (
      <g key={idx}>
        {parts.map((paths, p) => (
          <Solid key={p} paths={paths} tone={p ? 'mid' : 'lo'} crease="faint" />
        ))}
      </g>
    ))}
    <Solid paths={BENCH_BASE_ART.slab} tone="mid" crease="faint" />
    <Line d={BENCH_BASE_ART.groove} tone="lo" />
    <Line d={BENCH_BASE_ART.screwRings} tone="lo" />
    <Dots points={BENCH_BASE_ART.screws} size={0.55} tone="mid" />
    <Solid paths={BENCH_BASE_ART.rulerStrip} tone="lo" crease="faint" />
    <Line d={BENCH_BASE_ART.rulerBase} tone="faint" />
    <Line d={BENCH_BASE_ART.rulerMinor} tone="lo" free />
    <Line d={BENCH_BASE_ART.rulerMajor} tone="mid" free />
    <Dots points={BENCH_BASE_ART.rulerScrews} size={0.45} tone="mid" />
    {BENCH_BASE_ART.phaseDetents.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="lo" crease="none" />
    ))}
  </g>
);

export const BENCH_RAIL_LAYER = (
  <g key="bench-rails">
    <Solid paths={BENCH_RAIL_ART.bed} tone="lo" crease="none" flat />
    <Line d={BENCH_RAIL_ART.bedOutline} tone="faint" />
    {BENCH_RAIL_ART.stops.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="mid" crease="faint" />
    ))}
    <Dots points={BENCH_RAIL_ART.stopScrews} size={0.45} tone="mid" />
    {BENCH_RAIL_ART.rails.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="mid" crease="faint" />
    ))}
    <Dots points={BENCH_RAIL_ART.railScrews} size={0.42} tone="mid" />
  </g>
);

export const KEYBOARD_STATIC_LAYER = (
  <g key="kb-static">
    <Solid paths={KEYBOARD_ART.monitorPlinth} tone="lo" crease="faint" />
    <Solid paths={KEYBOARD_ART.monitorBody} tone="mid" crease="faint" />
    <Line d={KEYBOARD_ART.monitorTopRim} tone="lo" />
    <FaceText transform={KEYBOARD_ART.monitorLabel} size={2.4} tone="lo" anchor="middle">
      IDE
    </FaceText>
    <Solid paths={KEYBOARD_ART.kbCase} tone="mid" crease="faint" />
    <Dots points={KEYBOARD_ART.kbScrews} size={0.45} tone="mid" />
    <Solid paths={KEYBOARD_ART.kbPlate} tone="lo" crease="none" />
    {KEYBOARD_ART.staticKeys.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="mid" crease="faint" />
    ))}
    <Solid paths={KEYBOARD_ART.knobBase} tone="lo" crease="faint" />
    <Solid paths={KEYBOARD_ART.knob} tone="mid" crease="faint" />
    <Line d={KEYBOARD_ART.knobKnurl} tone="lo" free />
    <Dots points={KEYBOARD_ART.knobDot} size={0.45} tone="hi" />
    <FaceText transform={KEYBOARD_ART.kbLabel} size={2.3} tone="lo" anchor="middle">
      CODE
    </FaceText>
  </g>
);

export const KEYBOARD_ACTIVE_KEYS_LAYER = (
  <g key="kb-active-keys">
    {KEYBOARD_ART.activeKeys.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="hi" crease="faint" />
    ))}
  </g>
);

export const GATE_BACK_LAYER = (
  <g key="gate-back">
    <Solid paths={GATE_BACK_ART.foot} tone="lo" crease="faint" />
    <Solid paths={GATE_BACK_ART.pillarLower} tone="mid" crease="faint" />
    <Solid paths={GATE_BACK_ART.pillarBand} tone="mid" crease="faint" />
    <Solid paths={GATE_BACK_ART.pillarUpper} tone="mid" crease="faint" />
  </g>
);

export const PACKET_LAYER = (
  <g key="packet-shuttle">
    <path className="iso-halo" d={PACKET_ART.halo} />
    {PACKET_ART.bushingsBack.map((paths, idx) => (
      <Solid key={`bb-${idx}`} paths={paths} tone="mid" crease="faint" />
    ))}
    <Solid paths={PACKET_ART.deck} tone="mid" crease="faint" />
    <Solid paths={PACKET_ART.capsule} tone="hi" crease="lo" lit />
    <Line d={PACKET_ART.capsuleInset} tone="lit" />
    <Line d={PACKET_ART.capsuleRing} tone="hi" />
    <Dots points={PACKET_ART.capsuleDot} size={0.65} tone="hi" />
    {PACKET_ART.bushingsFront.map((paths, idx) => (
      <Solid key={`bf-${idx}`} paths={paths} tone="mid" crease="faint" />
    ))}
    <Solid paths={PACKET_ART.pointer} tone="mid" crease="faint" />
  </g>
);

export const GATE_SHUTTER_LAYER = (
  <g key="gate-shutter">
    <Solid paths={GATE_SHUTTER_ART.blade} tone="hi" crease="faint" />
    <Line d={GATE_SHUTTER_ART.bladeRim} tone="lo" />
    <Dots points={GATE_SHUTTER_ART.pins} size={0.5} tone="hi" />
  </g>
);

export const GATE_FRONT_LAYER = (
  <g key="gate-front">
    <Solid paths={GATE_FRONT_ART.foot} tone="lo" crease="faint" />
    <Solid paths={GATE_FRONT_ART.pillarLower} tone="mid" crease="faint" />
    <Solid paths={GATE_FRONT_ART.pillarBand} tone="mid" crease="faint" />
    <Solid paths={GATE_FRONT_ART.pillarUpper} tone="mid" crease="faint" />
    <Solid paths={GATE_FRONT_ART.bridge} tone="mid" crease="faint" />
    <Line d={GATE_FRONT_ART.bridgeGroove} tone="faint" />
    <Solid paths={GATE_FRONT_ART.beaconBase} tone="lo" crease="faint" />
    <Solid paths={GATE_FRONT_ART.beaconCap} tone="mid" crease="faint" />
    <Line d={GATE_FRONT_ART.beaconKnurl} tone="lo" free />
    <Dots points={GATE_FRONT_ART.beaconDot} size={0.55} tone="hi" />
    <FaceText transform={GATE_FRONT_ART.label} size={2.4} tone="lo" anchor="middle">
      TSC
    </FaceText>
  </g>
);

export const BUNDLER_AND_DIAL_LAYER = (
  <g key="bundler-dial">
    <Solid paths={BUNDLER_ART.pad} tone="lo" crease="faint" />
    <Dots points={BUNDLER_ART.padScrews} size={0.45} tone="mid" />
    <Solid paths={BUNDLER_ART.tier1} tone="mid" crease="faint" />
    <Solid paths={BUNDLER_ART.collar1} tone="lo" crease="none" />
    <Solid paths={BUNDLER_ART.tier2} tone="mid" crease="faint" />
    <Solid paths={BUNDLER_ART.collar2} tone="lo" crease="none" />
    <Solid paths={BUNDLER_ART.tier3} tone="hi" crease="faint" />
    <Line d={BUNDLER_ART.topRing} tone="lo" />
    <Solid paths={BUNDLER_ART.hub} tone="mid" crease="faint" />
    <Line d={BUNDLER_ART.hubKnurl} tone="lo" free />
    <Dots points={BUNDLER_ART.hubDot} size={0.55} tone="hi" />
    <Wire
      from={BUNDLER_ART.conduitFrom}
      via={BUNDLER_ART.conduitVia}
      to={BUNDLER_ART.conduitTo}
      tone="mid"
      size={1.05}
    />
    <Solid paths={BUNDLER_ART.stand} tone="lo" crease="faint" />
    <Dots points={BUNDLER_ART.standScrews} size={0.45} tone="mid" />
    <Solid paths={BUNDLER_ART.puck} tone="mid" crease="faint" />
    <Line d={BUNDLER_ART.band} tone="faint" free />
    <Line d={BUNDLER_ART.knurl} tone="faint" free />
    <Line d={BUNDLER_ART.bezel} tone="lo" />
    <Line d={BUNDLER_ART.face} tone="faint" />
    <Line d={BUNDLER_ART.minor} tone="lo" free />
    <Line d={BUNDLER_ART.major} tone="mid" free />
    <FaceText transform={BUNDLER_ART.label} size={2.5} tone="lo" anchor="middle">
      kB
    </FaceText>
    <Solid paths={BUNDLER_ART.crown} tone="mid" crease="faint" />
    <Dots points={BUNDLER_ART.hubDialDot} size={0.65} tone="hi" />
  </g>
);
