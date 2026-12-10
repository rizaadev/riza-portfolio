import { describe, expect, it, vi } from 'vitest';
import {
  CAPABILITIES,
  CASE_STUDIES,
  ENGINEERING_NOTES,
  EXPERIENCES,
  NAV_ITEMS,
  OPEN_SOURCE_REPOS,
  PROFILE,
} from '../data/portfolioData';
import { CASE_SEO_MAP, NOTE_SEO_MAP, resolveDynamicSeo } from '../data/seoMeta';
import { applySecurityHeaders, handleContactRequest } from '../../worker/index';
import {
  TIER_POSITIONS,
  createRigState,
  desiredGateLift,
  readoutOf,
  snapshotOf,
  stepRig,
  tierFromX,
} from '../components/figures/topology-rig/model';
import {
  PILLAR_WIDTHS,
  createCaliperState,
  pillarFromWidth,
  readoutCaliper,
  snapshotCaliper,
  stepCaliper,
} from '../components/figures/viewport-caliper/model';
import {
  PHASE_X,
  createBenchState,
  desiredBenchGate,
  phaseFromX,
  readoutBench,
  snapshotBench,
  stepBench,
} from '../components/figures/coding-bench/model';
import {
  createMobileRigState,
  readoutMobileRig,
  snapshotMobileRig,
  stepMobileRig,
} from '../components/figures/mobile-rig/model';
import {
  LOAD_LEVELS,
  createDesktopState,
  loadModeFromValue,
  readoutDesktop,
  snapshotDesktop,
  stepDesktop,
} from '../components/figures/desktop-profiler/model';
import {
  LAYER_X,
  createSwitchboardState,
  layerFromX,
  readoutSwitchboard,
  snapshotSwitchboard,
  stepSwitchboard,
} from '../components/figures/stack-switchboard/model';
import { FEATURED_SPOTLIGHTS } from '../data/featuredSpotlights';

