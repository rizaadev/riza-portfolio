import type { SwitchboardSnapshot } from './model';
import { shiftZ } from './view';

export interface SwitchboardFrame {
  webTransform: string;
  mobTransform: string;
  apiTransform: string;
  opsTransform: string;
}

export function frameSwitchboard(snap: SwitchboardSnapshot): SwitchboardFrame {
  const lift = 6;
  return {
    webTransform: shiftZ(snap.layer === 'frontend' ? lift : 0),
    mobTransform: shiftZ(snap.layer === 'mobile' ? lift : 0),
    apiTransform: shiftZ(snap.layer === 'backend' ? lift : 0),
    opsTransform: shiftZ(snap.layer === 'devops' ? lift : 0),
  };
}
