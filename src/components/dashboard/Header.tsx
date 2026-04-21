"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code, RotateCw, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";

interface HeaderProps {
  fileName: string;
  aiMode: boolean;
  onToggleAI: (v: boolean) => void;
  onReset: () => void;
}

export function Header({ fileName, aiMode, onToggleAI, onReset }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-40 h-14 w-full"
      style={{
        background: scrolled
          ? "rgba(9, 9, 11, 0.82)"
          : "rgba(9, 9, 11, 0.55)",
        backdropFilter: "blur(14px) saturate(140%)",
        WebkitBackdropFilter: "blur(14px) saturate(140%)",
        borderBottom: "1px solid var(--border-default)",
        transition: "background-color 200ms ease",
      }}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4 md:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-sm font-bold tracking-tight text-[var(--text-primary)] md:text-[15px]">
            crash<span style={{ color: "var(--accent)" }}>sense</span>
            <span className="ml-1.5 text-[0.68em] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              AI
            </span>
          </span>
          {fileName && (
            <>
              <span className="h-4 w-px bg-[var(--border-default)]" aria-hidden />
              <span
                className="inline-flex min-w-0 items-center gap-1.5 truncate rounded-lg border px-2.5 py-1 text-xs font-medium"
                style={{
                  background: "var(--bg-subtle)",
                  color: "var(--text-secondary)",
                  borderColor: "var(--border-default)",
                }}
                title={fileName}
              >
                <Code className="h-3 w-3 shrink-0" />
                <span className="truncate">{fileName}</span>
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <label className="flex cursor-pointer items-center gap-2">
            <Wand2
              className="h-3.5 w-3.5"
              style={{ color: aiMode ? "var(--accent)" : "var(--text-tertiary)" }}
            />
            <span className="hidden text-xs font-medium text-[var(--text-secondary)] sm:inline">
              AI
            </span>
            <Toggle checked={aiMode} onChange={onToggleAI} label="toggle AI analysis" />
          </label>
          <Button
            size="sm"
            variant="secondary"
            icon={<RotateCw className="h-3.5 w-3.5" />}
            onClick={onReset}
          >
            New File
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
