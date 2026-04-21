"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "cta";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", icon, children, ...rest }, ref) => {
    const sizeCls =
      size === "sm"
        ? "h-8 px-3 text-[12px]"
        : size === "lg"
          ? "h-11 px-5 text-[14px]"
          : "h-9 px-4 text-[13px]";

    const baseCls =
      "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] disabled:opacity-50 disabled:cursor-not-allowed active:translate-y-[0.5px]";

    const variantCls =
      variant === "primary"
        ? "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
        : variant === "cta"
          ? "glow-cta text-white hover:brightness-[1.08]"
          : variant === "ghost"
            ? "bg-transparent text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            : "bg-transparent text-[var(--text-secondary)] border border-[var(--border-default)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] hover:border-[var(--border-hover)]";

    return (
      <button ref={ref} className={cn(baseCls, sizeCls, variantCls, className)} {...rest}>
        {icon && <span className="flex shrink-0 items-center">{icon}</span>}
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";
