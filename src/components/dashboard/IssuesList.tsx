"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Filter, CheckCircle } from "lucide-react";
import type { DetectedIssue, Severity } from "@/lib/types";
import { Card, CardLabel } from "@/components/ui/Card";
import { cn, formatNumber } from "@/lib/utils";
import { IssueRow } from "./IssueRow";

const FILTERS: Array<{ key: "all" | Severity; label: string; color?: string }> = [
  { key: "all", label: "All" },
  { key: "critical", label: "Critical", color: "var(--critical)" },
  { key: "error", label: "Error", color: "var(--error)" },
  { key: "warning", label: "Warning", color: "var(--warning)" },
];

export function IssuesList({ issues }: { issues: DetectedIssue[] }) {
  const [filter, setFilter] = useState<"all" | Severity>("all");

  const counts = useMemo(() => {
    const c = { all: issues.length, critical: 0, error: 0, warning: 0, info: 0 };
    for (const i of issues) c[i.severity]++;
    return c;
  }, [issues]);

  const filtered = useMemo(
    () => (filter === "all" ? issues : issues.filter((i) => i.severity === filter)),
    [filter, issues],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card padded={false}>
        <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border-default)] px-4 py-3.5 md:px-5">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4" style={{ color: "var(--accent)" }} />
            <CardLabel>Detected Issues</CardLabel>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              const count = counts[f.key];
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "group inline-flex h-[28px] items-center gap-1.5 rounded-full border px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-all duration-150 ease-out",
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]",
                  )}
                  style={{
                    background: active
                      ? f.color
                        ? `color-mix(in srgb, ${f.color} 12%, transparent)`
                        : "var(--bg-active)"
                      : "var(--bg-subtle)",
                    borderColor: active
                      ? f.color ?? "var(--border-hover)"
                      : "var(--border-default)",
                  }}
                >
                  {f.color && (
                    <span
                      className="h-[6px] w-[6px] rounded-full"
                      style={{ background: f.color }}
                    />
                  )}
                  <span>{f.label}</span>
                  <span
                    className="ml-1 font-mono text-[10px] tabular-nums"
                    style={{
                      color: active ? "var(--text-secondary)" : "var(--text-tertiary)",
                    }}
                  >
                    {formatNumber(count)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <CheckCircle
              className="h-8 w-8"
              style={{ color: "var(--success)" }}
              strokeWidth={2}
            />
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              No issues at this severity
            </div>
            <div className="text-[12px] text-[var(--text-tertiary)]">
              Try another filter, or check if your log needs parsing.
            </div>
          </div>
        ) : (
          <div className="max-h-[580px] overflow-y-auto">
            {filtered.map((issue) => (
              <IssueRow key={issue.id} issue={issue} />
            ))}
          </div>
        )}
      </Card>
    </motion.div>
  );
}
