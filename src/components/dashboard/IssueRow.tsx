"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  AlertCircle,
  AlertTriangle as AlertError,
  Info,
  ChevronRight,
  Lightbulb,
} from "lucide-react";
import type { DetectedIssue } from "@/lib/types";
import {
  CategoryBadge,
  LineBadge,
  SeverityBadge,
  SourceBadge,
} from "@/components/ui/Badge";

const SEVERITY_ICON = {
  critical: AlertTriangle,
  error: AlertError,
  warning: AlertCircle,
  info: Info,
} as const;

const SEVERITY_COLOR = {
  critical: "var(--critical)",
  error: "var(--error)",
  warning: "var(--warning)",
  info: "var(--info)",
} as const;

export function IssueRow({ issue }: { issue: DetectedIssue }) {
  const [open, setOpen] = useState(false);
  const Icon = SEVERITY_ICON[issue.severity];
  const color = SEVERITY_COLOR[issue.severity];

  return (
    <div
      className="border-b border-[var(--border-default)] last:border-b-0 transition-colors duration-150"
      style={{ background: open ? "var(--bg-hover)" : "transparent" }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group flex w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-[var(--bg-hover)] focus:outline-none focus-visible:bg-[var(--bg-hover)]"
      >
        <Icon
          className="mt-[3px] h-4 w-4 shrink-0"
          style={{ color }}
          strokeWidth={2.5}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <SeverityBadge severity={issue.severity} />
            <SourceBadge tag={issue.tag} />
            <CategoryBadge category={issue.category} />
            <LineBadge line={issue.line} />
          </div>
          <code
            className="block truncate font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]"
            title={issue.text}
          >
            {issue.text}
          </code>
        </div>
        <ChevronRight
          className="mt-1 h-4 w-4 shrink-0 text-[var(--text-tertiary)] transition-transform duration-200"
          style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
          strokeWidth={2.5}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="fix"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              <div
                className="flex items-start gap-2.5 rounded-lg border p-3.5"
                style={{
                  background: "var(--success-subtle)",
                  borderColor: "var(--success-border)",
                }}
              >
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                  style={{
                    background: "rgba(16, 185, 129, 0.15)",
                    color: "var(--success)",
                  }}
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--success)]">
                    Suggested Fix
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-primary)]">
                    {issue.fix}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
