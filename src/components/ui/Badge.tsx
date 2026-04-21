"use client";

import { cn } from "@/lib/utils";
import type { Severity, SourceTag } from "@/lib/types";

const SEVERITY_STYLE: Record<Severity, { bg: string; fg: string; border: string }> = {
  critical: {
    bg: "var(--critical-subtle)",
    fg: "var(--critical)",
    border: "var(--critical-border)",
  },
  error: {
    bg: "var(--error-subtle)",
    fg: "var(--error)",
    border: "var(--error-border)",
  },
  warning: {
    bg: "var(--warning-subtle)",
    fg: "var(--warning)",
    border: "var(--warning-border)",
  },
  info: {
    bg: "var(--info-subtle)",
    fg: "var(--info)",
    border: "var(--info-border)",
  },
};

const SOURCE_COLOR: Record<SourceTag, string> = {
  Java: "var(--tag-java)",
  Python: "var(--tag-python)",
  "Node.js": "var(--tag-node)",
  System: "var(--tag-system)",
  "Web Server": "var(--tag-web)",
  Database: "var(--tag-database)",
  Security: "var(--tag-security)",
  Network: "var(--tag-network)",
  General: "var(--tag-general)",
};

function hexWithAlpha(varName: string, alpha: number): string {
  // We can't resolve CSS vars here — use a subtle fixed rgba wash
  // keyed off the color, which we pass via inline style.
  return `color-mix(in srgb, ${varName} ${alpha * 100}%, transparent)`;
}

export function SeverityBadge({
  severity,
  className,
}: {
  severity: Severity;
  className?: string;
}) {
  const s = SEVERITY_STYLE[severity];
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center rounded-full border px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]",
        className,
      )}
      style={{ background: s.bg, color: s.fg, borderColor: s.border }}
    >
      {severity}
    </span>
  );
}

export function SourceBadge({ tag, className }: { tag: SourceTag; className?: string }) {
  const color = SOURCE_COLOR[tag];
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center rounded-full border px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]",
        className,
      )}
      style={{
        color,
        background: hexWithAlpha(color, 0.08),
        borderColor: hexWithAlpha(color, 0.22),
      }}
    >
      {tag}
    </span>
  );
}

export function LineBadge({ line }: { line: number }) {
  return (
    <span
      className="inline-flex h-[22px] items-center rounded-full border px-2 font-mono text-[10px] font-medium uppercase tracking-[0.06em]"
      style={{
        color: "var(--text-tertiary)",
        background: "var(--bg-subtle)",
        borderColor: "var(--border-default)",
      }}
    >
      L{line}
    </span>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      className="inline-flex h-[22px] items-center rounded-full border px-2 font-mono text-[10px] font-medium uppercase tracking-[0.06em]"
      style={{
        color: "var(--text-secondary)",
        background: "var(--bg-subtle)",
        borderColor: "var(--border-default)",
      }}
    >
      {category}
    </span>
  );
}

export function RiskBadge({
  risk,
}: {
  risk: "critical" | "high" | "medium" | "low";
}) {
  const map = {
    critical: { bg: "var(--critical-subtle)", fg: "var(--critical)", border: "var(--critical-border)" },
    high: { bg: "var(--error-subtle)", fg: "var(--error)", border: "var(--error-border)" },
    medium: { bg: "var(--warning-subtle)", fg: "var(--warning)", border: "var(--warning-border)" },
    low: { bg: "var(--success-subtle)", fg: "var(--success)", border: "var(--success-border)" },
  }[risk];
  return (
    <span
      className="inline-flex h-[22px] items-center rounded-full border px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]"
      style={{ background: map.bg, color: map.fg, borderColor: map.border }}
    >
      {risk} risk
    </span>
  );
}
