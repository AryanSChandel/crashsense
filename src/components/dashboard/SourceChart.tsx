"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { BarChart3 } from "lucide-react";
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

export function SourceChart({ data }: { data: ChartDataPoint[] }) {
  const sliced = data.slice(0, 8);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card>
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4" style={{ color: "var(--chart-2)" }} />
          <CardLabel>By Source</CardLabel>
        </div>
        <div className="mt-4 h-[240px]">
          {sliced.length === 0 ? (
            <div className="flex h-full items-center justify-center text-[13px] text-[var(--text-tertiary)]">
              No source attribution available.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sliced}
                layout="vertical"
                margin={{ top: 4, right: 16, bottom: 0, left: 0 }}
                barCategoryGap={6}
              >
                <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.04)" />
                <XAxis type="number" hide allowDecimals={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  width={84}
                />
                <Tooltip cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Bar
                  dataKey="value"
                  radius={[0, 6, 6, 0]}
                  barSize={16}
                  isAnimationActive
                >
                  {sliced.map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={CHART_COLORS[idx % CHART_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
