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
    snapshotMobileRig(createMobileRigState(0.72, online), online, 'home'),
    isId,
  );

  return (
    <div className="iso anatomy-dark mobile-rig-host" data-theme="dark">
      <Plate
        fig="Fig 05"
        title={pick('Interactive Mobile App Simulation', 'Simulasi Aplikasi Mobile')}
        hint={pick('Click screen or 1–4 · Space sync', 'Klik layar atau 1–4 · Spasi sync')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('Live 4-tab OLED app screen', 'Layar aplikasi 4-tab hidup') },
          { mark: 'raised', label: pick('Flagship frame & floating cards', 'Bodi smartphone & kartu 3D') },
          { mark: 'dim', label: pick('Online / Offline WAL sync link', 'Jalur sinkronisasi Online/Offline') },
        ]}
        caption={pick(
          'Click the standing smartphone to navigate Home, Live Activity, Offline WAL Queue, and Profile screens—toggle Offline mode to see local queuing protect mutations.',
          'Klik layar smartphone untuk berpindah antara Beranda, Aktivitas, Antrean WAL Offline, dan Profil—ubah mode Offline untuk melihat antrean lokal bekerja.',
        )}
      >
        <MobileRigLive online={online} isId={isId} onToggleOnline={onToggleOnline} />
      </Plate>
    </div>
  );
}
