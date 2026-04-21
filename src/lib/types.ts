export type Severity = "critical" | "error" | "warning" | "info";

export type SourceTag =
  | "Java"
  | "Python"
  | "Node.js"
  | "System"
  | "Web Server"
  | "Database"
  | "Security"
  | "Network"
  | "General";

export interface ErrorPattern {
  regex: RegExp;
  category: string;
  severity: Severity;
  fix: string;
  tag: SourceTag;
}

export interface DetectedIssue {
  id: string;
  line: number;
  text: string;
  category: string;
  severity: Severity;
  fix: string;
  tag: SourceTag;
  timestamp?: string;
}

export interface TimelinePoint {
  hour: string;
  critical: number;
  error: number;
  warning: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}

export interface ParseResult {
  issues: DetectedIssue[];
  timeline: TimelinePoint[];
  categories: ChartDataPoint[];
  sources: ChartDataPoint[];
  severity: Record<Severity, number>;
  totalLines: number;
  totalIssues: number;
  healthScore: number;
  parseTimeMs: number;
}

export interface AIAnalysis {
  summary: string;
  rootCause: string;
  fixes: string[];
  riskLevel: "critical" | "high" | "medium" | "low";
  pattern: string;
}

export type AppState = "landing" | "analyzing" | "dashboard";
