import { Dots, FaceText, Line, Solid, Wire } from '../../iso/react/draw';
import {
  BASE_ART,
  CLIENT_ART,
  CORE_DRUM_ART,
  DIAL_ART,
  EDGE_BACK_ART,
  EDGE_FRONT_ART,
  EDGE_GATE_ART,
  RAIL_ART,
  SHUTTLE_ART,
} from './geometry';

export const BASE_LAYER = (
  <g key="base">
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
    <Solid paths={BASE_ART.specPlate} tone="lo" crease="none" />
    <Line d={BASE_ART.specPlateLine} tone="faint" />
    <Line d={BASE_ART.specPlateRules} tone="lo" free />
    <Dots points={BASE_ART.specPlateScrews} size={0.45} tone="mid" />
    <Solid paths={BASE_ART.rulerStrip} tone="lo" crease="faint" />
    <Line d={BASE_ART.rulerBase} tone="faint" />
    <Line d={BASE_ART.rulerMinor} tone="lo" free />
    <Line d={BASE_ART.rulerMajor} tone="mid" free />
    <Line d={BASE_ART.rulerZero} tone="hi" />
    <Dots points={BASE_ART.rulerScrews} size={0.45} tone="mid" />
  </g>
);

export const RAIL_LAYER = (
  <g key="rails">
    <Solid paths={RAIL_ART.bed} tone="lo" crease="none" flat />
    <Line d={RAIL_ART.bedOutline} tone="faint" />
    <Line d={RAIL_ART.bedGrid} tone="faint" />
    {RAIL_ART.tierMarkers.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="lo" crease="none" />
    ))}
    {RAIL_ART.stops.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="mid" crease="faint" />
    ))}
    <Dots points={RAIL_ART.stopScrews} size={0.45} tone="mid" />
    {RAIL_ART.rails.map((paths, idx) => (
      <Solid key={idx} paths={paths} tone="mid" crease="faint" />
    ))}
    <Dots points={RAIL_ART.railScrews} size={0.4} tone="mid" />
  </g>
);

export const CLIENT_LAYER = (
  <g key="client">
    <Solid paths={CLIENT_ART.plinth} tone="lo" crease="faint" />
    <Dots points={CLIENT_ART.plinthScrews} size={0.45} tone="mid" />
    <Solid paths={CLIENT_ART.walHousing} tone="mid" crease="faint" />
    <Dots points={CLIENT_ART.walScrews} size={0.45} tone="mid" />
    <Solid paths={CLIENT_ART.bodyLower} tone="mid" crease="faint" />
    <Solid paths={CLIENT_ART.bodyUpper} tone="mid" crease="faint" />
    <Solid paths={CLIENT_ART.screenBezel} tone="hi" crease="faint" />
    <Line d={CLIENT_ART.screenInset} tone="lo" />
    <Line d={CLIENT_ART.screenLines} tone="lo" free />
    <Dots points={CLIENT_ART.statusDots} size={0.55} tone="hi" />
    <Solid paths={CLIENT_ART.knob} tone="mid" crease="faint" />
    <Line d={CLIENT_ART.knobKnurl} tone="lo" free />
    <Dots points={CLIENT_ART.knobDot} size={0.45} tone="hi" />
    <FaceText transform={CLIENT_ART.label} size={2.5} tone="lo" anchor="middle">
      T01
    </FaceText>
  </g>
);

export const CLIENT_CAP_LAYER = (
  <g key="client-cap">
    <Dots points={CLIENT_ART.walCapSeat} size={0.85} tone="mid" />
    <Solid paths={CLIENT_ART.walCap} tone="mid" crease="faint" />
  </g>
);

export const EDGE_BACK_LAYER = (
  <g key="edge-back">
    <Solid paths={EDGE_BACK_ART.foot} tone="lo" crease="faint" />
    <Dots points={EDGE_BACK_ART.footScrews} size={0.45} tone="mid" />
    <Solid paths={EDGE_BACK_ART.pillarLower} tone="mid" crease="faint" />
    <Solid paths={EDGE_BACK_ART.pillarBand} tone="mid" crease="faint" />
    <Solid paths={EDGE_BACK_ART.pillarUpper} tone="mid" crease="faint" />
    <Solid paths={EDGE_BACK_ART.guidePin} tone="mid" crease="none" />
  </g>
);

export const SHUTTLE_LAYER = (
  <g key="shuttle">
    <path className="iso-halo tr-shuttle-shadow" d={SHUTTLE_ART.halo} />
    {SHUTTLE_ART.bushingsBack.map((paths, idx) => (
      <Solid key={`bb-${idx}`} paths={paths} tone="mid" crease="faint" />
    ))}
    <Solid paths={SHUTTLE_ART.deck} tone="mid" crease="faint" />
    <Line d={SHUTTLE_ART.deckGroove} tone="faint" />
    <Solid paths={SHUTTLE_ART.capsule} tone="hi" crease="lo" lit className="tr-capsule" />
    <Line d={SHUTTLE_ART.capsuleInset} tone="lit" />
    <Line d={SHUTTLE_ART.capsuleCore} tone="hi" />
    <Dots points={SHUTTLE_ART.capsuleCoreDot} size={0.7} tone="hi" />
    {SHUTTLE_ART.bushingsFront.map((paths, idx) => (
      <Solid key={`bf-${idx}`} paths={paths} tone="mid" crease="faint" />
    ))}
    <Dots points={SHUTTLE_ART.bushingScrews} size={0.42} tone="mid" />
    <Solid paths={SHUTTLE_ART.pointer} tone="mid" crease="faint" />
    <Line d={SHUTTLE_ART.pointerTip} tone="lit" free="end" />
  </g>
);

