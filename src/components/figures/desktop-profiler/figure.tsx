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
        title={pick('Desktop SaaS & DevTools Simulation', 'Simulasi Aplikasi Desktop & DevTools')}
        hint={pick('Click screen or press 1 · 2 · 3', 'Klik layar atau tekan 1 · 2 · 3')}
        readout={initialReadout}
        keys={[
          { mark: 'lit', label: pick('Live desktop browser & pointer', 'Layar web desktop & kursor hidup') },
          { mark: 'raised', label: pick('Pro monitor · wireless keyboard · mouse', 'Monitor pro · keyboard · mouse') },
          { mark: 'dim', label: pick('Dashboard · Analytics · 60fps DevTools', 'Dashboard · Analitik · DevTools 60fps') },
        ]}
        caption={pick(
          'Click the desktop display to step through Live SaaS Dashboard, Core Web Vitals Analytics, and Chrome DevTools 60fps frame profiling.',
          'Klik layar desktop untuk melihat simulasi Dashboard SaaS, Analitik Core Web Vitals, dan profiler DevTools 60fps secara langsung.',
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
