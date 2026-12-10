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
  const initialReadout = readoutBench(snapshotBench(createBenchState(activePhase)), isId);

  return (
    <div className="iso anatomy-dark coding-bench-host" data-theme="dark">
      <Plate
        fig="Fig 04"
        title={pick('Code-to-Production Compiler Bench', 'Meja Kompilasi Proses Coding')}
        hint={pick('Drag token or 1 · 2 · 3 · 4', 'Seret token atau 1 · 2 · 3 · 4')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('Active AST / build packet', 'Paket AST & build aktif') },
          { mark: 'raised', label: pick('65% Deck · TSC Gate · Bundler', 'Keyboard 65% · Gerbang TSC · Bundler') },
          { mark: 'dim', label: pick('Gzip compression gauge (kB)', 'Dial kompresi gzip (kB)') },
        ]}
        caption={pick(
          'Every keystroke travels through strict TypeScript & Go contracts, automated Vitest gates, and Vite tree-shaking before shipping as a lean 76 kB gzipped edge bundle.',
          'Setiap ketikan kode melewati kontrak ketat TypeScript & Go, gerbang uji Vitest otomatis, dan tree-shaking Vite sebelum dirilis sebagai bundle edge ramping 76 kB gzip.',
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
