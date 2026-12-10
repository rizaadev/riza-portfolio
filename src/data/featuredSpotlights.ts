export interface FeaturedSpotlightItem {
  readonly id: string;
  readonly studyId: string;
  readonly indexLabel: string;
  readonly eyebrow: string;
  readonly eyebrowId: string;
  readonly tabTitle: string;
  readonly tabTitleId: string;
  readonly tabCaption: string;
  readonly tabCaptionId: string;
  readonly headline: string;
  readonly headlineId: string;
  readonly description: string;
  readonly descriptionId: string;
  readonly accent: string;
  readonly badgeText: string;
  readonly endpoint: string;
  readonly metrics: readonly {
    readonly label: string;
    readonly value: string;
  }[];
  readonly previewKind: 'saas' | 'mobile' | 'editorial';
}

export const FEATURED_SPOTLIGHTS: readonly FeaturedSpotlightItem[] = [
  {
    id: 'spotlight-saas',
    studyId: 'ppdb-saas',
    indexLabel: '01',
    eyebrow: 'MULTI-TENANT WEB SAAS',
    eyebrowId: 'SAAS WEB MULTI-TENANT',
    tabTitle: 'SPMB / PMBM Platform',
    tabTitleId: 'Platform SPMB / PMBM',
    tabCaption: 'Go chi + React 19, isolated tenants & Caddy auto-TLS.',
    tabCaptionId: 'Go chi + React 19, isolasi tenant & auto-TLS Caddy.',
    headline: 'Multi-Tenant, isolated.',
    headlineId: 'Multi-Tenant, terisolasi.',
    description:
      'One Go + PostgreSQL + React engine serving institutional enrollment portals with custom domains, WhatsApp OTP auth, and presigned MinIO object uploads.',
    descriptionId:
      'Satu mesin Go + PostgreSQL + React untuk portal penerimaan multi-lembaga lengkap dengan domain kustom, autentikasi OTP WhatsApp, dan unggahan MinIO presigned.',
    accent: '#22D3EE',
    badgeText: '22ms P95 · Caddy Auto-TLS',
    endpoint: 'demo-spmb.rija.dev/platform',
    metrics: [
      { label: 'Core Stack', value: 'Go 1.24 + React' },
      { label: 'Isolation', value: 'Tenant RBAC' },
      { label: 'Storage', value: 'MinIO S3' },
    ],
    previewKind: 'saas',
  },
  {
    id: 'spotlight-mobile',
    studyId: 'aura-note-flutter',
    indexLabel: '02',
    eyebrow: 'CROSS-PLATFORM MOBILE',
    eyebrowId: 'MOBILE LINTAS-PLATFORM',
    tabTitle: 'Aura Note Flutter',
    tabTitleId: 'Aura Note Flutter',
    tabCaption: 'Local-first 60fps capture with background Firebase sync.',
    tabCaptionId: 'Pencatatan lokal 60fps dengan sinkronisasi Firebase latar.',
    headline: 'Native feel, one codebase.',
    headlineId: 'Rasa native, satu codebase.',
    description:
      'Distraction-free Dart & Flutter workspace engineered with optimistic local persistence and decoupled state controllers so every gesture stays locked at 60fps.',
    descriptionId:
      'Ruang catatan Flutter & Dart bebas distraksi dengan persistensi lokal optimis dan pemisahan state controller agar setiap gestur konsisten di 60fps.',
    accent: '#10B981',
    badgeText: '60fps · Impeller + Firebase',
    endpoint: 'github.com/rizaadev/Aura-Note',
    metrics: [
      { label: 'Engine', value: 'Flutter / Dart' },
      { label: 'Targets', value: 'iOS & Android' },
      { label: 'Sync Mode', value: 'Local-First' },
    ],
    previewKind: 'mobile',
  },
  {
    id: 'spotlight-editorial',
    studyId: 'tech-finance-news',
    indexLabel: '03',
    eyebrow: 'TYPED FULL-STACK WEB',
    eyebrowId: 'WEB FULL-STACK TYPED',
    tabTitle: 'Tech & Finance News',
    tabTitleId: 'Tech & Finance News',
    tabCaption: '100% TypeScript frontend & dedicated feed aggregation API.',
    tabCaptionId: '100% TypeScript frontend & API agregasi berita terpisah.',
    headline: 'Typed contracts, zero drift.',
    headlineId: 'Kontrak typed, tanpa drift.',
    description:
      'Editorial market & tech news platform decoupling a Vite TypeScript reading interface from a dedicated backend feed aggregator with strict schema validation.',
    descriptionId:
      'Platform berita teknologi & pasar yang memisahkan antarmuka baca Vite TypeScript dari layanan backend agregator feed dengan validasi skema ketat.',
    accent: '#38BDF8',
    badgeText: '100% TS · Strict API Layer',
    endpoint: 'github.com/rizaadev/Tech-and-Finance-News',
    metrics: [
      { label: 'Language', value: '100% TS' },
      { label: 'Boundary', value: 'Client + API' },
      { label: 'Delivery', value: 'Vite Edge' },
    ],
    previewKind: 'editorial',
  },
] as const;