describe('Portfolio data & bilingual integrity', () => {
  it('configures real contact channels for WhatsApp and email', () => {
    expect(PROFILE.email).toBe('rijalumami000@gmail.com');
    expect(PROFILE.emailHref).toBe('mailto:rijalumami000@gmail.com');
    expect(PROFILE.whatsappUrlBase).toBe('https://wa.me/62895323861966');
    expect(PROFILE.githubUrl).toBe('https://github.com/rizaadev');
  });

  it('has unique case study IDs, matching SEO entries, and complete ID/EN text', () => {
    const ids = new Set(CASE_STUDIES.map((study) => study.id));
    expect(ids.size).toBe(CASE_STUDIES.length);

    for (const study of CASE_STUDIES) {
      expect(CASE_SEO_MAP[study.id]).toBeDefined();
      expect(study.subtitle.trim().length).toBeGreaterThan(0);
      expect(study.subtitleId.trim().length).toBeGreaterThan(0);
      expect(study.summary.trim().length).toBeGreaterThan(0);
      expect(study.summaryId.trim().length).toBeGreaterThan(0);
      expect(study.githubUrl.startsWith('https://github.com/rizaadev/')).toBe(true);
      expect(study.beforeAfter.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('has complete interactive reader sections and SEO metadata for every engineering note', () => {
    for (const note of ENGINEERING_NOTES) {
      expect(NOTE_SEO_MAP[note.id]).toBeDefined();
      expect(note.sections.length).toBeGreaterThanOrEqual(2);
      expect(note.codeSnippet.code.trim().length).toBeGreaterThan(10);
      for (const sec of note.sections) {
        expect(sec.heading.trim().length).toBeGreaterThan(0);
        expect(sec.headingId.trim().length).toBeGreaterThan(0);
        expect(sec.body.trim().length).toBeGreaterThan(0);
        expect(sec.bodyId.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('keeps bilingual labels populated for navigation, capabilities, repos, and experience', () => {
    for (const nav of NAV_ITEMS) {
      expect(nav.label.trim().length).toBeGreaterThan(0);
      expect(nav.labelId.trim().length).toBeGreaterThan(0);
    }
    for (const cap of CAPABILITIES) {
      expect(cap.titleId.trim().length).toBeGreaterThan(0);
      expect(cap.deliverablesId.length).toBe(cap.deliverables.length);
    }
    for (const repo of OPEN_SOURCE_REPOS) {
      expect(repo.url.startsWith('https://github.com/rizaadev/')).toBe(true);
      expect(repo.summaryId.trim().length).toBeGreaterThan(0);
    }
    for (const exp of EXPERIENCES) {
      expect(exp.summaryId.trim().length).toBeGreaterThan(0);
      expect(exp.highlightsId.length).toBe(exp.highlights.length);
    }
  });
});

describe('Dynamic Edge SEO resolver', () => {
  it('resolves case study metadata for ?case=<id>', () => {
    const seo = resolveDynamicSeo(new URLSearchParams('case=ppdb-saas'));
    expect(seo.title).toContain('SPMB / PMBM Multi-Tenant SaaS');
    expect(seo.pathQuery).toBe('?case=ppdb-saas');
  });

  it('resolves engineering note metadata for ?note=<id>', () => {
    const seo = resolveDynamicSeo(new URLSearchParams('note=note-presigned'));
    expect(seo.title).toContain('Direct-to-MinIO');
    expect(seo.pathQuery).toBe('?note=note-presigned');
  });

  it('falls back to locale-specific default metadata for unknown IDs', () => {
    const idSeo = resolveDynamicSeo(new URLSearchParams('case=non-existent&lang=id'));
    expect(idSeo.title).toContain('Developer Web & Mobile');
    const enSeo = resolveDynamicSeo(new URLSearchParams(''));
    expect(enSeo.title).toContain('Software Engineer');
  });
});

describe('Cloudflare Worker /api/contact & security headers', () => {
  it('rejects non-POST methods with 405', async () => {
    const req = new Request('https://rija-portfolio.rizaa.workers.dev/api/contact', {
      method: 'GET',
    });
    const res = await handleContactRequest(req, {});
    expect(res.status).toBe(405);
    expect(res.headers.get('X-Content-Type-Options')).toBe('nosniff');
  });

  it('rejects non-JSON content types with 415', async () => {
    const req = new Request('https://rija-portfolio.rizaa.workers.dev/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: 'hello',
    });
    const res = await handleContactRequest(req, {});
    expect(res.status).toBe(415);
  });

  it('rejects oversized payloads with 413', async () => {
    const req = new Request('https://rija-portfolio.rizaa.workers.dev/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scope: 'Web', timeline: '1-3 Months', note: 'x'.repeat(9000) }),
    });
    const res = await handleContactRequest(req, {});
    expect(res.status).toBe(413);
  });

  it('validates contact or note presence', async () => {
    const req = new Request('https://rija-portfolio.rizaa.workers.dev/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scope: 'Web Full-Stack', timeline: '1-3 Bulan' }),
    });
    const res = await handleContactRequest(req, {});
    expect(res.status).toBe(400);
  });

  it('silently accepts honeypot spam without logging', async () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const req = new Request('https://rija-portfolio.rizaa.workers.dev/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scope: 'Web',
        timeline: 'Now',
        contact: 'bot@spam.example',
        website: 'https://spam.example',
      }),
    });
    const res = await handleContactRequest(req, {});
    expect(res.status).toBe(200);
    expect(logSpy).not.toHaveBeenCalled();
    logSpy.mockRestore();
  });

  it('accepts valid briefs with a generated briefId and structured JSON log', async () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const req = new Request('https://rija-portfolio.rizaa.workers.dev/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scope: 'Full-Stack Web / SaaS',
        timeline: '1-3 Months',
        name: 'Nadia',
        contact: 'nadia@example.com',
        note: 'Need a multi-tenant Go + React dashboard',
      }),
    });
    const res = await handleContactRequest(req, {});
    const data = (await res.json()) as { ok: boolean; briefId: string };
    expect(res.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(data.briefId).toMatch(/^brf_/);
    expect(logSpy).toHaveBeenCalledOnce();
    logSpy.mockRestore();
  });

  it('attaches production security headers', () => {
    const secured = applySecurityHeaders(new Response('ok'));
    expect(secured.headers.get('X-Frame-Options')).toBe('DENY');
    expect(secured.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(secured.headers.get('Referrer-Policy')).toBe('strict-origin-when-cross-origin');
  });
});

describe('Topology Rig Anatomy physics model', () => {
  it('classifies shuttle track coordinates into the right tiers', () => {
    expect(tierFromX(TIER_POSITIONS.client)).toBe('client');
    expect(tierFromX(TIER_POSITIONS.edge)).toBe('edge');
    expect(tierFromX(TIER_POSITIONS.core)).toBe('core');
  });

  it('opens the Edge Zod gate only while the shuttle traverses Tier 02', () => {
    expect(desiredGateLift(TIER_POSITIONS.edge)).toBeCloseTo(15, 2);
    expect(desiredGateLift(TIER_POSITIONS.client)).toBe(0);
    expect(desiredGateLift(TIER_POSITIONS.core)).toBe(0);
  });

  it('converges spring state to Core and produces honest bilingual readouts', () => {
    const state = createRigState('client');
    let settled = false;
    for (let i = 0; i < 120; i++) {
      settled = stepRig(state, TIER_POSITIONS.core, 1 / 60, false);
    }
    expect(settled).toBe(true);
    const snap = snapshotOf(state);
    expect(snap.tier).toBe('core');
    expect(snap.coreCompress).toBeGreaterThan(0.5);
    expect(snap.latencyMs).toBeCloseTo(18, 1);
    expect(readoutOf(snap, true)).toContain('T03 INTI');
    expect(readoutOf(snap, false)).toContain('T03 CORE');
  });
});

