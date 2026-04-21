"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import {
  UploadCloud,
  Wand2,
  Code,
  Shield,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { generateSampleLog } from "@/lib/sample-logs";

interface DropZoneProps {
  onFile: (text: string, name: string) => void;
}

export function DropZone({ onFile }: DropZoneProps) {
  const [readError, setReadError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (files: File[]) => {
      setReadError(null);
      const file = files[0];
      if (!file) return;
      if (file.size > 20 * 1024 * 1024) {
        setReadError("File is larger than 20 MB — try a smaller slice for the demo.");
        return;
      }
      try {
        const text = await file.text();
        onFile(text, file.name);
      } catch {
        setReadError("Could not read that file. Is it a text log?");
      }
    },
    [onFile],
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "text/plain": [".log", ".txt", ".out", ".err"],
      "application/octet-stream": [".log"],
    },
  });

  const loadSample = () => {
    const text = generateSampleLog();
    onFile(text, "demo-sample.log");
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">{/* Clean background */}

      {/* Brand header */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between px-8 py-8 md:px-12"
      >
        <div className="flex items-center">
          <span className="text-base font-bold tracking-tight text-[var(--text-primary)] md:text-lg">
            crash<span style={{ color: "var(--accent)" }}>sense</span>
            <span className="ml-1.5 text-[0.7em] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              AI
            </span>
          </span>
        </div>
        <div className="hidden items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-3 py-1.5 md:inline-flex">
          <Shield className="h-3.5 w-3.5 text-[var(--text-tertiary)]" />
          <span className="text-xs text-[var(--text-tertiary)]">Local only · zero data leaves</span>
        </div>
      </motion.header>

      <main className="flex flex-1 items-center justify-center px-6 pb-16 pt-2 md:px-12">
        <div className="w-full max-w-[820px]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex justify-center"
          >
            <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs text-[var(--text-secondary)]">
              <Wand2 className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
              AI-powered analysis · runs locally
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="text-center text-4xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            Turn logs into insights
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-4 max-w-lg text-center text-sm leading-relaxed text-[var(--text-secondary)] md:text-base"
          >
            Upload your logs and get instant analysis. Detect issues, categorize errors, and understand what happened — all in your browser.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12"
          >
            <div
              {...getRootProps()}
              className="group relative cursor-pointer rounded-xl border-2 border-dashed border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-center transition-all duration-300 hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] md:p-12"
            >
              <input {...getInputProps()} />

              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--bg-elevated)] transition-transform duration-300 group-hover:scale-110">
                <UploadCloud
                  className="h-6 w-6"
                  style={{ color: "var(--text-secondary)" }}
                  strokeWidth={1.5}
                />
              </div>

              <div className="text-base font-semibold text-[var(--text-primary)]">
                {isDragActive ? "Drop your logs here" : "Drag and drop your log file"}
              </div>
              <div className="mt-1 text-sm text-[var(--text-tertiary)]">
                or <span className="text-[var(--text-secondary)]">click to browse</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[var(--text-tertiary)]">
                <span>.log · .txt · .out · .err</span>
                <span>•</span>
                <span>up to 20 MB</span>
              </div>

              {readError && (
                <div
                  className="mx-auto mt-5 max-w-md rounded-lg border px-3 py-2 text-[12px]"
                  style={{
                    background: "var(--critical-subtle)",
                    color: "var(--critical)",
                    borderColor: "var(--critical-border)",
                  }}
                >
                  {readError}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                variant="primary"
                size="lg"
                onClick={loadSample}
                icon={<Wand2 className="h-4 w-4" />}
              >
                Try Sample Logs
              </Button>
              <span className="text-xs text-[var(--text-tertiary)]">or choose a file above</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4"
          >
            <Feature
              icon={<Zap className="h-4 w-4" />}
              label="Instant Analysis"
              body="Parse, categorize, and fix issues from 40+ language patterns in milliseconds."
            />
            <Feature
              icon={<Wand2 className="h-4 w-4" />}
              label="AI Root Cause"
              body="Optional AI analysis via local Mistral model. No keys, nothing sent out."
            />
            <Feature
              icon={<Shield className="h-4 w-4" />}
              label="Private & Local"
              body="Your logs never leave your machine. Full control, zero external requests."
            />
          </motion.div>
        </div>
      </main>
    </div>
  );
}

function Feature({
  icon,
  label,
  body,
}: {
  icon: React.ReactNode;
  label: string;
  body: string;
}) {
  return (
    <div className="surface p-5">
      <div className="mb-3 flex items-center gap-2">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ background: "var(--accent-subtle)", color: "var(--accent)" }}
        >
          {icon}
        </span>
        <span className="text-xs font-semibold text-[var(--text-secondary)]">{label}</span>
      </div>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{body}</p>
    </div>
  );
}
