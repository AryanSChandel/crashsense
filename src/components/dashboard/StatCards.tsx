"use client";

import { motion } from "framer-motion";
import {
  FileCode,
  AlertTriangle,
  AlertCircle,
  AlertTriangle as AlertLarge,
  Zap,
  Heart,
} from "lucide-react";
import type { ParseResult } from "@/lib/types";
import { useCountUp } from "@/hooks/useCountUp";
import { formatNumber } from "@/lib/utils";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
  subtitle?: string;
  delay: number;
  formatter?: (n: number) => string;
}

function StatCard({
  icon,
  label,
  value,
  color,
  subtitle,
  delay,
  formatter,
}: StatCardProps) {
  const display = useCountUp(value, 900, delay * 1000);
  const formatted = formatter ? formatter(display) : formatNumber(display);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className="surface relative overflow-hidden p-5"
      style={{ ["--card-accent" as never]: color } as React.CSSProperties}
    >
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-[3px]"
        style={{ background: color }}
      />
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{
            background: `color-mix(in srgb, ${color} 12%, transparent)`,
            color,
          }}
        >
          {icon}
        </span>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
          {label}
        </span>
      </div>
      <div
        className="mt-3 font-mono text-[30px] font-bold leading-none tracking-[-0.02em] tabular-nums"
        style={{ color: "var(--text-primary)" }}
      >
        {formatted}
      </div>
      {subtitle && (
        <div className="mt-1.5 text-[11px] text-[var(--text-tertiary)]">
          {subtitle}
        </div>
      )}
    </motion.div>
  );
}

export function StatCards({ results }: { results: ParseResult }) {
  const { totalLines, severity, healthScore } = results;
  const healthColor =
    healthScore > 70
      ? "var(--success)"
      : healthScore > 40
        ? "var(--warning)"
        : "var(--critical)";
  const healthLabel =
    healthScore > 70 ? "Healthy" : healthScore > 40 ? "Degraded" : "At risk";

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
      <StatCard
        icon={<FileCode className="h-4 w-4" strokeWidth={2.5} />}
        label="Lines Parsed"
        value={totalLines}
        color="var(--accent)"
        delay={0.02}
        subtitle={`${formatNumber(results.totalIssues)} issues found · ${results.parseTimeMs} ms`}
      />
      <StatCard
        icon={<AlertLarge className="h-4 w-4" strokeWidth={2.5} />}
        label="Critical"
        value={severity.critical}
        color="var(--critical)"
        delay={0.08}
        subtitle="Immediate attention"
      />
      <StatCard
        icon={<AlertCircle className="h-4 w-4" strokeWidth={2.5} />}
        label="Errors"
        value={severity.error}
        color="var(--error)"
        delay={0.14}
        subtitle="Need investigation"
      />
      <StatCard
        icon={<Zap className="h-4 w-4" strokeWidth={2.5} />}
        label="Warnings"
        value={severity.warning}
        color="var(--warning)"
        delay={0.2}
        subtitle="Worth reviewing"
      />
      <StatCard
        icon={<Heart className="h-4 w-4" strokeWidth={2} />}
        label="Health Score"
        value={healthScore}
        color={healthColor}
        delay={0.26}
        formatter={(n) => `${n}`}
        subtitle={healthLabel}
      />
    </div>
  );
}
