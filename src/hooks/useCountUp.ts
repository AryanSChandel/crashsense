"use client";

import { useEffect, useRef, useState } from "react";

export function useCountUp(target: number, duration = 800, startDelay = 0): number {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startedAt = useRef<number | null>(null);

  useEffect(() => {
    if (!Number.isFinite(target)) return;
    let cancelled = false;

    const from = 0;
    const to = Math.round(target);

    const step = (ts: number) => {
      if (cancelled) return;
      if (startedAt.current === null) startedAt.current = ts;
      const elapsed = ts - startedAt.current;
      if (elapsed < 0) {
        rafRef.current = requestAnimationFrame(step);
        return;
      }
      const t = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setValue(to);
      }
    };

    const timer = setTimeout(() => {
      startedAt.current = null;
      rafRef.current = requestAnimationFrame(step);
    }, startDelay);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, startDelay]);

  return value;
}
