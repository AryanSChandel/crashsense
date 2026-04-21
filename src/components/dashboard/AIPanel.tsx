"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Wand2, Brain, Lightbulb, AlertTriangle, TrendingUp } from "lucide-react";
import type { AIAnalysis } from "@/lib/types";
import { Card, CardLabel } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { RiskBadge } from "@/components/ui/Badge";

interface AIPanelProps {
  loading: boolean;
  analysis: AIAnalysis | null;
}

export function AIPanel({ loading, analysis }: AIPanelProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={loading ? "loading" : analysis ? "ready" : "empty"}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 gap-3 md:gap-4 lg:grid-cols-2"
      >
        {loading ? <LoadingState /> : analysis ? <ResultState analysis={analysis} /> : null}
      </motion.section>
    </AnimatePresence>
  );
}

function LoadingState() {
  return (
    <>
      <Card className="lg:col-span-2">
        <div className="flex items-center gap-2">
          <Wand2 className="h-4 w-4" style={{ color: "var(--accent)" }} />
          <CardLabel>AI Summary</CardLabel>
          <span className="ml-auto text-xs text-[var(--text-tertiary)]">
            analyzing…
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          <Skeleton className="h-3 w-[96%]" />
          <Skeleton className="h-3 w-[88%]" />
          <Skeleton className="h-3 w-[62%]" />
        </div>
      </Card>
      <Card>
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4" style={{ color: "var(--critical)" }} />
          <CardLabel>Root Cause</CardLabel>
        </div>
        <div className="mt-4 space-y-2.5">
          <Skeleton className="h-3 w-[92%]" />
          <Skeleton className="h-3 w-[74%]" />
          <Skeleton className="h-3 w-[54%]" />
        </div>
      </Card>
      <Card>
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4" style={{ color: "var(--success)" }} />
          <CardLabel>Suggested Fixes</CardLabel>
        </div>
        <div className="mt-4 space-y-2.5">
          <Skeleton className="h-3 w-[90%]" />
          <Skeleton className="h-3 w-[80%]" />
          <Skeleton className="h-3 w-[70%]" />
        </div>
      </Card>
    </>
  );
}

function ResultState({ analysis }: { analysis: AIAnalysis }) {
  return (
    <>
      <Card
        className="lg:col-span-2"
        accent="var(--accent)"
      >
        <div className="flex items-center gap-2">
          <Wand2 className="h-4 w-4" style={{ color: "var(--accent)" }} />
          <CardLabel>AI Summary</CardLabel>
          <span className="ml-auto">
            <RiskBadge risk={analysis.riskLevel} />
          </span>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-primary)]">
          {analysis.summary}
        </p>
        {analysis.pattern && analysis.pattern !== "N/A" && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-3">
            <TrendingUp
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              style={{ color: "var(--info)" }}
            />
            <div>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                Pattern detected
              </div>
              <div className="mt-1 text-[13px] text-[var(--text-secondary)]">
                {analysis.pattern}
              </div>
            </div>
          </div>
        )}
      </Card>

      <Card accent="var(--critical)">
        <div className="flex items-center gap-2">
          <AlertTriangle
            className="h-4 w-4"
            style={{ color: "var(--critical)" }}
          />
          <CardLabel>Root Cause</CardLabel>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-primary)]">
          {analysis.rootCause}
        </p>
      </Card>

      <Card accent="var(--success)">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4" style={{ color: "var(--success)" }} />
          <CardLabel>AI-Suggested Fixes</CardLabel>
        </div>
        <ol className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
          {analysis.fixes.map((fix, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span
                className="mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-semibold"
                style={{
                  background: "var(--success-subtle)",
                  color: "var(--success)",
                  borderColor: "var(--success-border)",
                }}
              >
                {i + 1}
              </span>
              <span>{fix}</span>
            </li>
          ))}
        </ol>
      </Card>
    </>
  );
}
