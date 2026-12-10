import type {
  BrandMockAsset,
  BrandSwatch,
  BrandTypeSpecimen,
  CapabilityPillar,
  CaseStudy,
  CollaborationGuarantee,
  CredentialEntry,
  DeveloperEthosPillar,
  EngineeringNote,
  ExperienceEntry,
  HeroViewportSpec,
  ManifestoPillar,
  NavItem,
  OpenSourceRepo,
  ProfileInfo,
  StackNode,
  TechTickerItem,
} from '../types/portfolio';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'hero', code: '01', label: 'Overview', labelId: 'Beranda' },
  { id: 'manifesto', code: '02', label: 'Architecture', labelId: 'Arsitektur' },
  { id: 'identity', code: '03', label: 'Identity', labelId: 'Identitas' },
  { id: 'projects', code: '04', label: 'Case Studies', labelId: 'Studi Kasus' },
  { id: 'capabilities', code: '05', label: 'Capabilities', labelId: 'Kapabilitas' },
  { id: 'lab', code: '06', label: 'Lab', labelId: 'Lab' },
  { id: 'stack', code: '07', label: 'Stack', labelId: 'Teknologi' },
  { id: 'opensource', code: '08', label: 'Open Source', labelId: 'Open Source' },
  { id: 'experience', code: '09', label: 'Experience', labelId: 'Pengalaman' },
  { id: 'contact', code: '10', label: 'Contact', labelId: 'Kontak' },
] as const;

export const PROFILE: ProfileInfo = {
  name: 'Rija',
  fullName: 'Rijal Umami',
  brandMark: 'rija.dev',
  githubHandle: '@rizaadev',
  role: 'Software Engineer • Web & Mobile Developer',
  roleId: 'Software Engineer • Web & Mobile Developer',
  availability: 'Available for Product Engineering & Advisory',
  availabilityId: 'Terbuka untuk Product Engineering & Kolaborasi',
  location: 'Lampung, Indonesia (UTC+7 / WIB)',
  email: 'rijalumami000@gmail.com',
  emailHref: 'mailto:rijalumami000@gmail.com',
  whatsappUrlBase: 'https://wa.me/62895323861966',
  whatsappNumber: '+62 895-3238-61966',
  githubUrl: 'https://github.com/rizaadev',
  linkedinUrl: 'https://www.linkedin.com/in/rija-dev',
  cvUrl: '/CV-Rijal-Umami.pdf',
  cvFilename: 'CV-Rijal-Umami.pdf',
  headline: 'Engineering tactile web platforms and cross-platform mobile software.',
  subheadline:
    'I am Rijal Umami — architecting scalable full-stack web applications in Go & TypeScript, cross-platform Flutter & React Native mobile apps, and high-craft UI systems built for real-world clarity.',
  subheadlineId:
    'Saya Rijal Umami — merancang aplikasi web full-stack modern dengan Go & TypeScript, aplikasi mobile lintas-platform Flutter & React Native, serta sistem UI presisi yang tangguh untuk skala produksi.',
  stats: [
    { value: '14+', label: 'Public GitHub Builds', labelId: 'Repositori Publik GitHub' },
    { value: 'Go + TS', label: 'Web & Backend Core', labelId: 'Inti Web & Backend' },
    { value: 'Flutter', label: 'Cross-Platform Mobile', labelId: 'Mobile Lintas-Platform' },
  ],
  manifestoIntro:
    'Modern software breaks down when web interfaces, mobile apps, and backend contracts evolve in separate silos. I engineer interface craft, multi-tenant data models, and deployment pipelines as one unified system.',
  manifestoIntroId:
    'Perangkat lunak modern sering rapuh ketika antarmuka web, aplikasi mobile, dan kontrak backend berkembang terpisah. Saya merancang antarmuka, arsitektur data multi-tenant, dan alur rilis sebagai satu kesatuan sistem.',
  engineeringFocusAreas: [
    'Full-Stack Web & Multi-Tenant SaaS (Go, React 19, TypeScript, PostgreSQL)',
    'Cross-Platform Mobile Apps (Flutter, Dart, React Native / Expo, Firebase)',
    'Design Systems, Motion Craft & Core Web Vitals Optimization',
    'Presigned Object Storage (S3/MinIO), Automated Testing & Edge Deployment',
  ],
  engineeringFocusAreasId: [
    'Web Full-Stack & SaaS Multi-Tenant (Go, React 19, TypeScript, PostgreSQL)',
    'Aplikasi Mobile Lintas-Platform (Flutter, Dart, React Native / Expo, Firebase)',
    'Design System, Animasi Halus 60fps & Optimasi Core Web Vitals',
    'Object Storage Presigned (S3/MinIO), Pengujian Otomatis & Deployment Modern',
  ],
};

export const HERO_VIEWPORTS: readonly HeroViewportSpec[] = [
  {
    id: 'web',
    label: 'Web SaaS',
    badge: 'Go + React Multi-Tenant',
    webTitle: 'SPMB / PMBM Platform Console',
    webEndpoint: 'https://platform.spmb.rija.dev/tenants',
    webLatency: '22ms API',
    webMetrics: [
      { label: 'Tenants', value: 'Isolated' },
      { label: 'Auth Flow', value: 'WA OTP' },
      { label: 'Storage', value: 'S3 / MinIO' },
    ],
    mobileTitle: 'Parent Wizard (/app)',
    mobileSubtitle: '6-step registration • Leaflet domicile pin & doc upload',
    mobileStatus: 'Tenant Verified',
    apiMethod: 'GET',
    apiPath: '/api/v1/platform/tenants?mode=spmb',
    apiPayloadLines: [
      '{ "tenantSlug": "demo-spmb", "terminology": "spmb",',
      '  "tlsOnDemand": true, "storage": "presigned-s3",',
      '  "roles": ["superadmin", "panitia", "bendahara"] }',
    ],
    contractFilename: 'tenant.contract.ts',
    contractSnippet: `export interface TenantResolution {
  slug: string;
  mode: 'spmb' | 'pmbm' | 'mandiri';
  customDomainVerified: boolean;
  themePrimary: string;
}`,
  },
  {
    id: 'mobile',
    label: 'Mobile App',
    badge: 'Flutter + Firebase',
    webTitle: 'Aura Note & Mobile Utilities',
    webEndpoint: 'github.com/rizaadev/Aura-Note',
    webLatency: '60fps UI',
    webMetrics: [
      { label: 'Runtime', value: 'Flutter' },
      { label: 'Sync Layer', value: 'Firebase' },
      { label: 'Targets', value: 'iOS / And' },
    ],
    mobileTitle: 'Aura Note Workspace',
    mobileSubtitle: 'Instant offline capture • Clean Flutter gestures',
    mobileStatus: 'Synced Locally',
    apiMethod: 'POST',
    apiPath: '/v1/notes/sync-batch',
    apiPayloadLines: [
      '{ "client": "flutter-android-ios",',
      '  "offlineQueue": 6, "conflictFree": true,',
      '  "syncEngine": "firebase-realtime" }',
    ],
    contractFilename: 'note_sync.dart',
    contractSnippet: `class NoteDelta {
  const NoteDelta({
    required this.id,
    required this.updatedAtUtc,
    required this.checksum,
  });
  final String id;
  final DateTime updatedAtUtc;
  final String checksum;
}`,
  },
  {
    id: 'api',
    label: 'Edge & API',
    badge: 'Typed Contracts',
    webTitle: 'Go chi + pgx Service Layer',
    webEndpoint: 'https://api.rija.dev/internal/tls/verify',
    webLatency: '18ms P95',
    webMetrics: [
      { label: 'Router', value: 'Go chi' },
      { label: 'Database', value: 'pgx Pool' },
      { label: 'TLS', value: 'Caddy Auto' },
    ],
    mobileTitle: 'Client API Consumer',
    mobileSubtitle: 'Shared RBAC tokens across Web SPA & Flutter',
    mobileStatus: 'JWT + Refresh',
    apiMethod: 'GET',
    apiPath: '/internal/tls/verify?domain=school.example.id',
    apiPayloadLines: [
      '{ "domain": "school.example.id", "allowed": true,',
      '  "tenantId": "tn_01j8x", "certIssuer": "caddy-ondemand",',
      '  "isolation": "strict-row-level" }',
    ],
    contractFilename: 'tls_verify.go',
    contractSnippet: `func (h *Handler) VerifyTenantDomain(
  w http.ResponseWriter, r *http.Request,
) {
  domain := strings.TrimSpace(r.URL.Query().Get("domain"))
  if !h.tenants.IsVerifiedDomain(r.Context(), domain) {
    w.WriteHeader(http.StatusForbidden)
    return
  }
  w.WriteHeader(http.StatusOK)
}`,
  },
] as const;

