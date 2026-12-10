import { cylinder, haloOf, slabOf, type Plan } from '../../iso/iso-kit';
import { ISLAND_X, P, at } from './view';

const solid = (plan: Plan, z: number, h: number, steps = 5, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 32) => cylinder(cx, cy, r, z, h, P, steps);

const padAt = (cx: number): Plan => ({ x: cx - 38, y: -32, w: 76, d: 64, r: 7 });

export const CLOUD_ARCH_ART = {
  // 4 floating architectural platforms (NO unified slab or ruler!)
  halos: [ISLAND_X.frontend, ISLAND_X.mobile, ISLAND_X.backend, ISLAND_X.devops].map((cx) =>
    haloOf(padAt(cx), 0, 2, P),
  ),
  platforms: [ISLAND_X.frontend, ISLAND_X.mobile, ISLAND_X.backend, ISLAND_X.devops].map((cx) =>
    solid(padAt(cx), 4, 6, 6, 0.8),
  ),

  // Node 01: Browser Window Display on Platform 1
  webScreen: solid({ x: ISLAND_X.frontend - 31, y: -2, w: 62, d: 8, r: 2.5 }, 14, 65, 5, 0.7),
  webStand: solid({ x: ISLAND_X.frontend - 12, y: -6, w: 24, d: 14, r: 2 }, 10, 4.5, 4, 0.3),

  // Node 02: Dual Upright Mobile Phones on Platform 2
  mobBackPhone: solid({ x: ISLAND_X.mobile + 2, y: -16, w: 28, d: 7, r: 2.5 }, 14, 62, 5, 0.6),
  mobFrontPhone: solid({ x: ISLAND_X.mobile - 18, y: 2, w: 34, d: 8, r: 3 }, 14, 66, 5, 0.7),

  // Node 03: Tall 4U Server Rack Tower + PostgreSQL Cylinder on Platform 3
  rackBody: solid({ x: ISLAND_X.backend - 27, y: -12, w: 46, d: 24, r: 2.5 }, 10, 82, 5, 0.8),
  dbTier1: cyl(ISLAND_X.backend + 22, -16, 13, 10, 14, 32),
  dbTier2: cyl(ISLAND_X.backend + 22, -16, 13, 25.5, 14, 32),
  dbTier3: cyl(ISLAND_X.backend + 22, -16, 13, 41, 14, 32),

  // Node 04: Cloudflare Global Edge Gateway Tower + Telemetry Beacon on Platform 4
  edgeTower: solid({ x: ISLAND_X.devops - 25, y: -10, w: 50, d: 18, r: 3 }, 10, 70, 5, 0.8),
  edgeAntennaL: cyl(ISLAND_X.devops - 10, -2, 2.2, 80, 16, 16),
  edgeAntennaR: cyl(ISLAND_X.devops + 10, -2, 2.2, 80, 12, 16),
  edgeBeacon: cyl(ISLAND_X.devops - 10, -2, 4.2, 96, 4.5, 20),

  // Glowing animated fiber-optic conduits linking the 4 infrastructure islands
  links: [
    { from: at([ISLAND_X.frontend + 38, 0, 8]), to: at([ISLAND_X.mobile - 38, 0, 8]) },
    { from: at([ISLAND_X.mobile + 38, 0, 8]), to: at([ISLAND_X.backend - 38, 0, 8]) },
    { from: at([ISLAND_X.backend + 38, 0, 8]), to: at([ISLAND_X.devops - 38, 0, 8]) },
  ],
};
