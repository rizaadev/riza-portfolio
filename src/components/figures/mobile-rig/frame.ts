import type { MobileRigSnapshot } from './model';
import { shiftZ } from './view';

export interface MobileRigFrame {
  toastTransform: string;
}

export function frameMobileRig(snap: MobileRigSnapshot): MobileRigFrame {
  return {
    toastTransform: shiftZ(snap.cardLift),
  };
}
