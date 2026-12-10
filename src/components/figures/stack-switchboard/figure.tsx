import { useLanguage } from '../../../context/LanguageContext';
import type { StackLayer } from '../../../types/portfolio';
import '../../iso/iso.css';
import '../../iso/anatomy-themes.css';
import { Plate } from '../../iso/react/draw';
import { StackSwitchboardLive } from './live';
import { createSwitchboardState, readoutSwitchboard, snapshotSwitchboard } from './model';

interface StackSwitchboardFigureProps {
  activeLayer: StackLayer;
  activeNodeName: string;
  onSelectLayer: (layer: StackLayer) => void;
}

export function StackSwitchboardFigure({
  activeLayer,
  activeNodeName,
  onSelectLayer,
}: StackSwitchboardFigureProps) {
  const { isId, pick } = useLanguage();
  const initialReadout = readoutSwitchboard(
    snapshotSwitchboard(createSwitchboardState(activeLayer)),
    activeNodeName,
    isId,
  );

  return (
    <div className="iso anatomy-dark stack-switchboard-host" data-theme="dark">
      <Plate
        fig="Fig 07"
        title={pick('Cloud & Server Infrastructure Topology', 'Topologi Server & Cloud Edge')}
        hint={pick('Click node or press 1 · 2 · 3 · 4', 'Klik modul atau tekan 1 · 2 · 3 · 4')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('Active infrastructure layer & fiber link', 'Lapisan aktif & jalur fiber') },
          { mark: 'raised', label: pick('Web · Mobile · 4U Go Rack + DB · Edge', 'Web · Mobile · Rak Go + DB · Edge') },
          { mark: 'dim', label: pick('Synced with 12 stack cards below', 'Sinkron dengan 12 kartu stack') },
        ]}
        caption={pick(
          'Click any infrastructure island or technology card below to inspect how Frontend, Mobile, Go + PostgreSQL server racks, and Cloudflare Edge form one live delivery pipeline.',
          'Klik modul infrastruktur atau kartu teknologi di bawah untuk melihat bagaimana Frontend, Mobile, rak server Go + PostgreSQL, dan Cloudflare Edge terhubung dalam satu jalur rilis.',
        )}
      >
        <StackSwitchboardLive
          activeLayer={activeLayer}
          activeNodeName={activeNodeName}
          isId={isId}
          onSelectLayer={onSelectLayer}
        />
      </Plate>
    </div>
  );
}
