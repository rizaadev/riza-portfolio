import type { CaliperSnapshot } from './model';
import { shiftZ } from './view';

export interface CaliperFrame {
  deskTransform: string;
  tabTransform: string;
  mobTransform: string;
}

export function frameCaliper(snap: CaliperSnapshot): CaliperFrame {
  return {
    deskTransform: shiftZ(snap.pillar === 'web' ? 5 : 0),
    tabTransform: shiftZ(snap.pillar === 'systems' ? 5 : 0),
    mobTransform: shiftZ(snap.pillar === 'mobile' ? 5 : 0),
  };
}
