export interface PageSeoMetadata {
  title: string;
  description: string;
  pathQuery?: string;
}

export const SITE_CANONICAL_ORIGIN = 'https://rija-portfolio.rizaa.workers.dev';

export const DEFAULT_SEO: Record<'en' | 'id', PageSeoMetadata> = {
  en: {
    title: 'Rijal Umami (rija.dev) — Software Engineer & Web & Mobile Developer',
    description:
      'Portfolio of Rijal Umami (@rizaadev) — Software Engineer and Full-Stack Web & Mobile Developer building Go & TypeScript SaaS platforms, Flutter cross-platform apps, and high-craft UI systems.',
  },
  id: {
    title: 'Rijal Umami (rija.dev) — Software Engineer & Developer Web & Mobile',
    description:
      'Portofolio Rijal Umami (@rizaadev) — Software Engineer & Full-Stack Web/Mobile Developer untuk platform SaaS Go & TypeScript, aplikasi lintas-platform Flutter, dan sistem UI presisi.',
  },
};

export const CASE_SEO_MAP: Record<string, PageSeoMetadata> = {
  'ppdb-saas': {
    title: 'SPMB / PMBM Multi-Tenant SaaS — Case Study | Rijal Umami (rija.dev)',
    description:
      'Multi-tenant admissions SaaS in Go (chi + pgx), PostgreSQL, React TypeScript, MinIO/S3 presigned uploads, and Caddy On-Demand TLS.',
    pathQuery: '?case=ppdb-saas',
  },
  'aura-note-flutter': {
    title: 'Aura Note (Flutter + Firebase) — Case Study | Rijal Umami (rija.dev)',
    description:
      'Cross-platform Flutter & Firebase note-taking workspace engineered for calm 60fps local-first mobile productivity across Android & iOS.',
    pathQuery: '?case=aura-note-flutter',
  },
  'tech-finance-news': {
    title: 'Tech & Finance News Platform — Case Study | Rijal Umami (rija.dev)',
    description:
      'Full-stack TypeScript publication with React + Vite client and dedicated backend BFF for structured editorial feeds.',
    pathQuery: '?case=tech-finance-news',
  },
  'nexus-lumina-suite': {
    title: 'Nexus PDF & Lumina Suite — Case Study | Rijal Umami (rija.dev)',
    description:
      'Multi-platform Flutter document & media suite targeting Android, iOS, Web, Windows, and Linux with responsive breakpoint shells.',
    pathQuery: '?case=nexus-lumina-suite',
  },
  'exam-assessment-suite': {
    title: 'Entrance Exam Suite (Flutter APK + API) — Case Study | Rijal Umami (rija.dev)',
    description:
      'Integrated Flutter Android entrance exam client and dedicated REST assessment backend engineered for institutional testing.',
    pathQuery: '?case=exam-assessment-suite',
  },
};

export const NOTE_SEO_MAP: Record<string, PageSeoMetadata> = {
  'note-multitenant': {
    title: 'Multi-Tenant Isolation with Go & Caddy TLS — Engineering Note | Rijal Umami',
    description:
      'How subdomain/host slug resolution and internal TLS verification endpoints keep custom institutional domains secure without manual Nginx edits.',
    pathQuery: '?note=note-multitenant',
  },
  'note-presigned': {
    title: 'Direct-to-MinIO Presigned Uploads + Client Compression — Engineering Note | Rijal Umami',
    description:
      'Eliminating backend memory spikes during peak student enrollment by compressing images client-side and streaming directly to S3/MinIO.',
    pathQuery: '?note=note-presigned',
  },
  'note-flutter-web': {
    title: 'Designing Calm 60fps Interfaces Across Web & Flutter — Engineering Note | Rijal Umami',
    description:
      'Why restraining animation to compositor transforms, shared spring pills, and reduced-motion fallbacks produces tactile software.',
    pathQuery: '?note=note-flutter-web',
  },
};

export function resolveDynamicSeo(searchParams: URLSearchParams): PageSeoMetadata {
  const caseId = searchParams.get('case');
  if (caseId && CASE_SEO_MAP[caseId]) {
    return CASE_SEO_MAP[caseId];
  }

  const noteId = searchParams.get('note');
  if (noteId && NOTE_SEO_MAP[noteId]) {
    return NOTE_SEO_MAP[noteId];
  }

  const lang = searchParams.get('lang') === 'id' ? 'id' : 'en';
  return DEFAULT_SEO[lang];
}
