import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import { MultiDeviceScene } from './art';
import { frameCaliper } from './frame';
import {
  PILLAR_WIDTHS,
  createCaliperState,
  readoutCaliper,
  snapshotCaliper,
  spokenCaliper,
  stepCaliper,
  type CaliperState,
  type CapabilityId,
} from './model';
import { HEIGHT, WIDTH } from './view';

interface ViewportCaliperLiveProps {
  activePillar: CapabilityId;
  isId: boolean;
  onSelectPillar: (pillar: CapabilityId) => void;
}

const ORDER: readonly CapabilityId[] = ['web', 'systems', 'mobile'];
const MAX_DT = 1 / 30;

export function ViewportCaliperLive({
  activePillar,
  isId,
  onSelectPillar,
}: ViewportCaliperLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const deskRef = React.useRef<SVGGElement | null>(null);
  const tabRef = React.useRef<SVGGElement | null>(null);
  const mobRef = React.useRef<SVGGElement | null>(null);

  const stateRef = React.useRef<CaliperState>(createCaliperState(activePillar));
  const targetWidthRef = React.useRef<number>(PILLAR_WIDTHS[activePillar]);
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
      const settled = stepCaliper(stateRef.current, targetWidthRef.current, dt, asksForStillness());
      const snap = snapshotCaliper(stateRef.current);
      const frame = frameCaliper(snap);
      deskRef.current?.setAttribute('transform', frame.deskTransform);
      tabRef.current?.setAttribute('transform', frame.tabTransform);
      mobRef.current?.setAttribute('transform', frame.mobTransform);
      say(readoutCaliper(snap, isIdRef.current));

      const el = rootRef.current;
      if (el) {
        const text = spokenCaliper(snap, isIdRef.current);
        if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
      }

      rafRef.current = settled ? 0 : requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [say]);

  React.useEffect(() => {
    targetWidthRef.current = PILLAR_WIDTHS[activePillar];
    kickLoop();
  }, [activePillar, isId, kickLoop]);

  React.useEffect(() => () => stopLoop(), [stopLoop]);

  const cycleNext = () => {
    const idx = ORDER.indexOf(activePillar);
    onSelectPillar(ORDER[(idx + 1) % ORDER.length]);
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
          ? 'Simulasi sinkronisasi multi-perangkat: klik atau tekan 1, 2, 3 untuk menyorot Desktop, Tablet, dan Smartphone'
          : 'Multi-device live sync simulation: click or press 1, 2, 3 to highlight Desktop, Tablet, and Smartphone'
      }
      onClick={cycleNext}
      onKeyDown={(e) => {
        const cur = ORDER.indexOf(activePillar);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          onSelectPillar(ORDER[(cur + 1) % ORDER.length]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          onSelectPillar(ORDER[(cur - 1 + ORDER.length) % ORDER.length]);
        } else if (e.key === '1') {
          e.preventDefault();
          onSelectPillar('web');
        } else if (e.key === '2') {
          e.preventDefault();
          onSelectPillar('systems');
        } else if (e.key === '3') {
          e.preventDefault();
          onSelectPillar('mobile');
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
            ? 'Tiga perangkat isometrik berdiri berdampingan: Monitor Desktop, Tablet, dan Smartphone yang layarnya tersinkron langsung'
            : 'Three isometric devices standing side-by-side: Desktop Monitor, Tablet, and Smartphone with synchronized live UI screens'
        }
      >
        <MultiDeviceScene
          activePillar={activePillar}
          deskRef={(n) => {
            deskRef.current = n;
          }}
          tabRef={(n) => {
            tabRef.current = n;
          }}
          mobRef={(n) => {
            mobRef.current = n;
          }}
        />
      </IsoFigure>
    </div>
  );
}
