import type { DesktopSnapshot } from './model';

export interface DesktopFrame {
  cursorTransform: string;
}

const tenth = (v: number) => Math.round(v * 10) / 10;

export function frameDesktop(snap: DesktopSnapshot): DesktopFrame {
  return {
    cursorTransform: `translate(${tenth(snap.cursorX)} ${tenth(snap.cursorY)})`,
  };
}
