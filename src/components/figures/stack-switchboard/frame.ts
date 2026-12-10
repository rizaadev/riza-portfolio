import type { SwitchboardSnapshot } from './model';
import { shift } from './view';

export interface SwitchboardFrame {
  carriageTransform: string;
  probeTransform: string;
}

export function frameSwitchboard(snap: SwitchboardSnapshot): SwitchboardFrame {
  return {
    carriageTransform: shift(snap.x, 0),
    probeTransform: shift(0, snap.probeLift),
  };
}
