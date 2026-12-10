import type { BenchSnapshot } from './model';
import { shiftZ } from './view';

export interface BenchFrame {
  keyTransform: string;
  previewBadgeTransform: string;
}

export function frameBench(snap: BenchSnapshot): BenchFrame {
  return {
    keyTransform: shiftZ(-snap.keyDepress),
    previewBadgeTransform: shiftZ(snap.previewLift),
  };
}