describe('Expanded Anatomy physics models (Fig 03–Fig 07)', () => {
  it('registers all 10 chapters including Craft Lab in NAV_ITEMS', () => {
    expect(NAV_ITEMS.length).toBe(10);
    expect(NAV_ITEMS.some((item) => item.id === 'lab' && item.code === '06')).toBe(true);
  });

  it('converges Fig 03 Viewport Caliper across Mobile, Adaptive, and Desktop widths', () => {
    expect(pillarFromWidth(390)).toBe('mobile');
    expect(pillarFromWidth(840)).toBe('systems');
    expect(pillarFromWidth(1440)).toBe('web');

    const state = createCaliperState('web');
    let settled = false;
    for (let i = 0; i < 140; i++) settled = stepCaliper(state, PILLAR_WIDTHS.mobile, 1 / 60, false);
    expect(settled).toBe(true);
    const snap = snapshotCaliper(state);
    expect(snap.columns).toBe(1);
    expect(readoutCaliper(snap, true)).toContain('390 px');
  });

  it('reveals live coding lines and reaches 76 kB gzip on Edge Deploy scenario', () => {
    expect(phaseFromX(PHASE_X.edit)).toBe('edit');
    expect(phaseFromX(PHASE_X.deploy)).toBe('deploy');
    expect(desiredBenchGate(PHASE_X.verify)).toBeCloseTo(14, 2);
    expect(desiredBenchGate(PHASE_X.deploy)).toBe(0);

    const state = createBenchState('deploy');
    for (let i = 0; i < 140; i++) stepBench(state, 1, 1 / 60, false);
    const snap = snapshotBench(state, 'deploy');
    expect(snap.bundleKb).toBe(76);
    expect(snap.previewReady).toBe(true);
    expect(readoutBench(snap, false)).toContain('76 kB');
  });

  it('separates Fig 05 Mobile Rig layers and tracks Offline WAL queue honestly', () => {
    const state = createMobileRigState(0, true);
    for (let i = 0; i < 120; i++) stepMobileRig(state, 1, false, 1 / 60, false);
    const snap = snapshotMobileRig(state, false);
    expect(snap.topLift).toBeCloseTo(35, 1);
    expect(snap.queuedOps).toBeGreaterThan(0);
    expect(readoutMobileRig(snap, true)).toContain('OFFLINE');
  });

  it('keeps Fig 06 Desktop Profiler frame budget strictly below 16.6ms across workloads', () => {
    expect(loadModeFromValue(LOAD_LEVELS.idle)).toBe('idle');
    expect(loadModeFromValue(LOAD_LEVELS.stress)).toBe('stress');

    const state = createDesktopState('idle');
    for (let i = 0; i < 120; i++) stepDesktop(state, LOAD_LEVELS.stress, 1 / 60, false);
    const snap = snapshotDesktop(state);
    expect(snap.frameMs).toBeLessThan(16.6);
    expect(readoutDesktop(snap, true)).toContain('60FPS');
  });

  it('locks Fig 07 Delivery Switchboard onto all 4 stack bays', () => {
    expect(layerFromX(LAYER_X.frontend)).toBe('frontend');
    expect(layerFromX(LAYER_X.devops)).toBe('devops');

    const state = createSwitchboardState('frontend');
    for (let i = 0; i < 140; i++) stepSwitchboard(state, LAYER_X.backend, 1 / 60, false);
    const snap = snapshotSwitchboard(state);
    expect(snap.layer).toBe('backend');
    expect(snap.probeLift).toBeGreaterThan(3);
    expect(readoutSwitchboard(snap, 'Go 1.24', false)).toContain('L03 BACKEND');
  });
});

describe('Editorial FeaturedShowcaseFrame spotlights', () => {
  it('links all 3 spotlights to valid CASE_STUDIES IDs with complete bilingual text', () => {
    const validIds = new Set(CASE_STUDIES.map((study) => study.id));
    expect(FEATURED_SPOTLIGHTS).toHaveLength(3);

    for (const spotlight of FEATURED_SPOTLIGHTS) {
      expect(validIds.has(spotlight.studyId)).toBe(true);
      expect(spotlight.tabTitle.trim().length).toBeGreaterThan(0);
      expect(spotlight.tabTitleId.trim().length).toBeGreaterThan(0);
      expect(spotlight.tabCaption.trim().length).toBeGreaterThan(0);
      expect(spotlight.tabCaptionId.trim().length).toBeGreaterThan(0);
      expect(spotlight.headline.trim().length).toBeGreaterThan(0);
      expect(spotlight.headlineId.trim().length).toBeGreaterThan(0);
      expect(spotlight.description.trim().length).toBeGreaterThan(0);
      expect(spotlight.descriptionId.trim().length).toBeGreaterThan(0);
      expect(spotlight.metrics).toHaveLength(3);
    }
  });
});