export const TECH_TICKER: readonly TechTickerItem[] = [
  { name: 'Go (chi + pgx)', category: 'Backend' },
  { name: 'TypeScript 5.8', category: 'Language' },
  { name: 'React 19', category: 'Web UI' },
  { name: 'Flutter & Dart', category: 'Mobile' },
  { name: 'React Native & Expo', category: 'Mobile' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MinIO & S3', category: 'Object Storage' },
  { name: 'Caddy On-Demand TLS', category: 'Infra' },
  { name: 'Tailwind CSS v4', category: 'Design System' },
  { name: 'GSAP & Motion', category: 'Choreography' },
  { name: 'Firebase', category: 'Mobile Cloud' },
  { name: 'Python & Automation', category: 'Scripting' },
] as const;

export const MANIFESTO_PILLARS: readonly ManifestoPillar[] = [
  {
    id: 'end-to-end-types',
    index: '01',
    title: 'Shared Contracts from Database to Device',
    titleId: 'Kontrak Terstruktur dari Database ke Perangkat',
    summary:
      'Every Go API handler, PostgreSQL schema, and TypeScript/Dart client shares strict domain contracts so breaking mismatches are caught early.',
    summaryId:
      'Setiap handler API Go, skema PostgreSQL, dan klien TypeScript/Dart berbagi kontrak domain yang ketat agar bug integrasi tertangkap sejak awal.',
    metric: 'Strict API & Schema Parity',
    accent: '#22D3EE',
  },
  {
    id: 'offline-resilience',
    index: '02',
    title: 'Real-World Mobile & Network Resilience',
    titleId: 'Tangguh di Kondisi Jaringan Nyata',
    summary:
      'Flutter apps and web registration flows handle client-side media compression, presigned uploads, and local state persistence without stalling users.',
    summaryId:
      'Aplikasi Flutter dan alur pendaftaran web dilengkapi kompresi klien, presigned upload, serta penyimpanan lokal agar tetap mulus saat sinyal terbatas.',
    metric: 'Client-First Responsiveness',
    accent: '#10B981',
  },
  {
    id: 'performance-budget',
    index: '03',
    title: 'Measured Frame & Bundle Discipline',
    titleId: 'Disiplin Frame 60fps & Ukuran Bundle',
    summary:
      'Animations stay on GPU-composited transforms, images compile to lightweight WebP, and bundles are split cleanly for fast interactive loads.',
    summaryId:
      'Animasi berjalan di properti GPU, aset gambar terkompresi ke WebP ringan, dan bundle dipecah rapi demi waktu muat instan.',
    metric: '60fps + WebP Optimized',
    accent: '#06B6D4',
  },
  {
    id: 'design-systems',
    index: '04',
    title: 'Accessible Multi-Platform Design Systems',
    titleId: 'Design System Aksesibel Lintas-Platform',
    summary:
      'Semantic color tokens, readable typography scales, keyboard focus traps, and reduced-motion parity built into every component by default.',
    summaryId:
      'Token warna semantik, skala tipografi presisi, focus trap keyboard, serta dukungan reduced-motion hadir bawaan di setiap komponen.',
    metric: 'WCAG AA Accessible Craft',
    accent: '#FF6B4A',
  },
] as const;

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: 'ppdb-saas',
    code: 'CASE // 01',
    title: 'SPMB / PMBM SaaS',
    subtitle: 'Multi-Tenant Admissions Platform for Schools & Pesantren',
    subtitleId: 'Platform SaaS Multi-Tenant Penerimaan Murid & Santri Baru',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    categoryLabelId: 'Web Full-Stack',
    year: '2026',
    role: 'Full-Stack & Systems Architect',
    roleId: 'Arsitek Full-Stack & Sistem',
    githubUrl: 'https://github.com/rizaadev/ppdb',
    platformTags: ['Multi-Tenant SaaS', 'Go + PostgreSQL', 'React TS', 'Caddy TLS'],
    stack: ['Go (chi + pgx)', 'PostgreSQL', 'React + TypeScript', 'Vite', 'MinIO / S3', 'Caddy'],
    heroMetric: 'Multi-Tenant',
    heroMetricLabel: 'Host/subdomain isolation + On-Demand TLS',
    heroMetricLabelId: 'Isolasi subdomain & On-Demand TLS otomatis',
    summary:
      'End-to-end multi-tenant SaaS supporting SPMB Sekolah, PMBM Madrasah, and Mandiri/Pondok Pesantren workflows — featuring a platform superadmin console (/platform), adaptive institution theming, WhatsApp OTP auth, and a 6-step parent registration wizard.',
    summaryId:
      'Platform SaaS multi-tenant end-to-end untuk SPMB Sekolah, PMBM Madrasah, dan Yayasan/Pondok Pesantren — dilengkapi konsol superadmin (/platform), tema adaptif per lembaga, autentikasi OTP WhatsApp, serta wizard pendaftaran 6 langkah.',
    architectureNotes: [
      'Host/subdomain and X-Tenant-Slug resolution isolates institutional data, terminology (SPMB/PMBM/Mandiri), and branding themes cleanly.',
      'Integrated Caddy On-Demand TLS verification endpoint (/internal/tls/verify) to issue SSL certificates safely for custom institutional domains.',
      'Offloaded document uploads to S3/MinIO presigned URLs with client-side image compression plus interactive Leaflet/OSM domicile pinning.',
    ],
    architectureNotesId: [
      'Resolusi tenant berbasis subdomain dan header X-Tenant-Slug mengisolasi data, terminologi (SPMB/PMBM/Mandiri), serta tema warna tiap lembaga.',
      'Endpoint verifikasi Caddy On-Demand TLS (/internal/tls/verify) menjaga penerbitan sertifikat SSL domain kustom secara aman dan otomatis.',
      'Unggah berkas dialihkan lewat presigned URL S3/MinIO dengan kompresi sisi klien serta penandaan koordinat domisili berbasis Leaflet/OSM.',
    ],
    outcomes: [
      'Unified superadmin onboarding (/platform), parent portal (/app), and role-based committee workspace (/admin) in one cohesive codebase.',
      'Direct generation of registration cards and acceptance letters inside the parent dashboard with RBAC & refresh-token sessions.',
      'Automated Vitest frontend verification paired with strongly typed Go (chi + pgx) backend services.',
    ],
    outcomesId: [
      'Menyatukan konsol superadmin (/platform), portal pendaftar (/app), dan workspace panitia berbasis peran (/admin) dalam satu arsitektur rapi.',
      'Cetak kartu pendaftaran dan surat keterangan hasil seleksi langsung dari dashboard dengan sesi RBAC & refresh token.',
      'Pengujian frontend otomatis dengan Vitest berpadu layanan backend Go (chi + pgx) yang cepat dan efisien.',
    ],
    tradeOff: {
      problem: 'Schools, madrasahs, and pesantrens share core enrollment flows yet require distinct terminology, domains, and isolated data.',
      problemId: 'Sekolah, madrasah, dan pesantren memiliki alur pendaftaran serupa namun butuh terminologi, domain kustom, dan isolasi data berbeda.',
      constraint: 'Deploying separate server instances per institution creates high maintenance cost and slow onboarding.',
      constraintId: 'Deploy server terpisah untuk setiap lembaga memicu biaya pemeliharaan tinggi dan proses onboarding yang lambat.',
      decision: 'Built a single Go + PostgreSQL multi-tenant architecture with middleware slug resolution, Caddy On-Demand TLS, and presigned MinIO uploads.',
      decisionId: 'Membangun arsitektur multi-tenant Go + PostgreSQL dengan resolusi slug middleware, Caddy On-Demand TLS, dan unggah presigned MinIO.',
      result: 'New institutions onboard from /platform in minutes with isolated branding, custom HTTPS domains, and zero proxy file-upload bottlenecks.',
      resultId: 'Lembaga baru dapat onboarding lewat /platform dalam hitungan menit dengan branding terisolasi, HTTPS otomatis, dan unggah berkas anti-bottleneck.',
    },
    beforeAfter: [
      {
        label: 'Institution Onboarding Flow',
        labelId: 'Alur Onboarding Lembaga Baru',
        beforeLabel: 'Manual Deploy',
        afterLabel: '/platform Self-Serve',
        beforePct: 88,
        afterPct: 16,
        improvementTag: 'Multi-Tenant Automated',
      },
      {
        label: 'Document Upload Server Load',
        labelId: 'Beban Server Unggah Berkas',
        beforeLabel: 'App Proxy Buffer',
        afterLabel: 'Presigned S3/MinIO',
        beforePct: 82,
        afterPct: 18,
        improvementTag: 'Direct-to-Object Storage',
      },
    ],
    codeSnippet: {
      filename: 'internal/tenant/middleware.go',
      language: 'Go',
      summary: 'Tenant resolution middleware supporting custom host domains and X-Tenant-Slug headers.',
      summaryId: 'Middleware resolusi tenant untuk dukungan domain kustom dan header X-Tenant-Slug.',
      code: `func ResolveTenant(store TenantRepository) func(http.Handler) http.Handler {
  return func(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
      slug := r.Header.Get("X-Tenant-Slug")
      tenant, err := store.FindByHostOrSlug(r.Context(), r.Host, slug)
      if err != nil {
        http.Error(w, "tenant_not_found", http.StatusNotFound)
        return
      }
      ctx := WithTenant(r.Context(), tenant)
      next.ServeHTTP(w, r.WithContext(ctx))
    })
  }
}`,
    },
    accent: '#22D3EE',
    surfaceTint: 'rgba(34, 211, 238, 0.12)',
    mockup: {
      appName: 'SPMB / PMBM Console',
      domain: 'platform.spmb.rija.dev',
      statusLabel: 'Multi-Tenant Live',
      accentColor: '#22D3EE',
      kpis: [
        { label: 'Modes', value: '3 Tracks', delta: 'SPMB/PMBM' },
        { label: 'Wizard', value: '6 Steps', delta: 'Dapodik/EMIS' },
        { label: 'Storage', value: 'MinIO S3', delta: 'Presigned' },
      ],
      modules: [
        { title: 'Superadmin Console (/platform)', subtitle: 'Tenant onboarding & custom domain TLS', state: 'Active' },
        { title: 'Parent Wizard (/app)', subtitle: 'WA OTP, Leaflet pin & document upload', state: '6 Steps' },
        { title: 'Committee Workspace (/admin)', subtitle: 'Panitia, Bendahara & Penguji RBAC', state: 'Verified' },
      ],
      mobileScreenTitle: 'Pendaftaran Murid Baru',
      mobileActionLabel: 'Kirim Formulir Final',
      architectureFlow: ['Caddy TLS', 'Go chi + pgx', 'PostgreSQL + S3'],
    },
  },
  {
    id: 'aura-note-flutter',
    code: 'CASE // 02',
    title: 'Aura Note',
    subtitle: 'Cross-Platform Flutter Notes & Firebase Sync Workspace',
    subtitleId: 'Aplikasi Catatan Mobile Lintas-Platform Flutter & Firebase',
    category: 'mobile',
    categoryLabel: 'Mobile Apps',
    categoryLabelId: 'Aplikasi Mobile',
    year: '2026',
    role: 'Mobile Software Engineer',
    roleId: 'Mobile Software Engineer',
    githubUrl: 'https://github.com/rizaadev/Aura-Note',
    platformTags: ['Flutter', 'Dart', 'Firebase', 'iOS & Android'],
    stack: ['Flutter', 'Dart', 'Firebase', 'Material 3', 'Local Persistence'],
    heroMetric: '60 fps',
    heroMetricLabel: 'Fluid native-feel mobile note capture',
    heroMetricLabelId: 'Interaksi catatan mobile halus 60fps',
    summary:
      'Designed and built a distraction-free cross-platform mobile notes workspace in Flutter and Firebase, prioritizing instant capture ergonomics, clean visual hierarchy, and dependable sync between Android and iOS devices.',
    summaryId:
      'Merancang dan membangun aplikasi catatan lintas-platform dengan Flutter dan Firebase yang bebas distraksi, mengutamakan kecepatan pencatatan, hierarki visual bersih, serta sinkronisasi mulus Android & iOS.',
    architectureNotes: [
      'Structured clean Flutter widget composition separating state controllers from presentation layers for predictable rebuild budgets.',
      'Integrated Firebase backend services (`firebase.json`) to synchronize user notes across sessions without blocking local editing.',
      'Calibrated touch ergonomics, readable typography, and calm dark/light visual clarity for daily one-handed mobile use.',
    ],
    architectureNotesId: [
      'Menyusun arsitektur widget Flutter yang memisahkan state controller dari layer tampilan agar rebuild tetap hemat performa.',
      'Mengintegrasikan layanan Firebase untuk sinkronisasi catatan lintas sesi tanpa menghambat penulisan lokal.',
      'Menyelaraskan ergonomi sentuhan, keterbacaan tipografi, dan hierarki visual untuk penggunaan mobile harian satu tangan.',
    ],
    outcomes: [
      'Single Dart codebase cleanly targeting both Android and iOS platforms with consistent native feel.',
      'Zero jank scrolling and instant editor launch focused on fast thought capture.',
      'Published open-source repository structure ready for modular feature extensions.',
    ],
    outcomesId: [
      'Satu basis kode Dart yang menargetkan Android dan iOS secara konsisten dengan rasa native.',
      'Navigasi dan pembukaan editor instan tanpa stutter untuk pencatatan cepat.',
      'Struktur repositori open-source yang rapi dan modular untuk pengembangan fitur lanjutan.',
    ],
    tradeOff: {
      problem: 'Cross-platform note apps often feel sluggish when every keystroke waits on cloud network calls.',
      problemId: 'Aplikasi catatan lintas-platform sering terasa lambat jika setiap perubahan menunggu respons jaringan cloud.',
      constraint: 'Need one maintainable codebase for Android and iOS while preserving native-feeling gesture latency.',
      constraintId: 'Membutuhkan satu codebase yang mudah dirawat untuk Android & iOS tanpa mengorbankan responsivitas gestur.',
      decision: 'Adopted Flutter + Firebase with optimistic local state updates and decoupled UI widgets.',
      decisionId: 'Menggunakan Flutter + Firebase dengan pembaruan state lokal optimis dan pemisahan widget UI yang tegas.',
      result: 'Consistent 60fps interaction across devices with clean cloud backup handled asynchronously.',
      resultId: 'Interaksi 60fps konsisten di berbagai perangkat dengan sinkronisasi cloud berjalan asinkron di latar belakang.',
    },
    beforeAfter: [
      {
        label: 'Mobile Codebase Maintenance',
        labelId: 'Pemeliharaan Codebase Mobile',
        beforeLabel: '2 Separate Apps',
        afterLabel: '1 Unified Flutter',
        beforePct: 90,
        afterPct: 42,
        improvementTag: 'Single Dart Core',
      },
      {
        label: 'UI Interaction Smoothness',
        labelId: 'Kelancaran Interaksi UI',
        beforeLabel: 'Network-Blocked',
        afterLabel: 'Local-First 60fps',
        beforePct: 76,
        afterPct: 22,
        improvementTag: 'Optimistic Capture',
      },
    ],
    codeSnippet: {
      filename: 'lib/domain/note_entity.dart',
      language: 'Dart',
      summary: 'Immutable Flutter domain model ensuring deterministic local-to-Firebase note sync.',
      summaryId: 'Model domain Flutter immutable untuk sinkronisasi catatan lokal-ke-Firebase yang deterministik.',
      code: `class NoteEntity {
  const NoteEntity({
    required this.id,
    required this.title,
    required this.body,
    required this.updatedAt,
    this.pinned = false,
  });

  final String id;
  final String title;
  final String body;
  final DateTime updatedAt;
  final bool pinned;
}`,
    },
    accent: '#10B981',
    surfaceTint: 'rgba(16, 185, 129, 0.12)',
    mockup: {
      appName: 'Aura Note',
      domain: 'github.com/rizaadev/Aura-Note',
      statusLabel: 'Firebase Ready',
      accentColor: '#10B981',
      kpis: [
        { label: 'Engine', value: 'Flutter', delta: 'Impeller' },
        { label: 'Cloud', value: 'Firebase', delta: 'Auto Sync' },
        { label: 'Platforms', value: 'iOS + And', delta: 'Unified' },
      ],
      modules: [
        { title: 'Instant Capture Editor', subtitle: 'Zero-latency local text commit', state: 'Active' },
        { title: 'Firebase Cloud Sync', subtitle: 'Background reconciliation', state: 'Synced' },
        { title: 'Tagged Folders & Pin', subtitle: 'Quick search & clean hierarchy', state: 'Ready' },
      ],
      mobileScreenTitle: 'Quick Notes',
      mobileActionLabel: 'New Structured Note',
      architectureFlow: ['Flutter UI', 'Local State', 'Firebase Cloud'],
    },
  },
  {
    id: 'tech-finance-news',
    code: 'CASE // 03',
    title: 'Tech & Finance News',
    subtitle: 'Full-Stack TypeScript Editorial & Market News Platform',
    subtitleId: 'Platform Berita Teknologi & Keuangan Full-Stack TypeScript',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    categoryLabelId: 'Web Full-Stack',
    year: '2026',
    role: 'Full-Stack TypeScript Engineer',
    roleId: 'Full-Stack TypeScript Engineer',
    githubUrl: 'https://github.com/rizaadev/Tech-and-Finance-News',
    platformTags: ['TypeScript', 'React + Vite', 'Backend API', 'Editorial Web'],
    stack: ['TypeScript', 'React', 'Vite', 'REST Backend', 'Responsive CSS'],
    heroMetric: '100% TS',
    heroMetricLabel: 'Typed frontend & dedicated backend API',
    heroMetricLabelId: 'Frontend & backend terstruktur berbasis TypeScript',
    summary:
      'Built a fast, clean editorial news application focused on technology and financial coverage — pairing a Vite + TypeScript React frontend with a dedicated backend service for structured feed aggregation and crisp reading ergonomics.',
    summaryId:
      'Membangun platform berita teknologi dan finansial yang cepat dan mudah dibaca — memadukan frontend React + TypeScript Vite dengan layanan backend khusus untuk agregasi feed yang rapi.',
    architectureNotes: [
      'Separated frontend client (`src/`) and backend API (`backend/`) for clear deployment boundaries and maintainable data fetching.',
      'Modeled typed article, category, and market-highlight schemas to prevent null-payload UI crashes.',
      'Focused on high-contrast editorial typography, readable line measures, and fast responsive layouts across desktop and mobile.',
    ],
    architectureNotesId: [
      'Memisahkan klien frontend (`src/`) dan layanan API backend (`backend/`) demi batas deployment yang jelas dan mudah dirawat.',
      'Memodelkan skema artikel, kategori, dan sorotan pasar secara typed guna mencegah crash akibat payload kosong.',
      'Mengutamakan tipografi editorial berkontras tinggi, panjang baris nyaman dibaca, serta layout responsif desktop & mobile.',
    ],
    outcomes: [
      'Clean full-stack TypeScript monorepo layout supporting rapid editorial feature iteration.',
      'Fast Vite production builds with structured backend feed isolation.',
      'Readable, distraction-free article presentation tuned for both desktop and phone screens.',
    ],
    outcomesId: [
      'Struktur proyek full-stack TypeScript rapi yang mempercepat pengembangan fitur editorial.',
      'Build produksi Vite cepat dengan pemisahan layanan agregasi backend yang jelas.',
      'Presentasi artikel nyaman dibaca tanpa distraksi di layar desktop maupun ponsel.',
    ],
    tradeOff: {
      problem: 'Calling third-party news APIs directly from the browser exposes keys and breaks on CORS or rate limits.',
      problemId: 'Memanggil API berita langsung dari browser membahayakan API key serta rentan gagal karena CORS dan rate limit.',
      constraint: 'Keep the UI fast and responsive while normalizing inconsistent upstream article fields.',
      constraintId: 'Menjaga tampilan tetap cepat sambil menormalisasi struktur data berita yang beragam.',
      decision: 'Introduced a dedicated `backend/` proxy layer normalizing payloads into strict TypeScript article models.',
      decisionId: 'Menambahkan layer proxy `backend/` tersendiri yang menormalisasi payload menjadi model artikel TypeScript ketat.',
      result: 'Protected credentials, predictable card rendering, and faster perceived feed loading.',
      resultId: 'Kredensial tetap aman di server, tampilan kartu konsisten, dan waktu muat feed lebih stabil.',
    },
    beforeAfter: [
      {
        label: 'API Security & Normalization',
        labelId: 'Keamanan & Normalisasi API',
        beforeLabel: 'Direct Client Fetch',
        afterLabel: 'Backend BFF Proxy',
        beforePct: 85,
        afterPct: 20,
        improvementTag: 'Keys Protected + Typed',
      },
      {
        label: 'Editorial Reading Layout',
        labelId: 'Keterbacaan Layout Editorial',
        beforeLabel: 'Dense Raw Feed',
        afterLabel: 'Structured Grid',
        beforePct: 78,
        afterPct: 24,
        improvementTag: 'Responsive Hierarchy',
      },
    ],
    codeSnippet: {
      filename: 'src/types/article.ts',
      language: 'TypeScript',
      summary: 'Normalized editorial feed contract consumed cleanly by web cards and detail views.',
      summaryId: 'Kontrak feed editorial ternormalisasi untuk kartu berita dan tampilan detail.',
      code: `export interface NewsArticle {
  readonly id: string;
  readonly category: 'tech' | 'finance' | 'markets';
  readonly title: string;
  readonly summary: string;
  readonly publishedAt: string;
  readonly sourceUrl: string;
}`,
    },
    accent: '#FF6B4A',
    surfaceTint: 'rgba(255, 107, 74, 0.12)',
    mockup: {
      appName: 'Tech & Finance News',
      domain: 'github.com/rizaadev/Tech-and-Finance-News',
      statusLabel: 'Full-Stack TS',
      accentColor: '#FF6B4A',
      kpis: [
        { label: 'Frontend', value: 'React TS', delta: 'Vite SPA' },
        { label: 'Service', value: 'Backend', delta: 'Normalized' },
        { label: 'Tracks', value: 'Tech+Fin', delta: 'Curated' },
      ],
      modules: [
        { title: 'Normalized Feed Proxy', subtitle: 'Server-side aggregation & typing', state: 'Active' },
        { title: 'Category Topic Rails', subtitle: 'Technology & Finance tracks', state: 'Live' },
        { title: 'Responsive Reader View', subtitle: 'Clean editorial measure', state: 'Ready' },
      ],
      mobileScreenTitle: 'Market & Tech Brief',
      mobileActionLabel: 'Read Full Briefing',
      architectureFlow: ['News Sources', 'Backend Proxy', 'React TS UI'],
    },
  },
  {
    id: 'nexus-lumina-suite',
    code: 'CASE // 04',
    title: 'Nexus PDF & Lumina',
    subtitle: 'Multi-Platform Flutter Document & Media Suite',
    subtitleId: 'Rangkaian Aplikasi Dokumen & Galeri Flutter Multi-Platform',
    category: 'mobile',
    categoryLabel: 'Mobile Apps',
    categoryLabelId: 'Aplikasi Mobile',
    year: '2026',
    role: 'Cross-Platform Flutter Developer',
    roleId: 'Developer Flutter Lintas-Platform',
    githubUrl: 'https://github.com/rizaadev/Nexus-PDF',
    platformTags: ['Flutter', 'Android / iOS', 'Web & Desktop', 'Document & Media'],
    stack: ['Flutter', 'Dart', 'Android', 'iOS', 'Windows / Linux / Web'],
    heroMetric: '5 Targets',
    heroMetricLabel: 'Android, iOS, Web, Windows & Linux builds',
    heroMetricLabelId: 'Target build Android, iOS, Web, Windows & Linux',
    summary:
      'A family of focused Flutter utility apps — including Nexus-PDF (cross-platform PDF reader), Lumina-Galery (clean media gallery), SmartCalc-Hub, and SwiftDown — engineered for snappy rendering across mobile and desktop targets.',
    summaryId:
      'Rangkaian aplikasi utilitas Flutter terfokus — mencakup Nexus-PDF (pembaca PDF lintas-platform), Lumina-Galery (galeri media bersih), SmartCalc-Hub, dan SwiftDown — dirancang responsif di mobile hingga desktop.',
    architectureNotes: [
      'Configured unified Flutter targets covering Android, iOS, Web, Windows, and Linux from structured Dart packages.',
      'Kept media & PDF viewport rendering smooth by isolating heavy file decoding from main UI animation frames.',
      'Applied consistent minimal spacing, dark-mode contrast, and responsive grid breakpoints across form factors.',
    ],
    architectureNotesId: [
      'Mengonfigurasi target Flutter terpadu mencakup Android, iOS, Web, Windows, dan Linux dari paket Dart terstruktur.',
      'Menjaga rendering PDF dan galeri media tetap mulus dengan memisahkan pemrosesan berkas dari frame animasi UI.',
      'Menerapkan konsistensi ruang, kontras mode gelap, serta breakpoint adaptif untuk ponsel hingga layar desktop.',
    ],
    outcomes: [
      'Delivered multiple specialized open-source Flutter apps under github.com/rizaadev.',
      'Consistent cross-device layout adaptation from phone portrait screens to wide desktop windows.',
      'Clean, reusable UI patterns shared across document, media, and calculator utilities.',
    ],
    outcomesId: [
      'Merilis beberapa aplikasi utilitas Flutter open-source terfokus di github.com/rizaadev.',
      'Adaptasi layout konsisten dari layar ponsel vertikal hingga jendela desktop lebar.',
      'Pola UI modular yang dapat digunakan ulang di seluruh utilitas dokumen, media, dan kalkulator.',
    ],
    tradeOff: {
      problem: 'Utility apps (PDF readers & photo galleries) frequently bloat with heavy ads or laggy thumbnail grids.',
      problemId: 'Aplikasi utilitas (pembaca PDF & galeri foto) sering berat, lambat memuat thumbnail, dan penuh distraksi.',
      constraint: 'Support multiple OS targets (Android, iOS, Desktop, Web) without rewriting UI layouts per platform.',
      constraintId: 'Mendukung banyak sistem operasi (Android, iOS, Desktop, Web) tanpa menulis ulang UI dari nol per platform.',
      decision: 'Standardized on Flutter with adaptive breakpoint shells and lean asset decoding pipelines.',
      decisionId: 'Menstandardisasi pada Flutter dengan shell breakpoint adaptif serta alur dekode aset yang ramping.',
      result: 'Clean, focused multi-platform utilities that open quickly and stay fluid on everyday hardware.',
      resultId: 'Utilitas lintas-platform yang bersih, cepat dibuka, dan tetap mulus di perangkat harian.',
    },
    beforeAfter: [
      {
        label: 'Multi-OS Platform Coverage',
        labelId: 'Cakupan Platform Multi-OS',
        beforeLabel: 'Mobile Only',
        afterLabel: 'Mobile + Web + Desk',
        beforePct: 35,
        afterPct: 95,
        improvementTag: '5 Build Targets',
      },
      {
        label: 'Utility Interface Clutter',
        labelId: 'Kompleksitas Tampilan Utilitas',
        beforeLabel: 'Bloated Chrome',
        afterLabel: 'Focused Reader UI',
        beforePct: 84,
        afterPct: 18,
        improvementTag: 'Zero Distraction',
      },
    ],
    codeSnippet: {
      filename: 'lib/widgets/adaptive_shell.dart',
      language: 'Dart',
      summary: 'Responsive Flutter layout breakpoint switching cleanly between phone and desktop rails.',
      summaryId: 'Breakpoint responsif Flutter yang berpindah halus antara navigasi ponsel dan desktop.',
      code: `Widget buildAdaptiveShell(BuildContext context, Widget body) {
  final isWide = MediaQuery.sizeOf(context).width >= 840;
  return Scaffold(
    body: isWide
        ? Row(children: [const AppNavRail(), Expanded(child: body)])
        : body,
    bottomNavigationBar: isWide ? null : const AppBottomBar(),
  );
}`,
    },
    accent: '#06B6D4',
    surfaceTint: 'rgba(6, 182, 212, 0.12)',
    mockup: {
      appName: 'Nexus PDF & Lumina',
      domain: 'github.com/rizaadev/Nexus-PDF',
      statusLabel: '5 OS Targets',
      accentColor: '#06B6D4',
      kpis: [
        { label: 'Apps', value: '4 Suites', delta: 'Open Source' },
        { label: 'Targets', value: '5 OS', delta: 'Cross-Plat' },
        { label: 'Core', value: 'Dart 3', delta: 'Flutter' },
      ],
      modules: [
        { title: 'Nexus-PDF Reader', subtitle: 'Clean multi-platform document view', state: 'Shipped' },
        { title: 'Lumina-Galery', subtitle: 'Responsive media grid & viewer', state: 'Shipped' },
        { title: 'SmartCalc & SwiftDown', subtitle: 'Focused daily mobile tools', state: 'Open Source' },
      ],
      mobileScreenTitle: 'Document & Media Hub',
      mobileActionLabel: 'Open Document Reader',
      architectureFlow: ['File / Media IO', 'Flutter Render', 'Multi-OS Shell'],
    },
  },
  {
    id: 'exam-assessment-suite',
    code: 'CASE // 05',
    title: 'Entrance Exam Suite',
    subtitle: 'Mobile Admission Exam App & Backend System',
    subtitleId: 'Aplikasi Ujian Tes Masuk Mobile & Sistem Backend',
    category: 'systems',
    categoryLabel: 'Systems & UI',
    categoryLabelId: 'Sistem & UI',
    year: '2026',
    role: 'End-to-End Mobile & Backend Engineer',
    roleId: 'Engineer Mobile & Backend End-to-End',
    githubUrl: 'https://github.com/rizaadev/aplikasiitim-ujian-tes-masuk',
    platformTags: ['Flutter APK', 'Backend API', 'Assessment Flow', 'Full System'],
    stack: ['Flutter', 'Dart', 'Backend Service', 'REST API', 'Android Release APK'],
    heroMetric: 'End-to-End',
    heroMetricLabel: 'Shipped Android APK + Backend service',
    heroMetricLabelId: 'Rilis APK Android + layanan Backend terintegrasi',
    summary:
      'Engineered an integrated entrance-exam mobile application and companion backend service (`aplikasiitim-ujian-tes-masuk`), pairing a packaged Android Flutter client with structured exam delivery and submission endpoints.',
    summaryId:
      'Membangun sistem ujian tes masuk terpadu (`aplikasiitim-ujian-tes-masuk`) yang memadukan klien Android Flutter (APK siap pakai) dengan layanan backend pengiriman soal dan evaluasi jawaban terstruktur.',
    architectureNotes: [
      'Bundled clean separation between `mobile_app/` Flutter client and `backend/` assessment API in one cohesive repository.',
      'Built production Android release APK pipeline (`app-release.apk`) ready for institutional exam deployment.',
      'Designed clear distraction-free exam question navigation and structured answer submission validation.',
    ],
    architectureNotesId: [
      'Memisahkan klien Flutter (`mobile_app/`) dan API evaluasi (`backend/`) secara rapi dalam satu repositori terpadu.',
      'Menyiapkan pipeline build rilis APK Android (`app-release.apk`) yang siap dipasang pada perangkat ujian lembaga.',
      'Merancang navigasi soal ujian yang bebas distraksi dengan validasi pengiriman jawaban yang terstruktur.',
    ],
    outcomes: [
      'Delivered complete end-to-end mobile client and backend package in one repository.',
      'Streamlined institutional entrance exam execution without manual paper grading overhead.',
      'Verified release packaging for real Android hardware distribution.',
    ],
    outcomesId: [
      'Menghasilkan paket lengkap aplikasi mobile dan backend siap pakai dalam satu repositori.',
      'Menyederhanakan pelaksanaan tes masuk lembaga tanpa proses koreksi kertas manual.',
      'Terverifikasi hingga tahap packaging APK rilis untuk perangkat Android nyata.',
    ],
    tradeOff: {
      problem: 'Paper-based entrance exams slow down scoring, while browser tests are easy to accidentally navigate away from on phones.',
      problemId: 'Ujian masuk berbasis kertas memperlambat koreksi, sedangkan ujian browser ponsel rentan keluar halaman tidak sengaja.',
      constraint: 'Must run smoothly on diverse student Android devices while keeping server submission payloads lean.',
      constraintId: 'Harus berjalan ringan di beragam perangkat Android peserta dengan payload pengiriman jawaban yang ringkas.',
      decision: 'Packaged a focused Flutter Android app communicating with a lightweight structured REST backend.',
      decisionId: 'Membuat aplikasi Android Flutter khusus yang terhubung ke REST backend ringan dan terstruktur.',
      result: 'Predictable exam experience with rapid digital scoring and streamlined distribution.',
      resultId: 'Pengalaman ujian lebih fokus dengan penilaian digital cepat dan distribusi perangkat yang praktis.',
    },
    beforeAfter: [
      {
        label: 'Exam Grading Turnaround',
        labelId: 'Kecepatan Rekap Nilai Ujian',
        beforeLabel: 'Manual Paper Check',
        afterLabel: 'Digital API Scoring',
        beforePct: 92,
        afterPct: 14,
        improvementTag: 'Automated Tally',
      },
      {
        label: 'Client Exam Focus',
        labelId: 'Fokus Tampilan Peserta',
        beforeLabel: 'Mobile Browser Tabs',
        afterLabel: 'Dedicated Flutter APK',
        beforePct: 75,
        afterPct: 18,
        improvementTag: 'Distraction-Free',
      },
    ],
    codeSnippet: {
      filename: 'mobile_app/lib/models/submission.dart',
      language: 'Dart',
      summary: 'Typed exam answer payload validated before dispatching to the assessment backend.',
      summaryId: 'Struktur payload jawaban ujian tervalidasi sebelum dikirim ke backend penilaian.',
      code: `class ExamSubmission {
  const ExamSubmission({
    required this.candidateId,
    required this.answers,
    required this.submittedAtIso,
  });

  final String candidateId;
  final Map<String, String> answers;
  final String submittedAtIso;
}`,
    },
    accent: '#22D3EE',
    surfaceTint: 'rgba(34, 211, 238, 0.10)',
    mockup: {
      appName: 'Entrance Exam Suite',
      domain: 'github.com/rizaadev/aplikasiitim-ujian-tes-masuk',
      statusLabel: 'Release APK + API',
      accentColor: '#22D3EE',
      kpis: [
        { label: 'Client', value: 'Flutter', delta: 'Release APK' },
        { label: 'Backend', value: 'REST API', delta: 'Structured' },
        { label: 'Flow', value: 'End-to-End', delta: 'Verified' },
      ],
      modules: [
        { title: 'Flutter Exam Client', subtitle: 'Focused question flow & timer', state: 'APK Ready' },
        { title: 'Assessment Backend', subtitle: 'Question delivery & scoring', state: 'Active' },
        { title: 'Candidate Verification', subtitle: 'Structured submission payload', state: 'Verified' },
      ],
      mobileScreenTitle: 'Sesi Ujian Masuk',
      mobileActionLabel: 'Kirim Jawaban Ujian',
      architectureFlow: ['Flutter APK', 'REST Validation', 'Scoring Store'],
    },
  },
] as const;

