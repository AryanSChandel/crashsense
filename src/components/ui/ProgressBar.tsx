"use client";

import { motion } from "framer-motion";

export function ProgressBar({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className="relative h-[6px] w-full overflow-hidden rounded-full"
      style={{ background: "var(--bg-active)" }}
    >
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, #8b5cf6 0%, #a78bfa 50%, #60a5fa 100%)",
          boxShadow: "0 0 16px rgba(139, 92, 246, 0.45)",
        }}
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ type: "spring", stiffness: 50, damping: 15 }}
      />
    </div>
  );
}
