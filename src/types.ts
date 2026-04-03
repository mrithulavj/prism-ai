export type Severity = 'critical' | 'major' | 'minor' | 'suggestion';
export type Category = 'heuristics' | 'accessibility' | 'visual' | 'interaction' | 'mobile' | 'content';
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

export interface AuditData {
  id: string;
  timestamp: number;
  productName: string;
  overallScore: number;
  summary: string;
  scores: {
    heuristics: number;
    accessibility: number;
    visual: number;
    interaction: number;
    mobile: number;
    content: number;
  };
  issues: AuditIssue[];
  strengths: string[];
  quickWins: string[];
  priorityMatrix: {
    doFirst: string[];
    schedule: string[];
    delegate: string[];
    defer: string[];
  };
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