export const CAPABILITIES: readonly CapabilityPillar[] = [
  {
    id: 'web',
    index: '01',
    title: 'Full-Stack Web & SaaS',
    titleId: 'Web Full-Stack & SaaS',
    tagline: 'Fast, resilient web platforms from PostgreSQL schema and Go/Node APIs to 60fps UI.',
    taglineId: 'Platform web cepat dan tangguh dari skema PostgreSQL & API Go/Node hingga UI 60fps.',
    description:
      'I engineer production web applications and multi-tenant SaaS platforms using React 19, TypeScript, Next.js, and Go/Node backends — complete with RBAC auth, object storage, and clean Core Web Vitals budgets.',
    descriptionId:
      'Saya membangun aplikasi web produksi dan platform SaaS multi-tenant memakai React 19, TypeScript, Next.js, serta backend Go/Node — lengkap dengan autentikasi RBAC, object storage S3/MinIO, dan performa Core Web Vitals optimal.',
    accent: '#22D3EE',
    deliverables: [
      'Multi-tenant SaaS consoles, admin workspaces & parent/customer portals',
      'Type-safe Go (chi/pgx) & Node.js REST APIs with PostgreSQL',
      'Presigned S3/MinIO uploads, RBAC auth & Caddy On-Demand TLS',
      'High-craft editorial web apps with GSAP/Motion & WCAG AA accessibility',
    ],
    deliverablesId: [
      'Konsol SaaS multi-tenant, dashboard admin & portal pengguna',
      'REST API Go (chi/pgx) & Node.js terstruktur dengan PostgreSQL',
      'Unggah berkas presigned S3/MinIO, autentikasi RBAC & Caddy TLS',
      'Web editorial interaktif dengan GSAP/Motion & aksesibilitas WCAG AA',
    ],
    standards: ['Strict TypeScript', 'Go Clean APIs', 'Accessible Semantics', 'WebP + Fast LCP'],
    targetMetric: 'End-to-end typed • Clean multi-tenant isolation',
  },
  {
    id: 'mobile',
    index: '02',
    title: 'Cross-Platform Mobile Apps',
    titleId: 'Aplikasi Mobile Lintas-Platform',
    tagline: 'Flutter and React Native apps crafted for smooth gestures and everyday reliability.',
    taglineId: 'Aplikasi Flutter dan React Native yang halus, responsif, dan andal dipakai harian.',
    description:
      'From Firebase-synced note workspaces and document readers to institutional exam apps, I ship Flutter & React Native experiences with crisp ergonomics, clean state architecture, and release-ready packaging.',
    descriptionId:
      'Mulai dari aplikasi catatan tersinkronisasi Firebase, pembaca dokumen, hingga aplikasi ujian lembaga — saya membangun pengalaman Flutter & React Native dengan ergonomi rapi, state bersih, dan siap rilis.',
    accent: '#10B981',
    deliverables: [
      'Cross-platform Android, iOS & Desktop apps with Flutter & Dart',
      'React Native / Expo mobile apps sharing TypeScript web contracts',
      'Firebase integration, local persistence & smooth 60fps navigation',
      'Release APK / store packaging & end-to-end backend pairing',
    ],
    deliverablesId: [
      'Aplikasi lintas-platform Android, iOS & Desktop dengan Flutter & Dart',
      'Aplikasi mobile React Native / Expo berbagi kontrak TypeScript web',
      'Integrasi Firebase, penyimpanan lokal & navigasi mulus 60fps',
      'Packaging rilis APK / store dan integrasi API backend menyeluruh',
    ],
    standards: ['60fps Gestures', 'Flutter & Expo', 'Clean State Layer', 'Release Ready'],
    targetMetric: 'Unified codebase • Native-feel touch ergonomics',
  },
  {
    id: 'systems',
    index: '03',
    title: 'UI Systems & Architecture',
    titleId: 'Design System & Arsitektur UI',
    tagline: 'Cohesive design tokens, kinetic motion craft, and reliable engineering standards.',
    taglineId: 'Token desain terpadu, koreografi animasi halus, dan standar rekayasa yang konsisten.',
    description:
      'I unify visual branding and software engineering — translating brand identity into reusable Tailwind v4 token architectures, accessible interactive primitives, and verified build pipelines.',
    descriptionId:
      'Saya memadukan identitas visual dan rekayasa perangkat lunak — mengubah arah brand menjadi sistem token Tailwind v4, komponen aksesibel, serta alur build terverifikasi.',
    accent: '#FF6B4A',
    deliverables: [
      'Brand-aligned design systems & accessible UI primitive libraries',
      'Bilingual (ID/EN) & reduced-motion-safe interactive web architecture',
      'Automated TypeScript, Vitest & browser viewport verification gates',
      'SEO / Open Graph engineering & Core Web Vitals optimization',
    ],
    deliverablesId: [
      'Design system selaras brand & pustaka komponen UI aksesibel',
      'Arsitektur web bilingual (ID/EN) yang menghormati reduced-motion',
      'Gerbang verifikasi otomatis TypeScript, Vitest & audit browser',
      'Optimasi SEO, Open Graph & performa Core Web Vitals',
    ],
    standards: ['WCAG AA Contrast', 'Zero Console Errors', 'Reduced Motion Safe', 'SEO Ready'],
    targetMetric: 'Zero-slop craft • Verified desktop & mobile parity',
  },
] as const;

