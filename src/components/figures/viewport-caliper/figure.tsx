import { useLanguage } from '../../../context/LanguageContext';
import '../../iso/iso.css';
import '../../iso/anatomy-themes.css';
import { Plate } from '../../iso/react/draw';
import { ViewportCaliperLive } from './live';
import { createCaliperState, readoutCaliper, snapshotCaliper, type CapabilityId } from './model';

interface ViewportCaliperFigureProps {
  activePillar: CapabilityId;
  onSelectPillar: (pillar: CapabilityId) => void;
}

export function ViewportCaliperFigure({
  activePillar,
  onSelectPillar,
}: ViewportCaliperFigureProps) {
  const { isId, pick } = useLanguage();
  const initialReadout = readoutCaliper(snapshotCaliper(createCaliperState(activePillar)), isId);

  return (
    <div className="iso anatomy-light viewport-caliper-host" data-theme="light">
      <Plate
        fig="Fig 03"
        title={pick('Multi-Device Live Sync', 'Simulasi Multi-Perangkat')}
        hint={pick('Click devices or 1 · 2 · 3', 'Klik perangkat atau 1 · 2 · 3')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('Active target device & live sync', 'Perangkat aktif & sinkronisasi') },
          { mark: 'raised', label: pick('Desktop · Tablet · Smartphone', 'Desktop · Tablet · Smartphone') },
          { mark: 'dim', label: pick('Shared 1–3 col design tokens', 'Token desain 1–3 kolom') },
        ]}
        caption={pick(
          'Click any device or capability track to see how one unified codebase adapts seamlessly across 1440px Desktop, 840px Tablet, and 390px Mobile screens.',
          'Klik perangkat atau tab kapabilitas untuk melihat satu arsitektur kode beradaptasi mulus di layar Desktop 1440px, Tablet 840px, dan Mobile 390px.',
        )}
      >
        <ViewportCaliperLive
          activePillar={activePillar}
          isId={isId}
          onSelectPillar={onSelectPillar}
        />
      </Plate>
    </div>
  );
}
