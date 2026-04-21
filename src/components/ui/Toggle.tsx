"use client";

import { cn } from "@/lib/utils";

export function Toggle({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full border transition-all duration-200 ease-out",
        checked
          ? "border-transparent bg-[var(--accent)]"
          : "border-[var(--border-default)] bg-[var(--bg-active)]",
        disabled && "opacity-50 cursor-not-allowed",
      )}
      style={
        checked
          ? { boxShadow: "0 0 0 1px rgba(255,255,255,0.06) inset, 0 0 18px rgba(139,92,246,0.35)" }
          : undefined
      }
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-sm transition-transform duration-200 ease-out",
          checked ? "translate-x-[21px]" : "translate-x-[3px]",
        )}
      />
    </button>
  );
}