export const STACK_NODES: readonly StackNode[] = [
  // Frontend & UI
  {
    id: 'typescript',
    shortCode: 'TS',
    name: 'TypeScript',
    layer: 'frontend',
    role: 'End-to-End Type Safety',
    description:
      'Strict discriminated unions, shared interfaces, and predictable domain contracts across React web apps and API boundaries.',
    descriptionId:
      'Strict mode, discriminated unions, dan kontrak domain konsisten di seluruh aplikasi web React dan batas API.',
    accent: '#22D3EE',
    patterns: ['Strict Mode', 'Domain Contracts', 'Zero Any Leakage'],
    usedIn: 'SPMB SaaS, Tech & Finance News, rija.dev',
  },
  {
    id: 'react-vite',
    shortCode: 'RX',
    name: 'React 19 & Vite',
    layer: 'frontend',
    role: 'Modern Web Interfaces',
    description:
      'Composable React 19 SPAs, fast Vite production chunking, bilingual UX, and clean keyboard-accessible modal & command workflows.',
    descriptionId:
      'Antarmuka React 19 komposabel, chunking produksi Vite cepat, UX bilingual, serta modal & command deck aksesibel.',
    accent: '#22D3EE',
    patterns: ['Modular Components', 'Code Chunking', 'Accessible Primitives'],
    usedIn: 'SPMB SaaS, Tech & Finance News, Rojul & Rija Portfolios',
  },
  {
    id: 'tailwind-motion',
    shortCode: 'TW',
    name: 'Tailwind CSS, GSAP & Motion',
    layer: 'frontend',
    role: 'Design Tokens & Choreography',
    description:
      'Tailwind v4 CSS-first tokens paired with GPU-composited GSAP timelines, Lenis smooth scroll, and reduced-motion fallbacks.',
    descriptionId:
      'Token Tailwind v4 berpadu timeline GSAP GPU-composited, smooth scroll Lenis, serta fallback reduced-motion.',
    accent: '#22D3EE',
    patterns: ['CSS @theme', 'ScrollTrigger', 'Reduced Motion Safe'],
    usedIn: 'rija.dev, rojul-portfolio',
  },
  // Mobile & Native
  {
    id: 'flutter',
    shortCode: 'FL',
    name: 'Flutter & Dart',
    layer: 'mobile',
    role: 'Cross-Platform Mobile & Desktop',
    description:
      'Multi-platform mobile & utility apps targeting Android, iOS, Web, and Desktop with clean widget architecture and 60fps interaction.',
    descriptionId:
      'Aplikasi mobile & utilitas lintas-platform untuk Android, iOS, Web, dan Desktop dengan arsitektur widget rapi dan 60fps.',
    accent: '#10B981',
    patterns: ['Adaptive Shells', 'Release APK CI', 'Clean State Split'],
    usedIn: 'Aura-Note, Nexus-PDF, Lumina-Galery, Exam Suite',
  },
  {
    id: 'react-native',
    shortCode: 'RN',
    name: 'React Native & Expo',
    layer: 'mobile',
    role: 'JavaScript/TS Mobile Ecosystem',
    description:
      'Cross-platform mobile development leveraging Expo tooling and shared TypeScript logic alongside web applications.',
    descriptionId:
      'Pengembangan mobile lintas-platform berbasis Expo yang berbagi logika TypeScript bersama aplikasi web.',
    accent: '#10B981',
    patterns: ['Expo Workflows', 'Shared TS Models', 'Responsive Mobile UI'],
    usedIn: 'Mobile Prototypes & Cross-Platform Builds',
  },
  {
    id: 'firebase-mobile',
    shortCode: 'FB',
    name: 'Firebase & Local Storage',
    layer: 'mobile',
    role: 'Mobile Sync & Persistence',
    description:
      'Realtime cloud synchronization, authentication, and local-first mobile state handling for responsive daily apps.',
    descriptionId:
      'Sinkronisasi cloud realtime, autentikasi, serta manajemen state lokal agar aplikasi mobile tetap responsif.',
    accent: '#10B981',
    patterns: ['Cloud Sync', 'Optimistic Writes', 'Session Persistence'],
    usedIn: 'Aura-Note & Mobile Utilities',
  },
  // Backend & Data
  {
    id: 'go-backend',
    shortCode: 'GO',
    name: 'Go (chi + pgx)',
    layer: 'backend',
    role: 'High-Throughput API Services',
    description:
      'Fast, low-footprint Go HTTP services using chi middleware, pgx PostgreSQL pooling, RBAC sessions, and multi-tenant isolation.',
    descriptionId:
      'Layanan HTTP Go cepat dan ringan memakai middleware chi, connection pool pgx PostgreSQL, sesi RBAC, dan isolasi multi-tenant.',
    accent: '#06B6D4',
    patterns: ['Multi-Tenant Middleware', 'pgx Pooling', 'RBAC + Refresh Tokens'],
    usedIn: 'SPMB / PMBM Multi-Tenant SaaS (ppdb)',
  },
  {
    id: 'postgres-s3',
    shortCode: 'PG',
    name: 'PostgreSQL & MinIO / S3',
    layer: 'backend',
    role: 'Relational & Object Storage',
    description:
      'Normalized multi-tenant relational schemas paired with presigned S3/MinIO object URLs for scalable document uploads.',
    descriptionId:
      'Skema relasional multi-tenant terstruktur berpadu presigned URL S3/MinIO untuk unggahan dokumen yang skalabel.',
    accent: '#06B6D4',
    patterns: ['Tenant Isolation', 'Presigned Uploads', 'Indexed Queries'],
    usedIn: 'SPMB / PMBM SaaS',
  },
  {
    id: 'node-python',
    shortCode: 'PY',
    name: 'Node.js & Python',
    layer: 'backend',
    role: 'APIs, BFFs & Automation',
    description:
      'Backend-for-Frontend aggregation services, algorithmic automation scripts, and fast developer tooling.',
    descriptionId:
      'Layanan agregasi Backend-for-Frontend, skrip otomasi algoritmik, serta tooling pengembangan yang efisien.',
    accent: '#06B6D4',
    patterns: ['BFF Aggregation', 'Automation Bots', 'Asset Pipelines'],
    usedIn: 'Tech-and-Finance-News, bot-trading',
  },
  // Quality & Delivery
  {
    id: 'caddy-tls',
    shortCode: 'TLS',
    name: 'Caddy & Edge Routing',
    layer: 'devops',
    role: 'On-Demand HTTPS & Reverse Proxy',
    description:
      'Automated custom-domain TLS verification and clean reverse-proxy routing for multi-tenant SaaS deployments.',
    descriptionId:
      'Verifikasi TLS otomatis untuk domain kustom dan reverse-proxy bersih bagi deployment SaaS multi-tenant.',
    accent: '#FF6B4A',
    patterns: ['On-Demand TLS', 'Domain Verification', 'Zero-Config HTTPS'],
    usedIn: 'SPMB / PMBM SaaS',
  },
  {
    id: 'testing-ci',
    shortCode: 'QA',
    name: 'Vitest, TypeCheck & Audits',
    layer: 'devops',
    role: 'Automated Verification Gates',
    description:
      'Strict TypeScript compilation, Vitest suites, headless Chrome viewport checks, and zero-console-error release gates.',
    descriptionId:
      'Kompilasi TypeScript ketat, pengujian Vitest, audit viewport Headless Chrome, dan standar rilis nol error console.',
    accent: '#FF6B4A',
    patterns: ['Vitest Suites', 'Viewport Audits', 'Strict tsc -b'],
    usedIn: 'SPMB SaaS, rija.dev',
  },
  {
    id: 'perf-a11y',
    shortCode: 'UX',
    name: 'Web Vitals & A11y Discipline',
    layer: 'devops',
    role: 'Performance & Accessibility',
    description:
      'WebP asset pipelines, self-hosted variable typography, keyboard focus traps, and WCAG AA contrast validation.',
    descriptionId:
      'Pipeline aset WebP, font variabel self-hosted, focus trap keyboard, serta validasi kontras WCAG AA.',
    accent: '#FF6B4A',
    patterns: ['WebP Compression', 'Keyboard Traps', 'SEO & OG Cards'],
    usedIn: 'All Production Web Builds',
  },
] as const;

