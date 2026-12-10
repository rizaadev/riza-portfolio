import { useLanguage } from '../../../context/LanguageContext';
import '../../iso/iso.css';
import '../../iso/anatomy-themes.css';
import { Plate } from '../../iso/react/draw';
import { CodingBenchLive } from './live';
import { createBenchState, readoutBench, snapshotBench, type CodingPhaseId } from './model';

interface CodingBenchFigureProps {
  activePhase: CodingPhaseId;
  isCycling: boolean;
  onSelectPhase: (phase: CodingPhaseId) => void;
}

export function CodingBenchFigure({
  activePhase,
  isCycling,
  onSelectPhase,
}: CodingBenchFigureProps) {
  const { isId, pick } = useLanguage();
  const initialReadout = readoutBench(snapshotBench(createBenchState(activePhase), activePhase), isId);

  return (
    <div className="iso anatomy-dark coding-bench-host" data-theme="dark">
      <Plate
        fig="Fig 04"
        title={pick('Live Coding & Hot-Reload Desk', 'Simulasi Proses Coding & Hot-Reload')}
        hint={pick('Click desk or press 1 · 2 · 3 · 4', 'Klik meja atau tekan 1 · 2 · 3 · 4')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('Live IDE syntax & HMR link', 'Kode editor hidup & jalur HMR') },
          { mark: 'raised', label: pick('Dual monitor · 65% keyboard · preview', 'Dual monitor · keyboard · live preview') },
          { mark: 'dim', label: pick('Terminal test & edge build output', 'Output terminal uji & build edge') },
        ]}
        caption={pick(
          'Click the developer desk or switch stacks above to watch Go, React, Flutter, and Edge Worker code type out live, pass terminal checks, and hot-reload the companion preview.',
          'Klik meja developer atau pilih skenario di atas untuk melihat kode Go, React, Flutter, dan Edge Worker terketik langsung, lolos terminal, dan memperbarui layar preview seketika.',
        )}
      >
        <CodingBenchLive
          activePhase={activePhase}
          isCycling={isCycling}
          isId={isId}
          onSelectPhase={onSelectPhase}
        />
      </Plate>
    </div>
  );
}
