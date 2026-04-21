"use client";

import { AnimatePresence, motion } from "framer-motion";
import { DropZone } from "@/components/landing/DropZone";
import { AnalyzingScreen } from "@/components/AnalyzingScreen";
import { Header } from "@/components/dashboard/Header";
import { StatCards } from "@/components/dashboard/StatCards";
import { AIPanel } from "@/components/dashboard/AIPanel";
import { TimelineChart } from "@/components/dashboard/TimelineChart";
import { CategoryChart } from "@/components/dashboard/CategoryChart";
import { SourceChart } from "@/components/dashboard/SourceChart";
import { IssuesList } from "@/components/dashboard/IssuesList";
import { useLogAnalyzer } from "@/hooks/useLogAnalyzer";

export default function Page() {
  const a = useLogAnalyzer();

  return (
    <AnimatePresence mode="wait">
      {a.appState === "landing" && (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <DropZone onFile={a.processFile} />
        </motion.div>
      )}

      {a.appState === "analyzing" && (
        <motion.div
          key="analyzing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AnalyzingScreen
            fileName={a.fileName}
            progress={a.progress}
            stageText={a.stageText}
          />
        </motion.div>
      )}

      {a.appState === "dashboard" && a.results && (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Header
            fileName={a.fileName}
            aiMode={a.aiMode}
            onToggleAI={a.toggleAI}
            onReset={a.reset}
          />
          <main className="mx-auto max-w-[1280px] px-4 py-6 md:px-8 md:py-8">
            <div className="mb-5 flex items-baseline justify-between">
              <div>
                <h1 className="text-[24px] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] md:text-[28px]">
                  Analysis Dashboard
                </h1>
                <p className="mt-1 text-[13px] text-[var(--text-tertiary)]">
                  {a.results.totalIssues.toLocaleString()} issues from{" "}
                  {a.results.totalLines.toLocaleString()} lines · parsed in{" "}
                  {a.results.parseTimeMs} ms
                </p>
              </div>
            </div>

            <StatCards results={a.results} />

            <AnimatePresence>
              {a.aiMode && (
                <motion.div
                  key="ai"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 md:pt-5">
                    <AIPanel loading={a.aiLoading} analysis={a.aiAnalysis} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 grid grid-cols-1 gap-3 md:gap-4 lg:grid-cols-3">
              <TimelineChart data={a.results.timeline} />
              <CategoryChart data={a.results.categories} />
            </div>

            <div className="mt-4">
              <SourceChart data={a.results.sources} />
            </div>

            <div className="mt-4">
              <IssuesList issues={a.results.issues} />
            </div>

            <footer className="mt-10 flex items-center justify-center pb-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
              crashsense AI · local analysis · {a.results.parseTimeMs} ms parse time
            </footer>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
