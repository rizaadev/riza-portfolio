import { useLanguage } from '../../../context/LanguageContext';
import '../../iso/iso.css';
import '../../iso/anatomy-themes.css';
import { Plate } from '../../iso/react/draw';
import { DesktopProfilerLive } from './live';
import { createDesktopState, readoutDesktop, snapshotDesktop, type DesktopLoadId } from './model';

interface DesktopProfilerFigureProps {
  activeLoad: DesktopLoadId;
  onSelectLoad: (mode: DesktopLoadId) => void;
}

export function DesktopProfilerFigure({
  activeLoad,
  onSelectLoad,
}: DesktopProfilerFigureProps) {
  const { isId, pick } = useLanguage();
  const initialReadout = readoutDesktop(
    snapshotDesktop(createDesktopState(activeLoad)),
    isId,
  );

  return (
    <div className="iso anatomy-dark desktop-profiler-host" data-theme="dark">
      <Plate
        fig="Fig 06"
        title={pick('Desktop Workstation Profiler', 'Profiler Stasiun Desktop')}
        hint={pick('Drag load or 1 · 2 · 3', 'Seret beban atau 1 · 2 · 3')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('JS runtime & dial needle', 'Beban JS & jarum 16.6ms') },
          { mark: 'raised', label: pick('Ultrawide display & GPU dock', 'Monitor ultrawide & dock GPU') },
          { mark: 'dim', label: pick('16.6ms 60fps frame budget', 'Batas frame 16.6ms (60fps)') },
        ]}
        caption={pick(
          'Inspect desktop rendering budgets across Idle, Smooth Scroll, and Peak Modal states—every animation stays on GPU compositor transforms well below 16.6 ms.',
          'Uji anggaran render desktop dari Idle, Smooth Scroll, hingga Beban Puncak—setiap animasi berjalan di GPU compositor jauh di bawah batas 16,6 ms.',
        )}
      >
        <DesktopProfilerLive
          activeLoad={activeLoad}
          isId={isId}
          onSelectLoad={onSelectLoad}
        />
      </Plate>
    </div>
  );
}
