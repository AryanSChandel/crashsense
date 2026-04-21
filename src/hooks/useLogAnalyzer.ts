"use client";

import { useCallback, useRef, useState } from "react";
import type { AIAnalysis, AppState, ParseResult } from "@/lib/types";

const STAGE_MESSAGES = [
  { at: 0, text: "Reading log entries…" },
  { at: 25, text: "Matching error patterns…" },
  { at: 55, text: "Generating fix suggestions…" },
  { at: 80, text: "Building dashboard…" },
];

export function useLogAnalyzer() {
  const [appState, setAppState] = useState<AppState>("landing");
  const [results, setResults] = useState<ParseResult | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [aiMode, setAiMode] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState(STAGE_MESSAGES[0].text);
  const [error, setError] = useState<string | null>(null);

  const aiReqId = useRef(0);

  const stageFor = (p: number) => {
    let text = STAGE_MESSAGES[0].text;
    for (const s of STAGE_MESSAGES) if (p >= s.at) text = s.text;
    return text;
  };

  const processFile = useCallback(async (text: string, name: string) => {
    setFileName(name);
    setError(null);
    setAppState("analyzing");
    setProgress(0);
    setStageText(STAGE_MESSAGES[0].text);
    setAiAnalysis(null);

    // Animate progress with requestAnimationFrame over ~1500ms, ease-out.
    const start = performance.now();
    const target = 1500;
    let rafId = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / target);
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 95); // cap at 95 until parse returns
      setProgress(pct);
      setStageText(stageFor(pct));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    try {
      const res = await fetch("/api/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error(`parse failed (${res.status})`);
      const parsed = (await res.json()) as ParseResult;

      // Make sure the progress animation always feels complete before we cut over.
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, target + 150 - elapsed);
      await new Promise((r) => setTimeout(r, remaining));
      cancelAnimationFrame(rafId);
      setProgress(100);
      setStageText("Ready");
      setResults(parsed);
      setAppState("dashboard");
    } catch (e) {
      cancelAnimationFrame(rafId);
      setError(e instanceof Error ? e.message : "parse failed");
      setAppState("landing");
    }
  }, []);

  const runAIAnalysis = useCallback(async (res: ParseResult) => {
    const top = res.issues
      .filter((i) => i.severity === "critical" || i.severity === "error")
      .slice(0, 15)
      .map((i) => i.text)
      .join("\n");
    if (!top) return;

    const myReq = ++aiReqId.current;
    setAiLoading(true);
    setAiAnalysis(null);
    try {
      const resp = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logSnippet: top }),
      });
      const data = (await resp.json()) as AIAnalysis;
      if (myReq !== aiReqId.current) return;
      setAiAnalysis(data);
    } finally {
      if (myReq === aiReqId.current) setAiLoading(false);
    }
  }, []);

  const toggleAI = useCallback(
    (next: boolean) => {
      setAiMode(next);
      if (next && results && !aiAnalysis && !aiLoading) {
        void runAIAnalysis(results);
      }
    },
    [aiAnalysis, aiLoading, results, runAIAnalysis],
  );

  const reset = useCallback(() => {
    aiReqId.current++;
    setResults(null);
    setFileName("");
    setAiMode(false);
    setAiLoading(false);
    setAiAnalysis(null);
    setProgress(0);
    setError(null);
    setAppState("landing");
  }, []);

  return {
    appState,
    results,
    fileName,
    aiMode,
    aiLoading,
    aiAnalysis,
    progress,
    stageText,
    error,
    processFile,
    toggleAI,
    reset,
  };
}
