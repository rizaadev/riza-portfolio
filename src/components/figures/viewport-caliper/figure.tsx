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
        title={pick('Responsive Viewport Caliper', 'Kaliper Viewport Responsif')}
        hint={pick('Drag jaw or 1 · 2 · 3', 'Seret rahang atau 1 · 2 · 3')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('Sliding vernier jaw', 'Rahang geser aktif') },
          { mark: 'raised', label: pick('Elastic device viewport & grid', 'Layar elastis & kolom grid') },
          { mark: 'dim', label: pick('390–1440 px scale & 60Hz gauge', 'Skala 390–1440 px & dial 60Hz') },
        ]}
        caption={pick(
          'Slide the vernier caliper jaw from 390 px mobile to 1440 px desktop to see how responsive layout grids, safe thumb zones, and 60fps budgets adapt in unison.',
          'Geser rahang kaliper dari 390 px mobile hingga 1440 px desktop untuk melihat adaptasi grid kolom, zona jempol, dan anggaran 60fps secara terpadu.',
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