export const OPEN_SOURCE_REPOS: readonly OpenSourceRepo[] = [
  {
    id: 'repo-ppdb',
    name: 'ppdb',
    language: 'Go + TypeScript',
    languageColor: '#00ADD8',
    category: 'Multi-Tenant SaaS',
    summary: 'End-to-end SPMB/PMBM/Mandiri student admissions SaaS with Go (chi+pgx), PostgreSQL, React SPA, MinIO/S3 & Caddy TLS.',
    summaryId: 'SaaS penerimaan murid/santri multi-tenant (SPMB/PMBM/Mandiri) berbasis Go (chi+pgx), PostgreSQL, React, MinIO/S3 & Caddy TLS.',
    highlights: ['Multi-Tenant Isolation', '6-Step Wizard', 'Caddy On-Demand TLS'],
    url: 'https://github.com/rizaadev/ppdb',
    updatedLabel: 'Flagship Repo',
  },
  {
    id: 'repo-aura-note',
    name: 'Aura-Note',
    language: 'Dart / Flutter',
    languageColor: '#10B981',
    category: 'Mobile App',
    summary: 'Cross-platform Flutter note-taking workspace integrated with Firebase for calm daily capture across Android & iOS.',
    summaryId: 'Aplikasi catatan lintas-platform Flutter & Firebase untuk pencatatan harian cepat dan tenang di Android & iOS.',
    highlights: ['Flutter', 'Firebase Sync', 'Android & iOS'],
    url: 'https://github.com/rizaadev/Aura-Note',
    updatedLabel: 'Public Mobile',
  },
  {
    id: 'repo-tech-finance',
    name: 'Tech-and-Finance-News',
    language: 'TypeScript',
    languageColor: '#22D3EE',
    category: 'Full-Stack Web',
    summary: 'Full-stack TypeScript web publication with separated React Vite client and backend API service.',
    summaryId: 'Platform publikasi berita teknologi & finansial full-stack TypeScript dengan frontend React Vite dan layanan backend terpisah.',
    highlights: ['React + Vite', 'Backend BFF', 'Typed Feed'],
    url: 'https://github.com/rizaadev/Tech-and-Finance-News',
    updatedLabel: 'Public Web',
  },
  {
    id: 'repo-nexus-pdf',
    name: 'Nexus-PDF',
    language: 'Dart / Flutter',
    languageColor: '#06B6D4',
    category: 'Multi-Platform',
    summary: 'Clean cross-platform Flutter PDF reader structured for Android, iOS, Web, Windows, and Linux.',
    summaryId: 'Pembaca PDF lintas-platform berbasis Flutter yang bersih untuk Android, iOS, Web, Windows, dan Linux.',
    highlights: ['5 OS Targets', 'Clean Reader', 'Flutter'],
    url: 'https://github.com/rizaadev/Nexus-PDF',
    updatedLabel: 'Public Utility',
  },
  {
    id: 'repo-lumina',
    name: 'Lumina-Galery',
    language: 'Dart / Flutter',
    languageColor: '#38BDF8',
    category: 'Media App',
    summary: 'Focused cross-platform photo gallery application built with Flutter and clean media grid navigation.',
    summaryId: 'Aplikasi galeri foto lintas-platform berbasis Flutter dengan navigasi grid media yang bersih dan responsif.',
    highlights: ['Media Grid', 'Multi-Platform', 'Flutter'],
    url: 'https://github.com/rizaadev/Lumina-Galery',
    updatedLabel: 'Public Media',
  },
  {
    id: 'repo-exam',
    name: 'aplikasiitim-ujian-tes-masuk',
    language: 'Dart + Backend',
    languageColor: '#FF6B4A',
    category: 'Exam System',
    summary: 'End-to-end admission entrance exam Flutter Android app paired with a dedicated backend assessment service.',
    summaryId: 'Sistem ujian tes masuk lengkap berisi aplikasi Android Flutter (APK) dan backend evaluasi terintegrasi.',
    highlights: ['Release APK', 'Assessment API', 'End-to-End'],
    url: 'https://github.com/rizaadev/aplikasiitim-ujian-tes-masuk',
    updatedLabel: 'Shipped System',
  },
] as const;

