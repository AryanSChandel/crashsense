"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
  accent?: string;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, padded = true, accent, style, children, ...rest }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("surface relative overflow-hidden", padded && "p-5 md:p-6", className)}
        style={{
          ...style,
          ...(accent
            ? ({ ["--card-accent" as never]: accent } as React.CSSProperties)
            : {}),
        }}
        {...rest}
      >
        {accent && (
          <span
            aria-hidden
            className="absolute left-0 top-0 h-full w-[3px]"
            style={{ background: "var(--card-accent)" }}
          />
        )}
        {children}
      </div>
    );
  },
);
Card.displayName = "Card";

export function CardLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-tertiary)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
