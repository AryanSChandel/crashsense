import type {
  ChartDataPoint,
  DetectedIssue,
  ParseResult,
  Severity,
  TimelinePoint,
} from "./types";
import { matchLine } from "./patterns";
import { generateId, truncate } from "./utils";

const TIMESTAMP_PATTERNS: Array<{ re: RegExp; hourIdx: number }> = [
  // ISO-8601: 2024-01-15T10:30:45 or with space
  { re: /(\d{4}-\d{2}-\d{2})[T\s](\d{2}):\d{2}:\d{2}/, hourIdx: 2 },
  // Apache: 15/Jan/2024:10:30:45
  { re: /\d{2}\/[A-Za-z]{3}\/\d{4}:(\d{2}):\d{2}:\d{2}/, hourIdx: 1 },
  // Syslog: Jan 15 10:30:45
  { re: /[A-Za-z]{3}\s+\d{1,2}\s+(\d{2}):\d{2}:\d{2}/, hourIdx: 1 },
  // Bare HH:MM:SS
  { re: /\b(\d{2}):\d{2}:\d{2}\b/, hourIdx: 1 },
];

function extractHour(line: string): { hour: string | null; timestamp: string | null } {
  for (const { re, hourIdx } of TIMESTAMP_PATTERNS) {
    const m = line.match(re);
    if (m) {
      const hh = m[hourIdx];
      const timestamp = m[0];
      if (hh && /^\d{2}$/.test(hh)) {
        return { hour: `${hh}:00`, timestamp };
      }
    }
  }
  return { hour: null, timestamp: null };
}

function emptyTimeline(): TimelinePoint[] {
  const out: TimelinePoint[] = [];
  for (let h = 0; h < 24; h++) {
    out.push({
      hour: `${h.toString().padStart(2, "0")}:00`,
      critical: 0,
      error: 0,
      warning: 0,
    });
  }
  return out;
}

export function parseLogText(text: string): ParseResult {
  const started = performance.now();

  const lines = text.split(/\r?\n/);
  const issues: DetectedIssue[] = [];
  const severity: Record<Severity, number> = {
    critical: 0,
    error: 0,
    warning: 0,
    info: 0,
  };
  const categoryCount = new Map<string, number>();
  const sourceCount = new Map<string, number>();
  const timelineByHour = new Map<string, TimelinePoint>();
  for (const t of emptyTimeline()) timelineByHour.set(t.hour, t);

  let usedLines = 0;
  lines.forEach((raw, idx) => {
    const line = raw;
    if (!line || line.trim().length === 0) return;
    usedLines++;

    const match = matchLine(line);
    if (!match) return;

    const { hour, timestamp } = extractHour(line);
    const severityKey = match.severity;
    severity[severityKey]++;

    categoryCount.set(match.category, (categoryCount.get(match.category) ?? 0) + 1);
    sourceCount.set(match.tag, (sourceCount.get(match.tag) ?? 0) + 1);

    if (hour && timelineByHour.has(hour)) {
      const slot = timelineByHour.get(hour)!;
      if (severityKey === "critical") slot.critical++;
      else if (severityKey === "error") slot.error++;
      else if (severityKey === "warning") slot.warning++;
    }

    const truncated = truncate(line.trim(), 300);
    issues.push({
      id: generateId(idx + 1, truncated),
      line: idx + 1,
      text: truncated,
      category: match.category,
      severity: severityKey,
      fix: match.fix,
      tag: match.tag,
      timestamp: timestamp ?? undefined,
    });
  });

  // Severity-first ordering: critical → error → warning → info, stable by line
  const severityOrder: Record<Severity, number> = {
    critical: 0,
    error: 1,
    warning: 2,
    info: 3,
  };
  issues.sort((a, b) => {
    const d = severityOrder[a.severity] - severityOrder[b.severity];
    return d !== 0 ? d : a.line - b.line;
  });

  const timeline = Array.from(timelineByHour.values());

  const categories: ChartDataPoint[] = Array.from(categoryCount.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const sources: ChartDataPoint[] = Array.from(sourceCount.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const totalIssues = issues.length;
  const healthScore = Math.max(
    0,
    Math.min(
      100,
      100 - (severity.critical * 15 + severity.error * 5 + severity.warning * 1),
    ),
  );

  const parseTimeMs = Math.max(1, Math.round(performance.now() - started));

  return {
    issues,
    timeline,
    categories,
    sources,
    severity,
    totalLines: usedLines,
    totalIssues,
    healthScore,
    parseTimeMs,
  };
}
