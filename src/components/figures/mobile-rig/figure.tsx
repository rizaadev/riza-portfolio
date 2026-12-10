import { useLanguage } from '../../../context/LanguageContext';
import '../../iso/iso.css';
import '../../iso/anatomy-themes.css';
import { Plate } from '../../iso/react/draw';
import { MobileRigLive } from './live';
import { createMobileRigState, readoutMobileRig, snapshotMobileRig } from './model';

interface MobileRigFigureProps {
  online: boolean;
  onToggleOnline: () => void;
}

export function MobileRigFigure({ online, onToggleOnline }: MobileRigFigureProps) {
  const { isId, pick } = useLanguage();
  const initialReadout = readoutMobileRig(
    snapshotMobileRig(createMobileRigState(0.75, online), online),
    isId,
  );

  return (
    <div className="iso anatomy-dark mobile-rig-host" data-theme="dark">
      <Plate
        fig="Fig 05"
        title={pick('Mobile Exploded Sync Rig', 'Bedah Arsitektur Mobile')}
        hint={pick('Drag layers · Space sync', 'Seret lapisan · Spasi sync')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('60fps UI & thumb zone', 'Layar 60fps & zona jempol') },
          { mark: 'raised', label: pick('Local WAL PCB & SoC chassis', 'PCB WAL lokal & sasis SoC') },
          { mark: 'dim', label: pick('Cloud sync relay & conduit', 'Menara sinkronisasi cloud') },
        ]}
        caption={pick(
          'Separate the smartphone stack into 60fps Flutter/RN UI, local offline WAL cache, and SoC chassis—toggle Offline mode to watch mutations queue safely.',
          'Pisahkan tumpukan smartphone menjadi UI Flutter/RN 60fps, cache WAL offline lokal, dan sasis SoC—ubah mode Offline untuk melihat antrean lokal tetap aman.',
        )}
      >
        <MobileRigLive online={online} isId={isId} onToggleOnline={onToggleOnline} />
      </Plate>
    </div>
  );
}
