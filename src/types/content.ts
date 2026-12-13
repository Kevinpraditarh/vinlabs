export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  problemsSolved: LocalizedText[];
  capabilities: LocalizedText[];
  ctaLabel: LocalizedText;
  visualType:
    | "custom-software"
    | "web-app"
    | "mobile-app"
    | "enterprise-integration"
    | "ai-automation"
    | "cloud-infra"
    | "product-design"
    | "it-consulting";
  universeNodeId: string;
}

export interface UniverseNode {
  id: string;
  code: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
  x: number; // 0..1000 SVG coordinate
  y: number; // 0..600 SVG coordinate
  description: LocalizedText;
  relatedCapabilities: LocalizedText[];
  connectedTo: string[];
  serviceAnchorId: string;
  ctaLabel: LocalizedText;
}

export interface ExplorerOption {
  id: string;
  label: LocalizedText;
  description?: LocalizedText;
}

export interface SolutionRecommendation {
  title: LocalizedText;
  summary: LocalizedText;
  architectureNote: LocalizedText;
  capabilities: LocalizedText[];
  suggestedScope: {
    phase: string;
    label: LocalizedText;
    detail: LocalizedText;
  }[];
  nextSteps: LocalizedText[];
  suggestedCategory: string;
}

export interface IndustryItem {
  id: string;
  code: string;
  name: LocalizedText;
  statusTag: LocalizedText;
  focusSummary: LocalizedText;
  keySystems: LocalizedText[];
}

export interface CaseStudy {
  slug: string;
  code: string;
  isSampleTemplate: boolean;
  sampleNotice: LocalizedText;
  title: LocalizedText;
  industry: LocalizedText;
  engagementType: LocalizedText;
  overview: LocalizedText;
  challenge: LocalizedText;
  solutionApproach: LocalizedText;
  techStack: string[];
  implementationProcess: {
    stage: string;
    title: LocalizedText;
    detail: LocalizedText;
  }[];
  expectedOutcomes: LocalizedText[];
  architectureHighlights: LocalizedText[];
  visualAccent: "grid" | "nodes" | "layers";
}

export interface JournalArticle {
  slug: string;
  code: string;
  category: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  readingTimeMinutes: number;
  publishedLabel: LocalizedText;
  authorRole: LocalizedText;
  tags: string[];
  sections: {
    heading: LocalizedText;
    paragraphs: LocalizedText[];
    callout?: {
      label: LocalizedText;
      content: LocalizedText;
    };
  }[];
  keyTakeaways: LocalizedText[];
}

export interface ProcessStep {
  number: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText[];
}

export interface TechCategory {
  id: string;
  code: string;
  name: LocalizedText;
  note: LocalizedText;
  items: {
    name: string;
    role: LocalizedText;
    badge: string;
  }[];
}

export interface AssessmentQuestion {
  id: string;
  dimensionId: string;
  dimensionLabel: LocalizedText;
  question: LocalizedText;
  options: {
    score: number; // 1 to 4
    label: LocalizedText;
    detail: LocalizedText;
  }[];
}

export interface MaturityBand {
  id: string;
  minPercent: number;
  maxPercent: number;
  stageLabel: LocalizedText;
  headline: LocalizedText;
  explanation: LocalizedText;
  recommendations: LocalizedText[];
  nextSteps: LocalizedText[];
}

export interface InquiryPrefill {
  source?: "solution-explorer" | "maturity-assessment" | "capability" | "direct";
  industry?: string;
  category?: string;
  description?: string;
}
