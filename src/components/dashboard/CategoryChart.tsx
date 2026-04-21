"use client";

import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { PieChart as PieIcon } from "lucide-react";
import type { ChartDataPoint } from "@/lib/types";
import { Card, CardLabel } from "@/components/ui/Card";

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)",
  "var(--chart-7)",
  "var(--chart-8)",
];

export function CategoryChart({ data }: { data: ChartDataPoint[] }) {
  const total = data.reduce((acc, d) => acc + d.value, 0);
  const sliced = data.slice(0, 8);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card>
        <div className="flex items-center gap-2">
          <PieIcon className="h-4 w-4" style={{ color: "var(--chart-1)" }} />
          <CardLabel>By Category</CardLabel>
        </div>
        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="relative h-[180px] w-full">
            {total === 0 ? (
              <div className="flex h-full items-center justify-center text-[13px] text-[var(--text-tertiary)]">
                No issues detected.
              </div>
            ) : (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sliced}
                      dataKey="value"
                      innerRadius={48}
                      outerRadius={74}
                      paddingAngle={2}
                      strokeWidth={0}
                      isAnimationActive
                    >
                      {sliced.map((_, idx) => (
                        <Cell
                          key={idx}
                          fill={CHART_COLORS[idx % CHART_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <div className="font-mono text-[28px] font-bold leading-none tabular-nums text-[var(--text-primary)]">
                    {total}
                  </div>
                  <div className="mt-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
                    issues
                  </div>
                </div>
              </>
            )}
          </div>
          <ul className="mt-1 w-full space-y-1.5">
            {sliced.map((d, idx) => (
              <li
                key={d.name}
                className="flex items-center justify-between gap-2 text-[12px]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{
                      background: CHART_COLORS[idx % CHART_COLORS.length],
                    }}
                  />
                  <span className="truncate text-[var(--text-secondary)]">
                    {d.name}
                  </span>
                </span>
                <span className="font-mono text-[11px] tabular-nums text-[var(--text-tertiary)]">
                  {d.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </motion.div>
  );
}
