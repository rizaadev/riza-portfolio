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
        title={pick('Four-Layer Delivery Switchboard', 'Papan Sakelar 4-Lapisan')}
        hint={pick('Drag selector or 1 · 2 · 3 · 4', 'Seret selektor atau 1 · 2 · 3 · 4')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('Bus selector carriage', 'Lengan selektor bus aktif') },
          { mark: 'raised', label: pick('L01 Web · L02 Mob · L03 API · L04 Ops', 'L01 Web · L02 Mob · L03 API · L04 Ops') },
          { mark: 'dim', label: pick('Live inter-layer signal bus', 'Bus sinyal antarlapisan') },
        ]}
        caption={pick(
          'Slide the lit selector carriage across the four rack bays—or click any technology card below—to inspect how each layer locks into the end-to-end production bus.',
          'Geser selektor menyala melintasi keempat modul rak—atau klik kartu teknologi di bawah—untuk melihat bagaimana setiap lapisan terkunci dalam bus produksi end-to-end.',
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
