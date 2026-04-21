"use client";

import { motion } from "framer-motion";
import { Zap, Code } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function AnalyzingScreen({
  fileName,
  progress,
  stageText,
}: {
  fileName: string;
  progress: number;
  stageText: string;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 grid-bg opacity-50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.25), rgba(139,92,246,0) 60%)",
          filter: "blur(60px)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[460px] text-center"
      >
        <div className="relative mx-auto mb-8 flex h-20 w-20 items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            className="absolute inset-0 rounded-2xl"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(139,92,246,0.0) 0deg, rgba(139,92,246,0.55) 180deg, rgba(139,92,246,0.0) 360deg)",
              filter: "blur(8px)",
            }}
          />
          <div
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl border"
            style={{
              background: "var(--bg-elevated)",
              borderColor: "var(--border-hover)",
            }}
          >
            <motion.span
              animate={{ y: [-6, 6, -6] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              aria-hidden
              className="absolute inset-x-3 h-[2px] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(139,92,246,0.9), transparent)",
                boxShadow: "0 0 16px rgba(139,92,246,0.7)",
              }}
            />
            <Zap
              className="h-7 w-7"
              strokeWidth={2.5}
              style={{ color: "var(--accent)" }}
            />
          </div>
        </div>

        <div className="mb-2 inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-tertiary)]">
          <Code className="h-3 w-3" />
          {fileName || "input.log"}
        </div>

        <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
          Analyzing your logs
        </h2>

        <motion.div
          key={stageText}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-1.5 text-[13px] text-[var(--text-secondary)]"
        >
          {stageText}
        </motion.div>

        <div className="mt-7">
          <ProgressBar value={progress} />
          <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
            <span>parsing</span>
            <span className="tabular-nums text-[var(--text-secondary)]">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