export const ENGINEERING_NOTES: readonly EngineeringNote[] = [
  {
    id: 'note-multitenant',
    code: 'NOTE // 01',
    readTime: '4 min • Architecture',
    readTimeId: '4 mnt • Arsitektur',
    title: 'Multi-Tenant Isolation with Go Middleware & Caddy On-Demand TLS',
    titleId: 'Isolasi Multi-Tenant dengan Middleware Go & Caddy On-Demand TLS',
    excerpt:
      'How host/subdomain slug resolution and an internal TLS verification endpoint keep custom institutional domains secure without manual Nginx edits.',
    excerptId:
      'Bagaimana resolusi slug subdomain dan endpoint verifikasi TLS internal mengamankan domain kustom tiap lembaga tanpa konfigurasi manual.',
    tags: ['Go', 'PostgreSQL', 'Caddy TLS'],
    relatedRepoUrl: 'https://github.com/rizaadev/ppdb',
    sections: [
      {
        heading: '1. Resolving Tenant Context at the Edge of Every Request',
        headingId: '1. Resolusi Konteks Tenant di Lapisan Awal Request',
        body: 'Instead of scattering tenant checks across handlers, a single chi middleware inspects the Host header (custom domain or subdomain) and optional X-Tenant-Slug fallback, resolves the tenant record once via pgx, and injects an immutable TenantContext into r.Context().',
        bodyId:
          'Alih-alih menyebar pengecekan tenant di setiap handler, satu middleware chi membaca header Host (domain kustom atau subdomain) serta fallback X-Tenant-Slug, mengambil data tenant sekali via pgx, lalu menyuntikkan TenantContext immutable ke dalam r.Context().',
      },
      {
        heading: '2. Safe On-Demand TLS Without Certificate Abuse',
        headingId: '2. Caddy On-Demand TLS Aman dari Penyalahgunaan Sertifikat',
        body: 'Caddy asks /internal/tls/verify?domain=<host> before issuing an ACME certificate. Returning HTTP 200 strictly for verified active tenants guarantees zero manual reverse-proxy edits while blocking arbitrary wildcard certificate exhaustion.',
        bodyId:
          'Caddy menanyakan /internal/tls/verify?domain=<host> sebelum menerbitkan sertifikat ACME. Dengan hanya mengembalikan HTTP 200 untuk domain lembaga terverifikasi, onboarding HTTPS berjalan otomatis tanpa edit Nginx manual sekaligus mencegah serangan kuota sertifikat.',
      },
      {
        heading: '3. Scoped Queries & Terminology Adaptation',
        headingId: '3. Isolasi Query & Adaptasi Terminologi Lembaga',
        body: 'Every repository method requires tenant.ID as its first argument. The same backend cleanly renders SPMB (school), PMBM (madrasah), or Mandiri (pesantren) labels and color themes from tenant metadata.',
        bodyId:
          'Setiap fungsi repository mewajibkan tenant.ID sebagai parameter pertama. Satu backend yang sama otomatis menyesuaikan label SPMB (sekolah), PMBM (madrasah), atau Mandiri (pesantren) beserta tema warna dari metadata tenant.',
      },
    ],
    codeSnippet: {
      filename: 'internal/tls/verify_handler.go',
      language: 'Go',
      summary: 'Internal Caddy ask endpoint verifying custom tenant domains before SSL issuance.',
      summaryId: 'Endpoint internal untuk Caddy yang memverifikasi domain kustom tenant sebelum penerbitan SSL.',
      code: `func (h *Handler) VerifyDomain(w http.ResponseWriter, r *http.Request) {
  domain := strings.ToLower(strings.TrimSpace(r.URL.Query().Get("domain")))
  if domain == "" {
    w.WriteHeader(http.StatusBadRequest)
    return
  }
  allowed, err := h.tenants.IsActiveCustomDomain(r.Context(), domain)
  if err != nil || !allowed {
    w.WriteHeader(http.StatusForbidden)
    return
  }
  w.WriteHeader(http.StatusOK)
}`,
    },
  },
  {
    id: 'note-presigned',
    code: 'NOTE // 02',
    readTime: '3 min • Performance',
    readTimeId: '3 mnt • Performa',
    title: 'Direct-to-MinIO Presigned Uploads + Client Compression',
    titleId: 'Unggah Presigned Langsung ke MinIO + Kompresi Klien',
    excerpt:
      'Eliminating backend memory spikes during peak student enrollment by compressing images client-side and streaming directly to object storage.',
    excerptId:
      'Menghilangkan lonjakan memori server saat puncak pendaftaran dengan kompresi gambar di browser dan unggah langsung ke object storage.',
    tags: ['MinIO / S3', 'React', 'Scale'],
    relatedRepoUrl: 'https://github.com/rizaadev/ppdb',
    sections: [
      {
        heading: '1. Why Proxying Multipart Uploads Breaks Under Peak Load',
        headingId: '1. Mengapa Proxy Multipart Rentan Saat Puncak Pendaftaran',
        body: 'During student enrollment peaks, hundreds of parents upload 5–12 MB phone photos simultaneously. Buffering those binaries through the API server spikes RAM usage and ties up worker goroutines.',
        bodyId:
          'Saat puncak pendaftaran, ratusan orang tua mengunggah foto berkas 5–12 MB secara bersamaan. Mem-buffer file tersebut lewat API server memicu lonjakan RAM dan mengikat koneksi server terlalu lama.',
      },
      {
        heading: '2. Client-Side Downscaling + Short-Lived Presigned PUT',
        headingId: '2. Kompresi di Browser + Presigned PUT Berumur Pendek',
        body: 'The React wizard compresses photos in-browser before requesting a 5-minute presigned PUT URL scoped to tenant_id/registration_id/doc_type. The API verifies MIME & byte ceiling, then the browser uploads straight to MinIO/S3.',
        bodyId:
          'Wizard React mengompresi foto langsung di browser sebelum meminta presigned PUT URL berdurasi 5 menit khusus untuk tenant_id/registration_id/doc_type. Server cukup memvalidasi MIME & batas ukuran, lalu browser mengunggah langsung ke MinIO/S3.',
      },
    ],
    codeSnippet: {
      filename: 'src/lib/uploadDocument.ts',
      language: 'TypeScript',
      summary: 'Two-step presigned upload contract keeping large binary streams off the Go API.',
      summaryId: 'Kontrak unggah presigned dua tahap agar aliran file biner tidak membebani Go API.',
      code: `export async function uploadToPresignedUrl(
  presignUrl: string,
  compressedBlob: Blob,
): Promise<void> {
  const res = await fetch(presignUrl, {
    method: 'PUT',
    headers: { 'Content-Type': compressedBlob.type },
    body: compressedBlob,
  });
  if (!res.ok) {
    throw new Error('Direct object storage upload failed');
  }
}`,
    },
  },
  {
    id: 'note-flutter-web',
    code: 'NOTE // 03',
    readTime: '3 min • Craft',
    readTimeId: '3 mnt • Craft',
    title: 'Designing Calm 60fps Interfaces Across Web & Flutter',
    titleId: 'Merancang Antarmuka 60fps yang Tenang di Web & Flutter',
    excerpt:
      'Why restraining animation to compositor transforms, shared spring pills, and reduced-motion fallbacks produces software that feels expensive.',
    excerptId:
      'Mengapa membatasi animasi pada properti compositor, spring pill konsisten, dan fallback reduced-motion menciptakan rasa produk kelas atas.',
    tags: ['Flutter', 'GSAP', 'UI/UX'],
    relatedRepoUrl: 'https://github.com/rizaadev/riza-portfolio',
    sections: [
      {
        heading: '1. Animate Only GPU-Composited Properties',
        headingId: '1. Hanya Animasikan Properti GPU Compositor',
        body: 'Animating width, height, or top/left triggers layout recalculations on every frame. Sticking strictly to transform (translate/scale) and opacity keeps both React/GSAP web pages and Flutter Impeller animations locked at 60fps.',
        bodyId:
          'Menganimasikan width, height, atau top/left memicu kalkulasi layout ulang di tiap frame. Dengan membatasi animasi pada transform (translate/scale) dan opacity, baik web React/GSAP maupun Flutter Impeller tetap stabil di 60fps.',
      },
      {
        heading: '2. Reduced-Motion & Keyboard Focus as First-Class Defaults',
        headingId: '2. Reduced-Motion & Fokus Keyboard sebagai Standar Bawaan',
        body: 'Every scroll trigger, shared layoutId spring, and interactive modal checks prefers-reduced-motion and restores keyboard focus on close so polish never compromises accessibility.',
        bodyId:
          'Setiap scroll trigger, shared layoutId spring, dan modal interaktif selalu memeriksa prefers-reduced-motion serta mengembalikan fokus keyboard saat ditutup agar keindahan visual tetap aksesibel.',
      },
    ],
    codeSnippet: {
      filename: 'src/hooks/useMotionBudget.ts',
      language: 'TypeScript',
      summary: 'Compositor-only spring configuration with automatic reduced-motion bypass.',
      summaryId: 'Konfigurasi spring khusus compositor dengan bypass otomatis untuk reduced-motion.',
      code: `export function springOrInstant(reduced: boolean) {
  return reduced
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 420, damping: 34 };
}`,
    },
  },
] as const;

