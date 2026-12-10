import { Dots, FaceText, Line, Solid, Wire } from '../../iso/react/draw';
import { DESK_BASE_ART, DESK_DIAL_ART, DESK_DOCK_ART, DESK_MONITOR_ART } from './geometry';

export const DESK_BASE_LAYER = (
  <g key="desk-base">
    <path className="iso-halo" d={DESK_BASE_ART.halo} />
    {DESK_BASE_ART.feet.map((parts, idx) => (
      <g key={idx}>
        {parts.map((paths, p) => (
          <Solid key={p} paths={paths} tone={p ? 'mid' : 'lo'} crease="faint" />
        ))}
      </g>
    ))}
    <Solid paths={DESK_BASE_ART.slab} tone="mid" crease="faint" />
    <Line d={DESK_BASE_ART.groove} tone="lo" />
    <Line d={DESK_BASE_ART.screwRings} tone="lo" />
    <Dots points={DESK_BASE_ART.screws} size={0.55} tone="mid" />
    <Solid paths={DESK_BASE_ART.scaleStrip} tone="lo" crease="faint" />
    <Line d={DESK_BASE_ART.scaleBase} tone="faint" />
    <Line d={DESK_BASE_ART.scaleMinor} tone="lo" free />
    <Line d={DESK_BASE_ART.scaleMajor} tone="mid" free />
    <Dots points={DESK_BASE_ART.scaleScrews} size={0.45} tone="mid" />
  </g>
);

export const DESK_MONITOR_LAYER = (
  <g key="desk-monitor">
    <Solid paths={DESK_MONITOR_ART.foot} tone="lo" crease="faint" />
    <Dots points={DESK_MONITOR_ART.footScrews} size={0.45} tone="mid" />
    <Solid paths={DESK_MONITOR_ART.neck} tone="mid" crease="faint" />
    <Solid paths={DESK_MONITOR_ART.shell} tone="mid" crease="faint" />
    <Line d={DESK_MONITOR_ART.topFrame} tone="faint" />
    {DESK_MONITOR_ART.topVents.map((d, idx) => (
      <Line key={idx} d={d} tone="lo" />
    ))}
    <Solid paths={DESK_MONITOR_ART.chin} tone="lo" crease="none" />
    <FaceText transform={DESK_MONITOR_ART.label} size={2.5} tone="lo" anchor="middle">
      WORKSTATION
    </FaceText>
  </g>
);

export const DESK_DOCK_BASE_LAYER = (
  <g key="desk-dock">
    <Solid paths={DESK_DOCK_ART.dock} tone="mid" crease="faint" />
    <Line d={DESK_DOCK_ART.dockGroove} tone="faint" />
    <Dots points={DESK_DOCK_ART.dockScrews} size={0.45} tone="mid" />
    <Solid paths={DESK_DOCK_ART.well} tone="lo" crease="none" />
    <FaceText transform={DESK_DOCK_ART.label} size={2.2} tone="lo" anchor="middle">
      PROFILER
    </FaceText>
  </g>
);

export const DESK_JS_BAR_LAYER = (
  <g key="desk-js-bar">
    <Solid paths={DESK_DOCK_ART.barJs} tone="hi" crease="lo" lit />
    <Line d={DESK_DOCK_ART.barJsInset} tone="lit" />
    <Dots points={DESK_DOCK_ART.barJsDot} size={0.55} tone="hi" />
  </g>
);

export const DESK_GPU_BAR_LAYER = (
  <g key="desk-gpu-bar">
    <Solid paths={DESK_DOCK_ART.barGpu} tone="hi" crease="faint" />
  </g>
);

export const DESK_KNOB_AND_DIAL_LAYER = (
  <g key="desk-knob-dial">
    <Solid paths={DESK_DOCK_ART.barHeadroom} tone="lo" crease="faint" />
    <Solid paths={DESK_DOCK_ART.knobBase} tone="lo" crease="faint" />
    <Solid paths={DESK_DOCK_ART.knobBody} tone="mid" crease="faint" />
    <Line d={DESK_DOCK_ART.knobKnurl} tone="lo" free />
    <Line d={DESK_DOCK_ART.knobRing} tone="lo" />
    <Dots points={DESK_DOCK_ART.knobDot} size={0.55} tone="hi" />
    <Wire
      from={DESK_DIAL_ART.wireFrom}
      via={DESK_DIAL_ART.wireVia}
      to={DESK_DIAL_ART.wireTo}
      tone="mid"
      size={1.05}
    />
    <Solid paths={DESK_DIAL_ART.stand} tone="lo" crease="faint" />
    <Dots points={DESK_DIAL_ART.standScrews} size={0.45} tone="mid" />
    <Solid paths={DESK_DIAL_ART.puck} tone="mid" crease="faint" />
    <Line d={DESK_DIAL_ART.band} tone="faint" free />
    <Line d={DESK_DIAL_ART.knurl} tone="faint" free />
    <Line d={DESK_DIAL_ART.bezel} tone="lo" />
    <Line d={DESK_DIAL_ART.face} tone="faint" />
    <Line d={DESK_DIAL_ART.minor} tone="lo" free />
    <Line d={DESK_DIAL_ART.major} tone="mid" free />
    <FaceText transform={DESK_DIAL_ART.label} size={2.5} tone="lo" anchor="middle">
      16.6ms
    </FaceText>
    <Solid paths={DESK_DIAL_ART.crown} tone="mid" crease="faint" />
    <Dots points={DESK_DIAL_ART.hubDot} size={0.65} tone="hi" />
  </g>
);
