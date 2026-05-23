import { cn } from "@/lib/utils";
import type * as React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "easy" | "medium" | "hard" | "outline" | "accent";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        {
          "bg-muted text-muted-foreground": variant === "default",
          "bg-emerald-500/15 text-emerald-400": variant === "easy",
          "bg-amber-500/15 text-amber-400": variant === "medium",
          "bg-red-500/15 text-red-400": variant === "hard",
          "border border-border text-muted-foreground": variant === "outline",
          "bg-accent/15 text-accent": variant === "accent",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
