export type Severity = 'critical' | 'major' | 'minor' | 'suggestion';
export type Category = 'heuristics' | 'accessibility' | 'visual' | 'interaction' | 'mobile' | 'content' | 'keyword' | 'on-page' | 'ai-eo' | 'schema';
export type Effort = 'low' | 'medium' | 'high';

export interface AuditIssue {
  id: string;
  category: Category;
  severity: Severity;
  title: string;
  description: string;
  impact: string;
  wcag: string | null;
  heuristic: string | null;
  recommendation: string;
  codeExample: string | null;
  effort: Effort;
  vibePromptContext: string;
}

export interface BaseAuditData {
  id: string;
  timestamp: number;
  productName: string;
  overallScore: number;
  summary: string;
  scores: Record<string, number>;
  issues: AuditIssue[];
  strengths: string[];
  quickWins: string[];
  priorityMatrix: {
    doFirst: string[];
    schedule: string[];
    delegate: string[];
    defer: string[];
  };
}

export interface AuditData extends BaseAuditData {
  type: 'ux';
  context: AuditContext;
}


export interface AuditContext {
  productName: string;
  description: string;
  audience: string[];
  goals: string[];
  platform: string;
  concerns: string[];
  focusArea?: string;
  fullDescription: string;
  imageData?: string; // base64
}

export interface SeoContext {
  productName: string;
  url: string;
  keywords: string[];
  competitors: string[];
  intent: 'informational' | 'transactional' | 'navigational';
  optimizeFor: 'traditional' | 'ai' | 'both';
  description: string;
}

export interface KeywordAnalysis {
  keyword: string;
  presence: 'found' | 'missing' | 'weak';
  density: number;
  variants: string[];
  intentMatch: number;
  recommendation: string;
}

export interface SeoAuditData extends BaseAuditData {
  type: 'seo';
  context: SeoContext;
  keywordAnalysis: KeywordAnalysis[];
  aiEoSignals: {
    label: string;
    status: 'pass' | 'fail';
    fix: string;
  }[];
  competitorGaps: string[];
}

export interface OptimizationContext {
  productName: string;
  description: string;
  audience: string[];
  goals: string[];
  platform: string;
  concerns: string[];
  focusArea: string;
  fullDescription: string;
  url: string;
  keywords: string[];
  competitors: string[];
  intent: 'informational' | 'transactional' | 'navigational';
  optimizeFor: 'traditional' | 'ai' | 'both';
}

export interface ContentRewrite {
  id: string;
  section: string;
  currentContent: string;
  optimizedContent: string;
  reason: string;
  expectedImpact: string;
  confidence: number;
}

export interface CtaOptimization {
  element: string;
  originalText: string;
  optimizedText: string;
  reason: string;
  psychologicalTrigger: string;
}

export interface FaqSuggestion {
  question: string;
  answer: string;
  schemaSnippet: string;
  searchType: string;
}

export interface EntityGap {
  entity: string;
  relevance: string;
  gapDescription: string;
  contentToInclude: string;
}

export interface EeatImprovement {
  aspect: 'Experience' | 'Expertise' | 'Authoritativeness' | 'Trustworthiness';
  gap: string;
  recommendation: string;
  fullRewriteText: string;
}

export interface SeoEnhancement {
  titleTag: string;
  metaDescription: string;
  h1: string;
  h2Structure: string[];
}

export interface PromptCoverageAnalysisItem {
  query: string;
  platform: string;
  coverageScore: number;
  missingInformation: string;
  recommendedContent: string;
}

export interface AdvancedOptimizationData {
  id: string;
  type: 'optimization';
  timestamp: number;
  productName: string;
  
  optimizationScore: number;
  seoScore: number;
  aiSeoScore: number;
  citationReadiness: number;
  promptCoverage: number;
  entityCoverage: number;
  eeatScore: number;
  conversionScore: number;

  contentRewrites: ContentRewrite[];
  ctaOptimizations: CtaOptimization[];
  faqSuggestions: FaqSuggestion[];
  entityGaps: EntityGap[];
  eeatImprovements: EeatImprovement[];
  seoEnhancements: SeoEnhancement;
  aiOverviewVersion: string;
  citationReadySummary: string;
  promptCoverageAnalysis: PromptCoverageAnalysisItem[];
  fullPageRewrite: string;
  implementationPriority: {
    critical: string[];
    high: string[];
    medium: string[];
    low: string[];
  };
  context: OptimizationContext;
}

