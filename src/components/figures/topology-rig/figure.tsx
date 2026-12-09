import { useLanguage } from '../../../context/LanguageContext';
import '../../iso/iso.css';
import { Plate } from '../../iso/react/draw';
import { TopologyRigLive } from './live';
import { createRigState, readoutOf, snapshotOf, type TierId } from './model';
import './topology-rig.css';

interface TopologyRigFigureProps {
  activeTier: TierId;
  isTracing: boolean;
  onSelectTier: (tier: TierId) => void;
}

export function TopologyRigFigure({
  activeTier,
  isTracing,
  onSelectTier,
}: TopologyRigFigureProps) {
  const { isId, pick } = useLanguage();
  const initialReadout = readoutOf(snapshotOf(createRigState(activeTier)), isId);

  return (
    <div className="iso topology-rig-host" data-theme="light">
      <Plate
        fig="Fig 02"
        title={pick('3-Tier Dispatch Rig', 'Mesin Alur 3-Lapisan')}
        hint={pick('Drag shuttle or ← →', 'Seret paket atau ← →')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('Payload shuttle', 'Paket sinyal aktif') },
          { mark: 'raised', label: pick('Client · Edge Gate · Core Drum', 'Klien · Gerbang Edge · Inti') },
          { mark: 'dim', label: pick('WAL & Core springs + latency dial', 'Pegas WAL/Inti & dial latensi') },
        ]}
        caption={pick(
          'Interactive isometric test bench: drag the lit payload shuttle along the twin rails to lift the Zod Edge gate, compress the Core sync plunger, and read real-time latency on the dial gauge.',
          'Meja uji isometrik interaktif: seret paket sinyal di sepanjang rel kembar untuk mengangkat gerbang Edge Zod, menekan plunger sinkronisasi Inti, dan membaca latensi langsung pada dial gauge.',
        )}
      >
        <TopologyRigLive
          activeTier={activeTier}
          isTracing={isTracing}
          isId={isId}
          onSelectTier={onSelectTier}
        />
      </Plate>
    </div>
  );
}
