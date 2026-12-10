import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import type { StackLayer } from '../../../types/portfolio';
import { CloudInfraScene } from './art';
import { frameSwitchboard } from './frame';
import {
  LAYER_X,
  createSwitchboardState,
  readoutSwitchboard,
  snapshotSwitchboard,
  spokenSwitchboard,
  stepSwitchboard,
  type SwitchboardState,
} from './model';
import { HEIGHT, WIDTH } from './view';

interface StackSwitchboardLiveProps {
  activeLayer: StackLayer;
  activeNodeName: string;
  isId: boolean;
  onSelectLayer: (layer: StackLayer) => void;
}

const ORDER: readonly StackLayer[] = ['frontend', 'mobile', 'backend', 'devops'];
const MAX_DT = 1 / 30;

export function StackSwitchboardLive({
  activeLayer,
  activeNodeName,
  isId,
  onSelectLayer,
}: StackSwitchboardLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const refsMap = React.useRef<Record<StackLayer, SVGGElement | null>>({
    frontend: null,
    mobile: null,
    backend: null,
    devops: null,
  });

  const stateRef = React.useRef<SwitchboardState>(createSwitchboardState(activeLayer));
  const targetXRef = React.useRef<number>(LAYER_X[activeLayer]);
  const activeNodeNameRef = React.useRef(activeNodeName);
  activeNodeNameRef.current = activeNodeName;
  const isIdRef = React.useRef(isId);
  isIdRef.current = isId;

  const rafRef = React.useRef(0);
  const lastTsRef = React.useRef(0);

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const kickLoop = React.useCallback(() => {
    if (rafRef.current) return;
    lastTsRef.current = 0;
    const tick = (now: number) => {
      const dt = lastTsRef.current ? Math.min((now - lastTsRef.current) / 1000, MAX_DT) : 1 / 60;
      lastTsRef.current = now;
      const settled = stepSwitchboard(stateRef.current, targetXRef.current, dt, asksForStillness());
      const snap = snapshotSwitchboard(stateRef.current);
      const frame = frameSwitchboard(snap);
      refsMap.current.frontend?.setAttribute('transform', frame.webTransform);
      refsMap.current.mobile?.setAttribute('transform', frame.mobTransform);
      refsMap.current.backend?.setAttribute('transform', frame.apiTransform);
      refsMap.current.devops?.setAttribute('transform', frame.opsTransform);
      say(readoutSwitchboard(snap, activeNodeNameRef.current, isIdRef.current));

      const el = rootRef.current;
      if (el) {
        const text = spokenSwitchboard(snap, activeNodeNameRef.current, isIdRef.current);
        if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
      }

      rafRef.current = settled ? 0 : requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [say]);

  React.useEffect(() => {
    targetXRef.current = LAYER_X[activeLayer];
    kickLoop();
  }, [activeLayer, activeNodeName, isId, kickLoop]);

  React.useEffect(() => () => stopLoop(), [stopLoop]);

  const cycleNext = () => {
    const idx = ORDER.indexOf(activeLayer);
    onSelectLayer(ORDER[(idx + 1) % ORDER.length]);
  };

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        anchor.current = node;
      }}
      className="anatomy-stage"
      role="button"
      tabIndex={0}
      aria-label={
        isId
          ? 'Topologi infrastruktur cloud & rak server 4 lapisan: klik atau tekan 1 sampai 4 untuk menyorot Web, Mobile, Server API, dan Edge CI/CD'
          : 'Four-layer cloud and server rack architecture: click or press 1 to 4 to inspect Web, Mobile, Go Server Rack, and Global Edge'
      }
      onClick={cycleNext}
      onKeyDown={(e) => {
        const cur = ORDER.indexOf(activeLayer);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          onSelectLayer(ORDER[(cur + 1) % ORDER.length]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          onSelectLayer(ORDER[(cur - 1 + ORDER.length) % ORDER.length]);
        } else if (e.key === '1') {
          e.preventDefault();
          onSelectLayer('frontend');
        } else if (e.key === '2') {
          e.preventDefault();
          onSelectLayer('mobile');
        } else if (e.key === '3') {
          e.preventDefault();
          onSelectLayer('backend');
        } else if (e.key === '4') {
          e.preventDefault();
          onSelectLayer('devops');
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cycleNext();
        }
      }}
    >
      <IsoFigure
        width={WIDTH}
        height={HEIGHT}
        label={
          isId
            ? 'Diagram arsitektur cloud 3D isometrik: Browser Web, Klaster Mobile, Rak Server 4U Go + Database PostgreSQL, dan Menara Cloudflare Edge'
            : 'Isometric 3D cloud infrastructure topology: Web Browser, Mobile Cluster, 4U Go Server Rack + PostgreSQL DB, and Cloudflare Edge Tower'
        }
      >
        <CloudInfraScene
          activeLayer={activeLayer}
          refs={{
            frontend: (n) => {
              refsMap.current.frontend = n;
            },
            mobile: (n) => {
              refsMap.current.mobile = n;
            },
            backend: (n) => {
              refsMap.current.backend = n;
            },
            devops: (n) => {
              refsMap.current.devops = n;
            },
          }}
        />
      </IsoFigure>
    </div>
  );
}