export const EDGE_GATE_LAYER = (
  <g key="edge-gate">
    <Solid paths={EDGE_GATE_ART.blade} tone="hi" crease="faint" />
    <Line d={EDGE_GATE_ART.bladeRim} tone="lo" />
    <Solid paths={EDGE_GATE_ART.topBar} tone="mid" crease="faint" />
    <Dots points={EDGE_GATE_ART.sensorPins} size={0.5} tone="hi" />
  </g>
);

export const EDGE_FRONT_LAYER = (
  <g key="edge-front">
    <Solid paths={EDGE_FRONT_ART.foot} tone="lo" crease="faint" />
    <Dots points={EDGE_FRONT_ART.footScrews} size={0.45} tone="mid" />
    <Solid paths={EDGE_FRONT_ART.pillarLower} tone="mid" crease="faint" />
    <Solid paths={EDGE_FRONT_ART.pillarBand} tone="mid" crease="faint" />
    <Solid paths={EDGE_FRONT_ART.pillarUpper} tone="mid" crease="faint" />
    <Solid paths={EDGE_FRONT_ART.bridge} tone="mid" crease="faint" />
    <Line d={EDGE_FRONT_ART.bridgeGroove} tone="faint" />
    <Dots points={EDGE_FRONT_ART.bridgeScrews} size={0.48} tone="mid" />
    <Solid paths={EDGE_FRONT_ART.dialBase} tone="lo" crease="faint" />
    <Solid paths={EDGE_FRONT_ART.dialBody} tone="mid" crease="faint" />
    <Line d={EDGE_FRONT_ART.dialKnurl} tone="lo" free />
    <Line d={EDGE_FRONT_ART.dialRing} tone="lo" />
    <Dots points={EDGE_FRONT_ART.dialHub} size={0.55} tone="hi" />
    <FaceText transform={EDGE_FRONT_ART.label} size={2.5} tone="lo" anchor="middle">
      T02
    </FaceText>
  </g>
);

export const CORE_CAP_LAYER = (
  <g key="core-cap">
    <Solid paths={CORE_DRUM_ART.plungerCap} tone="mid" crease="faint" />
    <Dots points={CORE_DRUM_ART.plungerCapSeat} size={0.85} tone="mid" />
  </g>
);

export const CORE_DRUM_LAYER = (
  <g key="core-drum">
    <Solid paths={CORE_DRUM_ART.plungerBlock} tone="mid" crease="faint" />
    <Dots points={CORE_DRUM_ART.plungerScrews} size={0.45} tone="mid" />
    <Solid paths={CORE_DRUM_ART.pad} tone="lo" crease="faint" />
    <Dots points={CORE_DRUM_ART.padScrews} size={0.45} tone="mid" />
    <Solid paths={CORE_DRUM_ART.platter1} tone="mid" crease="faint" />
    <Solid paths={CORE_DRUM_ART.collar1} tone="lo" crease="none" />
    <Solid paths={CORE_DRUM_ART.platter2} tone="mid" crease="faint" />
    <Solid paths={CORE_DRUM_ART.collar2} tone="lo" crease="none" />
    <Solid paths={CORE_DRUM_ART.platter3} tone="hi" crease="faint" />
    <Line d={CORE_DRUM_ART.topRing} tone="lo" />
    <Solid paths={CORE_DRUM_ART.innerHub} tone="mid" crease="faint" />
    <Line d={CORE_DRUM_ART.hubKnurl} tone="lo" free />
    <Dots points={CORE_DRUM_ART.bolts} size={0.5} tone="mid" />
    <Wire
      from={CORE_DRUM_ART.conduitFrom}
      via={CORE_DRUM_ART.conduitVia}
      to={CORE_DRUM_ART.conduitTo}
      tone="mid"
      size={1.1}
    />
  </g>
);

export const DIAL_LAYER = (
  <g key="dial">
    <Solid paths={DIAL_ART.stand} tone="lo" crease="faint" />
    <Dots points={DIAL_ART.standScrews} size={0.45} tone="mid" />
    <Solid paths={DIAL_ART.sleeve} tone="mid" crease="faint" />
    <Solid paths={DIAL_ART.puck} tone="mid" crease="faint" />
    <Line d={DIAL_ART.band} tone="faint" free />
    <Line d={DIAL_ART.knurl} tone="faint" free />
    <Line d={DIAL_ART.bezel} tone="lo" />
    <Line d={DIAL_ART.face} tone="faint" />
    <Line d={DIAL_ART.minor} tone="lo" free />
    <Line d={DIAL_ART.major} tone="mid" free />
    <Dots points={DIAL_ART.limitDots} size={0.55} tone="hi" />
    <FaceText transform={DIAL_ART.label} size={2.7} tone="lo" anchor="middle">
      ms
    </FaceText>
    <Solid paths={DIAL_ART.crown} tone="mid" crease="faint" />
    <Solid paths={DIAL_ART.crownCap} tone="mid" crease="faint" />
    <Dots points={DIAL_ART.hubDot} size={0.65} tone="hi" />
  </g>
);