export const COLLABORATION_GUARANTEES: readonly CollaborationGuarantee[] = [
  {
    index: '01',
    title: 'Clear Architecture Before Code',
    titleId: 'Arsitektur Jelas Sebelum Koding',
    detail: 'Every engagement begins with explicit domain models, API contracts, and milestone checkpoints.',
    detailId: 'Setiap proyek dimulai dengan pemodelan domain, kontrak API, dan milestone pengerjaan yang transparan.',
  },
  {
    index: '02',
    title: 'Verified Across Real Viewports',
    titleId: 'Terverifikasi di Desktop & Mobile',
    detail: 'Zero horizontal overflow, strict TypeScript builds, and keyboard-accessible components before handoff.',
    detailId: 'Nol overflow horizontal, kompilasi TypeScript ketat, dan komponen aksesibel sebelum serah terima.',
  },
  {
    index: '03',
    title: 'Clean Maintainable Handoff',
    titleId: 'Serah Terima Kode yang Rapi',
    detail: 'Readable Git history, modular folders, and clear environment configuration so teams scale effortlessly.',
    detailId: 'Riwayat Git terstruktur, folder modular, dan dokumentasi konfigurasi jelas agar tim mudah melanjutkan.',
  },
] as const;

export const EXPERIENCES: readonly ExperienceEntry[] = [
  {
    id: 'exp-fullstack-saas',
    role: 'Full-Stack Web & Mobile Developer',
    roleId: 'Full-Stack Web & Mobile Developer',
    company: 'Independent Product Engineering (@rizaadev)',
    period: '2024 — Present',
    track: 'web',
    trackLabel: 'Full-Stack Web & SaaS',
    trackLabelId: 'Web Full-Stack & SaaS',
    summary:
      'Architecting and shipping multi-tenant SaaS platforms, high-craft web portfolios, and full-stack TypeScript & Go services tailored for real-world institutional and business workflows.',
    summaryId:
      'Merancang dan merilis platform SaaS multi-tenant, web portofolio berkelas studio, serta layanan full-stack Go & TypeScript untuk kebutuhan lembaga dan bisnis nyata.',
    highlights: [
      'Engineered the SPMB/PMBM Multi-Tenant SaaS (Go chi + pgx, PostgreSQL, React TS, MinIO/S3, Caddy On-Demand TLS).',
      'Built full-stack TypeScript applications including Tech & Finance News and custom editorial web portfolios.',
      'Applied strict TypeScript builds, Vitest suites, WebP media pipelines, and accessible UI craft across releases.',
    ],
    highlightsId: [
      'Membangun SaaS Multi-Tenant SPMB/PMBM (Go chi + pgx, PostgreSQL, React TS, MinIO/S3, Caddy On-Demand TLS).',
      'Mengembangkan aplikasi full-stack TypeScript seperti Tech & Finance News serta web portofolio editorial interaktif.',
      'Menerapkan build TypeScript ketat, pengujian Vitest, optimasi WebP, dan standar aksesibilitas WCAG AA.',
    ],
    stack: ['Go', 'TypeScript', 'React 19', 'PostgreSQL', 'MinIO / S3', 'Caddy'],
  },
  {
    id: 'exp-mobile-flutter',
    role: 'Cross-Platform Mobile Developer (Flutter & Expo)',
    roleId: 'Developer Mobile Lintas-Platform (Flutter & Expo)',
    company: 'Mobile Product & Utility Builds',
    period: '2023 — Present',
    track: 'mobile',
    trackLabel: 'Mobile Engineering',
    trackLabelId: 'Rekayasa Mobile',
    summary:
      'Developing cross-platform Android, iOS, and desktop Flutter applications spanning cloud-synced productivity tools, media utilities, and end-to-end institutional exam systems.',
    summaryId:
      'Mengembangkan aplikasi Flutter lintas-platform Android, iOS, dan desktop mulai dari produktivitas cloud, utilitas media, hingga sistem ujian lembaga end-to-end.',
    highlights: [
      'Shipped Aura-Note (Flutter + Firebase), Nexus-PDF (5 OS targets), Lumina-Galery, SmartCalc-Hub, and SwiftDown.',
      'Delivered an end-to-end Flutter Android entrance exam suite paired with a dedicated assessment backend API.',
      'Focused on 60fps interaction budgets, clean state separation, and distraction-free touch ergonomics.',
    ],
    highlightsId: [
      'Merilis Aura-Note (Flutter + Firebase), Nexus-PDF (5 target OS), Lumina-Galery, SmartCalc-Hub, dan SwiftDown.',
      'Menyelesaikan sistem ujian tes masuk Flutter Android (APK) terintegrasi dengan backend evaluasi.',
      'Menjaga animasi 60fps, pemisahan state yang bersih, serta ergonomi sentuhan bebas distraksi.',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'React Native / Expo', 'Android APK', 'REST API'],
  },
  {
    id: 'exp-systems-ui',
    role: 'UI Systems & Creative Frontend Engineer',
    roleId: 'UI Systems & Creative Frontend Engineer',
    company: 'Web Design Systems & Client Builds',
    period: '2022 — Present',
    track: 'systems',
    trackLabel: 'Systems & UI',
    trackLabelId: 'Sistem & UI',
    summary:
      'Translating visual identity into high-craft interactive websites using Tailwind CSS v4, GSAP ScrollTrigger choreography, Motion springs, and strict accessibility checks.',
    summaryId:
      'Menerjemahkan identitas visual menjadi website interaktif berkelas tinggi dengan Tailwind CSS v4, koreografi GSAP ScrollTrigger, Motion spring, dan audit aksesibilitas ketat.',
    highlights: [
      'Crafted interactive editorial portfolios (Rojul Portfolio & rija.dev) with custom motion choreography and zero console errors.',
      'Standardized semantic color tokens, self-hosted variable fonts, keyboard focus traps, and reduced-motion parity.',
      'Built Python & Node automation workflows for asset optimization, bot workflows, and visual verification.',
    ],
    highlightsId: [
      'Membangun portofolio editorial interaktif (Rojul Portfolio & rija.dev) dengan koreografi motion kustom dan nol error console.',
      'Menstandardisasi token warna semantik, font variabel self-hosted, focus trap keyboard, dan dukungan reduced-motion.',
      'Membuat alur otomasi Python & Node untuk optimasi aset, skrip otomasi, serta verifikasi visual otomatis.',
    ],
    stack: ['Tailwind CSS v4', 'GSAP', 'Motion', 'Lenis', 'Python', 'Playwright / CDP'],
  },
] as const;

