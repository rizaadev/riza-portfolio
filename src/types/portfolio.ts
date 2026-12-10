export type SectionId =
  | 'hero'
  | 'manifesto'
  | 'identity'
  | 'projects'
  | 'capabilities'
  | 'lab'
  | 'stack'
  | 'opensource'
  | 'experience'
  | 'contact';

export interface NavItem {
  id: SectionId;
  code: string;
  label: string;
  labelId: string;
}

export type ProjectCategory = 'all' | 'web' | 'mobile' | 'systems';
export type ViewportMode = 'web' | 'mobile';

export interface ProjectMockupSpec {
  appName: string;
  domain: string;
  statusLabel: string;
  accentColor: string;
  kpis: { label: string; value: string; delta: string }[];
  modules: { title: string; subtitle: string; state: string }[];
  mobileScreenTitle: string;
  mobileActionLabel: string;
  architectureFlow: [string, string, string];
}

export interface EngineeringTradeOff {
  problem: string;
  problemId: string;
  constraint: string;
  constraintId: string;
  decision: string;
  decisionId: string;
  result: string;
  resultId: string;
}

export interface BeforeAfterMetric {
  label: string;
  labelId: string;
  beforeLabel: string;
  afterLabel: string;
  beforePct: number;
  afterPct: number;
  improvementTag: string;
}

export interface CodeContractSnippet {
  filename: string;
  language: string;
  summary: string;
  summaryId: string;
  code: string;
}

export interface CaseStudy {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  subtitleId: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  categoryLabelId: string;
  year: string;
  role: string;
  roleId: string;
  githubUrl: string;
  liveUrl?: string;
  platformTags: string[];
  stack: string[];
  heroMetric: string;
  heroMetricLabel: string;
  heroMetricLabelId: string;
  summary: string;
  summaryId: string;
  architectureNotes: string[];
  architectureNotesId: string[];
  outcomes: string[];
  outcomesId: string[];
  tradeOff: EngineeringTradeOff;
  beforeAfter: BeforeAfterMetric[];
  codeSnippet: CodeContractSnippet;
  accent: string;
  surfaceTint: string;
  mockup: ProjectMockupSpec;
}

export interface CapabilityPillar {
  id: 'web' | 'mobile' | 'systems';
  index: string;
  title: string;
  titleId: string;
  tagline: string;
  taglineId: string;
  description: string;
  descriptionId: string;
  accent: string;
  deliverables: string[];
  deliverablesId: string[];
  standards: string[];
  targetMetric: string;
}

export type StackLayer = 'frontend' | 'mobile' | 'backend' | 'devops';

export interface StackNode {
  id: string;
  shortCode: string;
  name: string;
  layer: StackLayer;
  role: string;
  description: string;
  descriptionId: string;
  accent: string;
  patterns: string[];
  usedIn: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  roleId: string;
  company: string;
  period: string;
  track: 'web' | 'mobile' | 'systems';
  trackLabel: string;
  trackLabelId: string;
  summary: string;
  summaryId: string;
  highlights: string[];
  highlightsId: string[];
  stack: string[];
}

export interface CredentialEntry {
  title: string;
  titleId: string;
  institution: string;
  period: string;
  detail: string;
  detailId: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  labelId: string;
}

export interface ProfileInfo {
  name: string;
  fullName: string;
  brandMark: string;
  githubHandle: string;
  role: string;
  roleId: string;
  availability: string;
  availabilityId: string;
  location: string;
  email: string;
  emailHref: string;
  whatsappUrlBase: string;
  whatsappNumber: string;
  githubUrl: string;
  linkedinUrl: string;
  cvUrl: string;
  cvFilename: string;
  headline: string;
  subheadline: string;
  subheadlineId: string;
  stats: HeroMetric[];
  manifestoIntro: string;
  manifestoIntroId: string;
  engineeringFocusAreas: string[];
  engineeringFocusAreasId: string[];
}

export type HeroViewportMode = 'web' | 'mobile' | 'api';

export interface HeroViewportSpec {
  id: HeroViewportMode;
  label: string;
  badge: string;
  webTitle: string;
  webEndpoint: string;
  webLatency: string;
  webMetrics: { label: string; value: string }[];
  mobileTitle: string;
  mobileSubtitle: string;
  mobileStatus: string;
  apiMethod: 'GET' | 'POST' | 'WS';
  apiPath: string;
  apiPayloadLines: string[];
  contractFilename: string;
  contractSnippet: string;
}

export interface ManifestoPillar {
  id: string;
  index: string;
  title: string;
  titleId: string;
  summary: string;
  summaryId: string;
  metric: string;
  accent: string;
}

export interface TechTickerItem {
  name: string;
  category: string;
}

export interface BrandMockAsset {
  id: string;
  code: string;
  title: string;
  titleId: string;
  subtitle: string;
  caption: string;
  captionId: string;
  tag: string;
  tagId: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  accent: string;
  replaceHint: string;
  isRealPhoto?: boolean;
}

export interface BrandSwatch {
  name: string;
  token: string;
  hex: string;
  role: string;
  textDark?: boolean;
}

export interface BrandTypeSpecimen {
  label: string;
  family: string;
  role: string;
  sample: string;
  fontClass: string;
}

export interface DeveloperEthosPillar {
  index: string;
  label: string;
  labelId: string;
  statement: string;
  statementId: string;
}

export interface OpenSourceRepo {
  id: string;
  name: string;
  language: string;
  languageColor: string;
  category: string;
  summary: string;
  summaryId: string;
  highlights: string[];
  url: string;
  updatedLabel: string;
}

export interface EngineeringNoteSection {
  heading: string;
  headingId: string;
  body: string;
  bodyId: string;
}

export interface EngineeringNote {
  id: string;
  code: string;
  readTime: string;
  readTimeId: string;
  title: string;
  titleId: string;
  excerpt: string;
  excerptId: string;
  tags: string[];
  sections: EngineeringNoteSection[];
  codeSnippet: CodeContractSnippet;
  relatedRepoUrl: string;
}

export interface CollaborationGuarantee {
  index: string;
  title: string;
  titleId: string;
  detail: string;
  detailId: string;
}
