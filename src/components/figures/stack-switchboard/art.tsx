import { Dots, FaceText, Line, Solid, Wire } from '../../iso/react/draw';
import { SWITCH_BASE_ART, SWITCH_BAYS_ART, SWITCH_CARRIAGE_ART, SWITCH_RAIL_ART } from './geometry';

export const SWITCH_BASE_LAYER = (
  <g key="sw-base">
    <path className="iso-halo" d={SWITCH_BASE_ART.halo} />
    {SWITCH_BASE_ART.feet.map((parts, idx) => (
      <g key={idx}>
        {parts.map((paths, p) => (
          <Solid key={p} paths={paths} tone={p ? 'mid' : 'lo'} crease="faint" />
        ))}
      </g>
    ))}
    <Solid paths={SWITCH_BASE_ART.slab} tone="mid" crease="faint" />
    <Line d={SWITCH_BASE_ART.groove} tone="lo" />
    <Line d={SWITCH_BASE_ART.screwRings} tone="lo" />
    <Dots points={SWITCH_BASE_ART.screws} size={0.55} tone="mid" />
    <Solid paths={SWITCH_BASE_ART.scaleStrip} tone="lo" crease="faint" />
    <Line d={SWITCH_BASE_ART.scaleBase} tone="faint" />
    <Line d={SWITCH_BASE_ART.scaleMinor} tone="lo" free />
    <Line d={SWITCH_BASE_ART.scaleMajor} tone="mid" free />
    <Dots points={SWITCH_BASE_ART.scaleScrews} size={0.45} tone="mid" />
  </g>
);

export const SWITCH_BAYS_LAYER = (
  <g key="sw-bays">
    {SWITCH_BAYS_ART.busWires.map((w, idx) => (
      <Wire key={idx} from={w.from} to={w.to} tone="lit" flow size={1.1} />
    ))}
    {SWITCH_BAYS_ART.pads.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="lo" crease="faint" />
    ))}
    {SWITCH_BAYS_ART.padGrooves.map((d, idx) => (
      <Line key={idx} d={d} tone="faint" />
    ))}
    <Dots points={SWITCH_BAYS_ART.padScrews} size={0.45} tone="mid" />

    {/* Bay 01: Frontend */}
    <Solid paths={SWITCH_BAYS_ART.b1Block} tone="mid" crease="faint" />
    <Line d={SWITCH_BAYS_ART.b1Inset} tone="lo" />
    <Line d={SWITCH_BAYS_ART.b1PaneL} tone="mid" />
    <Line d={SWITCH_BAYS_ART.b1PaneR} tone="mid" />
    <FaceText transform={SWITCH_BAYS_ART.b1Label} size={2.4} tone="lo" anchor="middle">
      L01 WEB
    </FaceText>

    {/* Bay 02: Mobile */}
    <Solid paths={SWITCH_BAYS_ART.b2Phone} tone="mid" crease="faint" />
    <Line d={SWITCH_BAYS_ART.b2Inset} tone="lo" />
    <Line d={SWITCH_BAYS_ART.b2Thumb} tone="mid" />
    <Dots points={SWITCH_BAYS_ART.b2Dot} size={0.55} tone="hi" />
    <FaceText transform={SWITCH_BAYS_ART.b2Label} size={2.4} tone="lo" anchor="middle">
      L02 MOB
    </FaceText>

    {/* Bay 03: Backend */}
    <Solid paths={SWITCH_BAYS_ART.b3Tier1} tone="mid" crease="faint" />
    <Solid paths={SWITCH_BAYS_ART.b3Collar} tone="lo" crease="none" />
    <Solid paths={SWITCH_BAYS_ART.b3Tier2} tone="hi" crease="faint" />
    <Line d={SWITCH_BAYS_ART.b3Ring} tone="lo" />
    <Solid paths={SWITCH_BAYS_ART.b3Hub} tone="mid" crease="faint" />
    <Line d={SWITCH_BAYS_ART.b3Knurl} tone="lo" free />
    <Dots points={SWITCH_BAYS_ART.b3Dot} size={0.55} tone="hi" />
    <FaceText transform={SWITCH_BAYS_ART.b3Label} size={2.4} tone="lo" anchor="middle">
      L03 API
    </FaceText>

    {/* Bay 04: DevOps */}
    <Solid paths={SWITCH_BAYS_ART.b4Base} tone="mid" crease="faint" />
    <Solid paths={SWITCH_BAYS_ART.b4Turret} tone="hi" crease="faint" />
    <Line d={SWITCH_BAYS_ART.b4Knurl} tone="lo" free />
    <Line d={SWITCH_BAYS_ART.b4Ring} tone="lo" />
    <Dots points={SWITCH_BAYS_ART.b4Dot} size={0.6} tone="hi" />
    <FaceText transform={SWITCH_BAYS_ART.b4Label} size={2.4} tone="lo" anchor="middle">
      L04 OPS
    </FaceText>
  </g>
);

export const SWITCH_RAIL_LAYER = (
  <g key="sw-rails">
    {SWITCH_RAIL_ART.detents.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="lo" crease="none" />
    ))}
    {SWITCH_RAIL_ART.stops.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="mid" crease="faint" />
    ))}
    {SWITCH_RAIL_ART.rails.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="mid" crease="faint" />
    ))}
  </g>
);

export const SWITCH_PROBE_LAYER = (
  <g key="sw-probe">
    <Solid paths={SWITCH_CARRIAGE_ART.probe} tone="hi" crease="faint" />
  </g>
);

export const SWITCH_CARRIAGE_BODY_LAYER = (
  <g key="sw-carriage-body">
    <path className="iso-halo" d={SWITCH_CARRIAGE_ART.halo} />
    <Solid paths={SWITCH_CARRIAGE_ART.base} tone="mid" crease="faint" />
    <Solid paths={SWITCH_CARRIAGE_ART.litBlock} tone="hi" crease="lo" lit />
    <Line d={SWITCH_CARRIAGE_ART.litInset} tone="lit" />
    <Dots points={SWITCH_CARRIAGE_ART.litDot} size={0.65} tone="hi" />
    <Solid paths={SWITCH_CARRIAGE_ART.pointer} tone="mid" crease="faint" />
  </g>
);
