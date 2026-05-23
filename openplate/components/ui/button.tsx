import { cn } from "@/lib/utils";
import type * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "accent";
  size?: "sm" | "default" | "lg";
}

export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        {
          "bg-primary text-primary-foreground hover:bg-primary/90": variant === "default",
          "border border-border bg-transparent hover:bg-muted": variant === "outline",
          "hover:bg-muted": variant === "ghost",
          "bg-accent text-accent-foreground hover:bg-accent/90": variant === "accent",
        },
        {
          "h-8 px-3 text-xs rounded-md": size === "sm",
          "h-10 px-4 text-sm rounded-lg": size === "default",
          "h-12 px-6 text-base rounded-lg": size === "lg",
        },
        className
      )}
      {...props}
    />
  );
}