export const CREDENTIALS: readonly CredentialEntry[] = [
  {
    title: 'Full-Stack Web & Multi-Tenant Architecture',
    titleId: 'Arsitektur Web Full-Stack & Multi-Tenant',
    institution: 'Go · TypeScript · PostgreSQL',
    period: 'Core Track',
    detail:
      'Designing isolated SaaS data models, type-safe HTTP APIs, RBAC authentication, and clean React frontends.',
    detailId:
      'Merancang isolasi data SaaS, API HTTP yang aman, autentikasi RBAC, serta antarmuka React modern.',
  },
  {
    title: 'Cross-Platform Mobile Engineering',
    titleId: 'Rekayasa Mobile Lintas-Platform',
    institution: 'Flutter · Dart · Firebase · Expo',
    period: 'Core Track',
    detail:
      'Shipping cohesive Android, iOS, and desktop applications with responsive layouts and smooth 60fps interaction.',
    detailId:
      'Merilis aplikasi Android, iOS, dan desktop konsisten dengan layout adaptif serta interaksi mulus 60fps.',
  },
  {
    title: 'Performance, SEO & Accessibility Discipline',
    titleId: 'Disiplin Performa, SEO & Aksesibilitas',
    institution: 'Quality Standard',
    period: 'Core Standard',
    detail:
      'WebP asset compression, custom Open Graph metadata, WCAG AA contrast, keyboard navigation, and reduced-motion parity.',
    detailId:
      'Kompresi aset WebP, metadata Open Graph kustom, kontras WCAG AA, navigasi keyboard, dan paritas reduced-motion.',
  },
] as const;

export const BRAND_MOCK_ASSETS: readonly BrandMockAsset[] = [
  {
    id: 'portrait-real',
    code: 'ID // 01',
    title: 'Rijal Umami — Portrait',
    titleId: 'Rijal Umami — Potret Utama',
    subtitle: 'Personal Brand Anchor',
    caption:
      'Authentic portrait of Rijal Umami (@rizaadev) — Software Engineer & Full-Stack Web/Mobile Developer based in Lampung, Indonesia.',
    captionId:
      'Potret asli Rijal Umami (@rizaadev) — Software Engineer & Full-Stack Web/Mobile Developer yang berbasis di Lampung, Indonesia.',
    tag: 'Verified Portrait',
    tagId: 'Foto Asli',
    imageSrc: '/assets/rija-portrait.webp',
    imageAlt: 'Portrait of Rijal Umami — Software Engineer & Web and Mobile Developer',
    width: 943,
    height: 1668,
    accent: '#22D3EE',
    replaceHint: 'public/assets/rija-portrait.webp (WebP 45KB)',
    isRealPhoto: true,
  },
  {
    id: 'workspace-desk',
    code: 'MOCK // 02',
    title: 'Dual-Platform Workbench',
    titleId: 'Meja Kerja Web & Mobile',
    subtitle: 'Web + Mobile Environment',
    caption:
      'Minimalist studio desk visual representing daily work across Go/React web consoles and Flutter mobile devices.',
    captionId:
      'Visual meja kerja studio minimalis yang merepresentasikan alur kerja harian di konsol web Go/React dan perangkat mobile Flutter.',
    tag: 'Studio Mock',
    tagId: 'Mock Studio',
    imageSrc: '/assets/mock-workspace-desk.webp',
    imageAlt: 'Minimalist developer desk workspace visual with laptop and smartphone',
    width: 1280,
    height: 714,
    accent: '#10B981',
    replaceHint: 'public/assets/mock-workspace-desk.webp (WebP 45KB)',
  },
  {
    id: 'brand-collateral',
    code: 'MOCK // 03',
    title: 'Monogram & Brand Collateral',
    titleId: 'Monogram R/ & Identitas Brand',
    subtitle: 'R/ Personal Identity Mark',
    caption:
      'Architectural stationery study featuring the geometric R/ monogram debossed on matte obsidian stock against alabaster stone.',
    captionId:
      'Studi identitas visual menampilkan monogram geometris R/ pada material obsidian matte di atas permukaan batu alabaster.',
    tag: 'Brand Study',
    tagId: 'Studi Brand',
    imageSrc: '/assets/mock-brand-card.webp',
    imageAlt: 'Personal branding stationery study showing R/ monogram on obsidian cards',
    width: 1200,
    height: 896,
    accent: '#22D3EE',
    replaceHint: 'public/assets/mock-brand-card.webp (WebP 44KB)',
  },
  {
    id: 'mobile-ergonomics',
    code: 'MOCK // 04',
    title: 'Mobile Ergonomics & Touch Craft',
    titleId: 'Ergonomi Mobile & Sentuhan UI',
    subtitle: 'Native-Feel Product Focus',
    caption:
      'Close-up mobile framing reflecting real-device attention to thumb reachability, crisp dark contrast, and 60fps fluidity.',
    captionId:
      'Visual close-up perangkat mobile yang mencerminkan fokus pada jangkauan ibu jari, kontras mode gelap, dan kelancaran 60fps.',
    tag: 'Hardware Mock',
    tagId: 'Mock Perangkat',
    imageSrc: '/assets/mock-mobile-hand.webp',
    imageAlt: 'Editorial close-up of a hand holding a smartphone showing a dark-mode app UI',
    width: 1200,
    height: 896,
    accent: '#FF6B4A',
    replaceHint: 'public/assets/mock-mobile-hand.webp (WebP 56KB)',
  },
] as const;

export const BRAND_SWATCHES: readonly BrandSwatch[] = [
  { name: 'Midnight Ink', token: '--color-midnight', hex: '#070B12', role: 'Primary Canvas' },
  { name: 'Deep Slate', token: '--color-slate-deep', hex: '#0E1522', role: 'Elevated Surface' },
  { name: 'Alabaster', token: '--color-alabaster', hex: '#F3F6FA', role: 'Editorial Sheet', textDark: true },
  { name: 'Electric Cyan', token: '--color-cyan-electric', hex: '#22D3EE', role: 'Signal Accent', textDark: true },
  { name: 'Emerald Sync', token: '--color-emerald', hex: '#10B981', role: 'Healthy Status', textDark: true },
  { name: 'Coral Pulse', token: '--color-coral', hex: '#FF6B4A', role: 'Editorial Highlight', textDark: true },
] as const;

export const BRAND_TYPOGRAPHY: readonly BrandTypeSpecimen[] = [
  {
    label: 'Display / Architecture',
    family: 'Bricolage Grotesque',
    role: 'Structural headings & numeric benchmarks',
    sample: 'Precision Engineering 01—09',
    fontClass: 'font-display font-bold tracking-tight',
  },
  {
    label: 'Editorial / Voice',
    family: 'Newsreader Italic',
    role: 'Human craft emphasis & personal signature',
    sample: 'Quiet craft, tactile clarity.',
    fontClass: 'font-serif-editorial italic font-normal',
  },
  {
    label: 'Technical / Telemetry',
    family: 'JetBrains Mono',
    role: 'System indices, tokens & API contracts',
    sample: 'rija.dev // @rizaadev',
    fontClass: 'font-mono text-sm',
  },
] as const;

export const DEVELOPER_ETHOS_PILLARS: readonly DeveloperEthosPillar[] = [
  {
    index: '01',
    label: 'Architecture',
    labelId: 'Arsitektur',
    statement: 'Systems that stay calm under real-world load.',
    statementId: 'Sistem yang tetap tenang di bawah beban dunia nyata.',
  },
  {
    index: '02',
    label: 'Interface',
    labelId: 'Antarmuka',
    statement: 'Software you can feel in every frame and gesture.',
    statementId: 'Perangkat lunak yang terasa presisi di setiap frame dan gestur.',
  },
  {
    index: '03',
    label: 'Ownership',
    labelId: 'Kepemilikan',
    statement: 'From first schema commit to measurable production scale.',
    statementId: 'Dari commit skema pertama hingga skala produksi terukur.',
  },
] as const;
