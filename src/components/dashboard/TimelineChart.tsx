"use client";

import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { LineChart as LineIcon } from "lucide-react";
import type { TimelinePoint } from "@/lib/types";
import { Card, CardLabel } from "@/components/ui/Card";

export function TimelineChart({ data }: { data: TimelinePoint[] }) {
  const hasData = data.some((d) => d.critical + d.error + d.warning > 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="lg:col-span-2"
    >
      <Card>
        <div className="flex items-center gap-2">
          <LineIcon className="h-4 w-4" style={{ color: "var(--accent)" }} />
          <CardLabel>Error Timeline</CardLabel>
          <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
            last 24h
          </span>
        </div>
        <div className="mt-4 h-[240px]">
          {hasData ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
                <defs>
                  <linearGradient id="critGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={1} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="hour"
                  tickLine={false}
                  axisLine={false}
                  interval={3}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  width={32}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ stroke: "rgba(255,255,255,0.08)", strokeWidth: 1 }}
                />
                <Legend
                  wrapperStyle={{
                    paddingTop: 8,
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--text-tertiary)",
                  }}
                  iconType="circle"
                  iconSize={8}
                />
                <Line
                  type="monotone"
                  dataKey="critical"
                  name="Critical"
                  stroke="url(#critGrad)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                  isAnimationActive
                />
                <Line
                  type="monotone"
                  dataKey="error"
                  name="Error"
                  stroke="var(--error)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                  isAnimationActive
                />
                <Line
                  type="monotone"
                  dataKey="warning"
                  name="Warning"
                  stroke="var(--warning)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                  isAnimationActive
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <EmptyMessage />
          )}
        </div>
      </Card>
    </motion.div>
  );
}

function EmptyMessage() {
  return (
    <div className="flex h-full items-center justify-center text-[13px] text-[var(--text-tertiary)]">
      No time-indexed issues — timestamps may be missing from this log.
    </div>
  );
}
